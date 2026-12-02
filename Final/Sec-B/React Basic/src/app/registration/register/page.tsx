"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { text: string; type: "success" | "error" };

// ---------- Component 1: one row of the offered-course table ----------
type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;
  return (
    <tr className="border-t">
      <td className="p-2">{course.code}</td>
      <td className="p-2">{course.name}</td>
      <td className="p-2">{course.credits}</td>
      <td className="p-2">{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td className="p-2">{course.enrolled} / {MAX_SEATS}</td>
      <td className="p-2">
        {isFull ? (
          <span className="font-bold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td className="p-2">
        <button
          onClick={() => onTake(course.code)}
          className="rounded bg-blue-700 px-3 py-1 text-white hover:bg-blue-800"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

// ---------- Component 2: registered courses panel ----------
type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="rounded border bg-white p-4">
      <h2 className="mb-2 text-xl font-semibold">Registered Courses</h2>

      {registered.length === 0 ? (
        <p className="text-gray-500">No courses registered yet.</p>
      ) : (
        <ul className="space-y-2">
          {registered.map((c) => (
            <li key={c.code} className="flex items-center justify-between border-b pb-1">
              <span>{c.code} - {c.name} ({c.credits} cr)</span>
              <button
                onClick={() => onDrop(c.code)}
                className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 font-bold">Total credits: {totalCredits} / {MAX_CREDITS}</p>
    </div>
  );
}

// ---------- The page ----------
export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((r) => r.code === course.code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }

    // Rule 2: prerequisite
    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (${course.enrolled}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All rules passed -> immutable updates
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((r) => r.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Register Courses</h1>
      <p>{student.name} ({student.id})</p>

      {message && (
        <p
          className={`rounded p-3 font-semibold ${
            message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border bg-white text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Code</th>
              <th className="p-2">Name</th>
              <th className="p-2">Credits</th>
              <th className="p-2">Prerequisite</th>
              <th className="p-2">Seats</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>
      </div>

      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
    </div>
  );
}
