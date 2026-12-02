import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Offered Courses</h1>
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
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => (
              <tr key={c.code} className="border-t">
                <td className="p-2">
                  <Link
                    href={`/registration/courses/${c.code.replace(" ", "-")}`}
                    className="text-blue-700 underline"
                  >
                    {c.code}
                  </Link>
                </td>
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.credits}</td>
                <td className="p-2">{c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</td>
                <td className="p-2">{c.enrolled} / {MAX_SEATS}</td>
                <td className="p-2">
                  {c.enrolled >= MAX_SEATS ? (
                    <span className="font-bold text-red-600">FULL</span>
                  ) : (
                    <span className="text-green-700">{MAX_SEATS - c.enrolled} seats left</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
