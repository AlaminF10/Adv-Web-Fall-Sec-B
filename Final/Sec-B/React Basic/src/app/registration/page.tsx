import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome, {student.name}</h1>

      <div className="rounded border bg-white p-4">
        <p><b>Student ID:</b> {student.id}</p>
        <p><b>Completed courses:</b> {student.completed.join(", ")}</p>
      </div>

      <div className="rounded border bg-white p-4">
        <h2 className="mb-2 text-xl font-semibold">Registration rules</h2>
        <ol className="list-decimal space-y-1 pl-6">
          <li>No duplicate: you cannot take the same course twice.</li>
          <li>Prerequisite: every prerequisite must be in your completed courses.</li>
          <li>Seat limit: the course must have fewer than {MAX_SEATS} students.</li>
          <li>Credit limit: total credits must not go above {MAX_CREDITS}.</li>
        </ol>
      </div>

      <Link
        href="/registration/register"
        className="inline-block rounded bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800"
      >
        Start Registration
      </Link>
    </div>
  );
}
