import type { FormValues } from "../validate";

// only the details we show (password is not included)
export type Pass = Pick<FormValues, "fullName" | "studentId" | "route" | "slot" | "months">;

type Props = {
  pass: Pass;
  onReset: () => void;
};

export default function PassCard({ pass, onReset }: Props) {
  const total = 1500 * Number(pass.months);

  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-2xl font-bold text-gray-800">Transport Pass</h2>
      <ul className="space-y-2 text-gray-700">
        <li>Name: {pass.fullName}</li>
        <li>Student ID: {pass.studentId}</li>
        <li>Route: {pass.route}</li>
        <li>Pickup Slot: {pass.slot}</li>
        <li>Months: {pass.months}</li>
      </ul>
      <p className="mt-4 text-2xl font-bold text-gray-900">Total fee: {total} Tk</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-800"
      >
        Apply again
      </button>
    </div>
  );
}
