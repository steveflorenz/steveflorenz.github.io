import useContactForm from "../hooks/useContactForm";

function Field({
  label,
  name,
  required,
  multiline,
  value,
  error,
  onChange,
  onBlur,
  ...rest
}) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className="field-group">
      <label htmlFor={`f-${name}`} className="field-label">
        {label}
        {required && " *"}
      </label>
      <Tag
        id={`f-${name}`}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={multiline ? "field-textarea" : "field-input"}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `f-${name}-err` : undefined}
        {...rest}
      />
      {error && (
        <span className="field-error" id={`f-${name}-err`}>
          {error}
        </span>
      )}
    </div>
  );
}

export default function ContactForm() {
  const {
    values,
    errors,
    status,
    feedback,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useContactForm();
  const shared = { onChange: handleChange, onBlur: handleBlur };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <span className="section-index"> // MESSAGE ME </span>
      <div className="form-row-two">
        <Field
          label="Name"
          name="name"
          required
          placeholder="Your name"
          autoComplete="name"
          value={values.name}
          error={errors.name}
          {...shared}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          placeholder="name@example.com"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          {...shared}
        />
      </div>

      <Field
        label="Subject"
        name="subject"
        placeholder="What’s it about?"
        value={values.subject}
        {...shared}
      />

      <Field
        label="Message"
        name="message"
        required
        multiline
        placeholder="Tell me about your project, or just say hi."
        value={values.message}
        error={errors.message}
        {...shared}
      />

      {/* Honeypot: hidden from people; bots fill it in and get discarded */}
      <input
        type="text"
        name="_honey"
        value={values._honey}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="hp"
        aria-hidden="true"
      />

      <div className="form-actions">
        <button
          type="submit"
          className="submit-btn"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <span
          className={`form-status ${feedback ? "is-visible" : ""}`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </span>
      </div>
    </form>
  );
}
