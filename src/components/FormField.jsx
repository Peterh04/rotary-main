import "../styles/FormField.css";

/**
 * Label + input, textarea or select with a hint and an error message.
 * as: 'input' (default) | 'textarea' | 'select'.  For select, pass options: ['A', 'B'].
 */
export default function FormField({
  as = "input",
  id,
  label,
  value,
  onChange,
  error,
  hint,
  required = false,
  options = [],
  className = "",
  ...rest
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const shared = {
    id,
    name: id,
    value,
    onChange,
    required,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": describedBy,
    className: "form-field__control",
    ...rest,
  };

  let control;
  if (as === "textarea") {
    control = <textarea rows={5} {...shared} />;
  } else if (as === "select") {
    control = (
      <select {...shared}>
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  } else {
    control = <input {...shared} />;
  }

  return (
    <div
      className={`form-field ${error ? "form-field--error" : ""} ${className}`.trim()}
    >
      <label className="form-field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="form-field__required" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="form-field__optional"> (optional)</span>
        )}
      </label>
      {control}
      {hint && !error && (
        <p className="form-field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="form-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
