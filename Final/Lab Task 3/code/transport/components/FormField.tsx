import { useState } from "react";

type Props = {
  label: string;
  name: string;
  type: string;
  value: string;
  placeholder?: string;
  touched?: boolean;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
};

export default function FormField({
  label,
  name,
  type,
  value,
  placeholder,
  touched,
  error,
  onChange,
  onBlur,
}: Props) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  // full class names only
  let border = "border-gray-300 focus:ring-blue-500";
  if (touched && error) {
    border = "border-red-500 focus:ring-red-500";
  } else if (touched) {
    border = "border-green-500 focus:ring-blue-500";
  }

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && show ? "text" : type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 ${border} ${isPassword ? "pr-12" : ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 px-3 text-lg"
          >
            {show ? "🙈" : "👁"}
          </button>
        )}
      </div>
      {touched && error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
