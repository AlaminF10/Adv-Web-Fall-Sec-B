import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export const instant = false;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{course.code} - {course.name}</h1>

      <div className="rounded border bg-white p-4">
        <p><b>Credits:</b> {course.credits}</p>
        <p><b>Prerequisite:</b> {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
        <p><b>Seats:</b> {course.enrolled} / {MAX_SEATS}</p>
      </div>

      {missing ? (
        <p className="font-semibold text-red-600">Not eligible: missing {missing}</p>
      ) : (
        <p className="font-semibold text-green-700">Eligible</p>
      )}

      <Link href="/registration/courses" className="text-blue-700 underline">
        Back to courses
      </Link>
    </div>
  );
}
