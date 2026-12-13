const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const REQUIRED_MESSAGES = {
  name: "Please enter your name.",
  email: "Please enter your email.",
  message: "Please write a message.",
};

// Returns an error string, or "" when the value is fine.
export function validateField(name, value) {
  const v = value.trim();
  if (!v) return REQUIRED_MESSAGES[name] ?? "";
  if (name === "email" && !EMAIL_RE.test(v)) return "That email doesn’t look right.";
  return "";
}
