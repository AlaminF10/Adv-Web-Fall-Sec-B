import Link from "next/link";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="flex flex-wrap items-center gap-6 bg-blue-900 px-6 py-3 text-white">
        <span className="font-bold">AIUB Registration</span>
        <Link href="/registration" className="hover:underline">Home</Link>
        <Link href="/registration/courses" className="hover:underline">Courses</Link>
        <Link href="/registration/courses/CSC-2106" className="hover:underline">Course Detail</Link>
        <Link href="/registration/register" className="hover:underline">Register</Link>
      </nav>
      <main className="mx-auto max-w-5xl p-6">{children}</main>
    </div>
  );
}
