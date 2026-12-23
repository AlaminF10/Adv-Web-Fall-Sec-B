export default function StrengthMeter({ password }: { password: string }) {
  // one point for each rule the password passes
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;

  let bar = "w-0";
  if (password !== "") {
    if (score === 3) bar = "w-full bg-green-500";
    else if (score === 2) bar = "w-2/3 bg-yellow-400";
    else bar = "w-1/3 bg-red-500";
  }

  return (
    <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
      <div className={`h-2 rounded-full ${bar}`} />
    </div>
  );
}
