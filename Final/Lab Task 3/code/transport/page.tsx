"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { validate, type FormValues } from "./validate";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard, { type Pass } from "./components/PassCard";

const emptyForm: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];
const storageKey = "transportPass";

type Touched = Partial<Record<keyof FormValues, boolean>>;

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [touched, setTouched] = useState<Touched>({});
  const [pass, setPass] = useState<Pass | null>(null);

  // calculated again on every render, so errors update while typing
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;

  // bonus: show the last application after a page reload
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPass(JSON.parse(saved));
    }
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    const isCheckbox = e.target instanceof HTMLInputElement && e.target.type === "checkbox";
    setValues({
      ...values,
      [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value,
    });
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setTouched({
      fullName: true,
      studentId: true,
      email: true,
      mobile: true,
      route: true,
      slot: true,
      months: true,
      password: true,
      confirmPassword: true,
      terms: true,
    });

    if (Object.keys(validate(values)).length > 0) return;

    const newPass: Pass = {
      fullName: values.fullName,
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: values.months,
    };
    localStorage.setItem(storageKey, JSON.stringify(newPass));
    setPass(newPass);
  }

  function handleReset() {
    localStorage.removeItem(storageKey);
    setValues(emptyForm);
    setTouched({});
    setPass(null);
  }

  // same three colours as FormField, for the select
  let routeBorder = "border-gray-300 focus:ring-blue-500";
  if (touched.route && errors.route) {
    routeBorder = "border-red-500 focus:ring-red-500";
  } else if (touched.route) {
    routeBorder = "border-green-500 focus:ring-blue-500";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 text-gray-900">
      {pass ? (
        <PassCard pass={pass} onReset={handleReset} />
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid w-full max-w-3xl grid-cols-1 gap-4 rounded-xl bg-white p-6 shadow-md lg:grid-cols-2"
        >
          <h1 className="text-2xl font-bold text-blue-700 lg:col-span-2">
            AIUB Transport Pass
          </h1>

          <FormField
            label="Full Name"
            name="fullName"
            type="text"
            value={values.fullName}
            touched={touched.fullName}
            error={errors.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Student ID"
            name="studentId"
            type="text"
            placeholder="23-52210-2"
            value={values.studentId}
            touched={touched.studentId}
            error={errors.studentId}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="AIUB Email"
            name="email"
            type="email"
            placeholder="name@student.aiub.edu"
            value={values.email}
            touched={touched.email}
            error={errors.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Mobile"
            name="mobile"
            type="tel"
            placeholder="01853400546"
            value={values.mobile}
            touched={touched.mobile}
            error={errors.mobile}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div>
            <label htmlFor="route" className="mb-1 block text-sm font-medium text-gray-700">
              Route
            </label>
            <select
              id="route"
              name="route"
              value={values.route}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-2 ${routeBorder}`}
            >
              <option value="">Select a route</option>
              {routes.map((route) => (
                <option key={route} value={route}>
                  {route}
                </option>
              ))}
            </select>
            {touched.route && errors.route && (
              <p className="mt-1 text-sm text-red-600">{errors.route}</p>
            )}
          </div>

          <FormField
            label="Months"
            name="months"
            type="number"
            placeholder="1 to 6"
            value={values.months}
            touched={touched.months}
            error={errors.months}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <fieldset className="lg:col-span-2">
            <legend className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</legend>
            <div className="flex flex-wrap gap-4">
              {slots.map((slot) => (
                <label key={slot} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="slot"
                    value={slot}
                    checked={values.slot === slot}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {slot}
                </label>
              ))}
            </div>
            {touched.slot && errors.slot && (
              <p className="mt-1 text-sm text-red-600">{errors.slot}</p>
            )}
          </fieldset>

          <div>
            <FormField
              label="Password"
              name="password"
              type="password"
              value={values.password}
              touched={touched.password}
              error={errors.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <StrengthMeter password={values.password} />
          </div>
          <FormField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={values.confirmPassword}
            touched={touched.confirmPassword}
            error={errors.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div className="lg:col-span-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="terms"
                checked={values.terms}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              I accept the transport rules
            </label>
            {touched.terms && errors.terms && (
              <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
            )}
          </div>

          <div className="lg:col-span-2">
            {errorCount > 0 && (
              <p className="mb-2 text-sm text-orange-600">
                {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
              </p>
            )}
            <button
              type="submit"
              disabled={errorCount > 0}
              className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              Apply
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
