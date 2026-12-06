import type {
  FieldErrors,
  LoginInput,
  SignupInput,
  DeliveryDetails,
} from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

export function validateName(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Name is required.";
  if (v.length < 2 || v.length > 50) return "Name must be 2 to 50 characters.";
}

export function validateEmail(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Email is required.";
  if (v.length > 254 || !EMAIL_REGEX.test(v))
    return "Enter a valid email address.";
}

export function validatePhone(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Phone number is required.";
  if (!PHONE_REGEX.test(v)) return "Enter a valid 10-digit mobile number.";
}

// Password is NEVER trimmed (see backend guide)
export function validateNewPassword(value: string): string | undefined {
  if (!value) return "Password is required.";
  if (value.length < 8 || value.length > 128)
    return "Password must be 8 to 128 characters.";
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    return "Password needs at least one letter and one number.";
  }
}

// Drops the fields that have no error
function collect(entries: Record<string, string | undefined>): FieldErrors {
  const errors: FieldErrors = {};
  for (const [field, message] of Object.entries(entries)) {
    if (message) errors[field] = message;
  }
  return errors;
}

export function validateLogin(values: LoginInput): FieldErrors {
  return collect({
    email: validateEmail(values.email),
    password: values.password ? undefined : "Password is required.",
  });
}

export function validateSignup(values: SignupInput): FieldErrors {
  return collect({
    name: validateName(values.name),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    password: validateNewPassword(values.password),
  });
}

const PINCODE_REGEX = /^[1-9]\d{5}$/;
const LETTERS_REGEX = /^[\p{L}\s.'-]+$/u;

function validateLettersText(value: string, label: string): string | undefined {
  const v = value.trim();
  if (!v) return `${label} is required.`;
  if (v.length < 2 || v.length > 50)
    return `${label} must be 2 to 50 characters.`;
  if (!LETTERS_REGEX.test(v))
    return `${label} can only contain letters, spaces and . ' -`;
}

export function validateDelivery(v: DeliveryDetails): FieldErrors {
  const address1 = v.addressLine1.trim();
  return collect({
    fullName: validateLettersText(v.fullName, "Full name"),
    phone: validatePhone(v.phone),
    email: validateEmail(v.email),
    addressLine1: !address1
      ? "Address is required."
      : address1.length < 5 || address1.length > 100
        ? "Address must be 5 to 100 characters."
        : undefined,
    addressLine2:
      v.addressLine2.trim().length > 100
        ? "Keep this under 100 characters."
        : undefined,
    city: validateLettersText(v.city, "City"),
    state: v.state ? undefined : "Select a state.",
    pincode: !v.pincode.trim()
      ? "Pincode is required."
      : PINCODE_REGEX.test(v.pincode.trim())
        ? undefined
        : "Enter a valid 6-digit pincode.",
    deliveryNotes:
      v.deliveryNotes.trim().length > 200
        ? "Keep this under 200 characters."
        : undefined,
  });
}
