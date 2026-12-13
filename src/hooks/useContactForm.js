import { useEffect, useState } from "react";
import { validateField } from "../utils/validate";
import { contact } from "../data/content";

const ENDPOINT = `https://formsubmit.co/ajax/${contact.email}`;
const REQUIRED = ["name", "email", "message"];
const INITIAL = { name: "", email: "", subject: "", message: "", _honey: "" };

// Form state + submit. status: idle | sending | sent | error
export default function useContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  // fade the success message away after a few seconds
  useEffect(() => {
    if (status !== "sent") return;
    const t = setTimeout(() => { setStatus("idle"); setFeedback(""); }, 6000);
    return () => clearTimeout(t);
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (REQUIRED.includes(name)) {
      setErrors((er) => ({ ...er, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const next = {};
    REQUIRED.forEach((n) => { next[n] = validateField(n, values[n]); });
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      setStatus("error");
      setFeedback("Please complete all required (*) fields.");
      return;
    }

    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          _subject: values.subject || `New message from ${values.name}`,
          _template: "table",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false || data.success === "false") {
        throw new Error(data.message || "Request failed");
      }
      setFeedback(`Thanks, ${values.name.trim()} — message sent. I’ll reply within 24h.`);
      setStatus("sent");
      setValues(INITIAL);
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again, or email me directly.");
    }
  };

  return { values, errors, status, feedback, handleChange, handleBlur, handleSubmit };
}
