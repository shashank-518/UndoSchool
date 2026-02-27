const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const isPhone = (v) => /^[6-9]\d{9}$/.test(v.trim());
const isStrongPw = (v) => v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v);

export default function validate(mode, fields) {
  const err = {};
  if (mode === "login") {
    if (!fields.identifier.trim())
      err.identifier = "Email or phone is required";
    else if (!isEmail(fields.identifier) && !isPhone(fields.identifier))
      err.identifier = "Enter a valid email or 10-digit phone";
    if (!fields.password) err.password = "Password is required";
  } else {
    if (!fields.name.trim()) err.name = "Full name is required";
    if (!fields.identifier.trim())
      err.identifier = "Email or phone is required";
    else if (!isEmail(fields.identifier) && !isPhone(fields.identifier))
      err.identifier = "Enter a valid email or 10-digit phone";
    if (!fields.password) err.password = "Password is required";
    else if (!isStrongPw(fields.password))
      err.password = "Min 8 chars, 1 uppercase, 1 number";
    if (fields.confirm !== fields.password)
      err.confirm = "Passwords do not match";
  }
  return err;
}