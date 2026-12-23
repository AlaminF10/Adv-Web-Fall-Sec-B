export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  // letters and spaces only, at least 3 characters
  if (values.fullName.trim().length < 3 || !/^[A-Za-z ]+$/.test(values.fullName)) {
    errors.fullName = "Enter your full name (letters only)";
  }

  // XX-XXXXX-X
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email)) {
    errors.email = "Use your AIUB student email";
  }

  // 01, then 3-9, then 8 more digits = 11 digits
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (values.route === "") {
    errors.route = "Select a route";
  }

  if (values.slot === "") {
    errors.slot = "Choose a pickup slot";
  }

  // one digit from 1 to 6
  if (!/^[1-6]$/.test(values.months)) {
    errors.months = "Months must be 1 to 6";
  }

  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/\d/.test(values.password)
  ) {
    errors.password = "Weak password";
  }

  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}
