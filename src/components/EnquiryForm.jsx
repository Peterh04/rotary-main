import { useRef, useState } from "react";
import FormField from "../components/FormField.jsx";
import Button from "../components/Button.jsx";
import "../styles/EnquiryForm.css";

const emptyValues = {
  name: "",
  email: "",
  phone: "",
  interest: "",
  message: "",
  website: "",
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!emailPattern.test(values.email.trim()))
    errors.email = "That email address does not look right.";
  if (!values.interest)
    errors.interest = "Please choose how you would like to get involved.";
  return errors;
}

/**
 * "Get involved" enquiry form with validation, a sending state, a thank-you state and an error state.
 * Props: interestOptions (list for the select), onSubmit (defaults to the enquiry service).
 */
export default function EnquiryForm({
  interestOptions,
  // onSubmit = submitEnquiry,
}) {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const thanksRef = useRef(null);
  const formRef = useRef(null);

  const change = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name])
      setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Hidden "website" field: real people never fill it in, bots usually do.
    if (values.website) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const { website, ...payload } = values;
      await onSubmit({
        ...payload,
        name: payload.name.trim(),
        email: payload.email.trim(),
      });
      setStatus("sent");
      setTimeout(() => thanksRef.current?.focus(), 50);
    } catch (error) {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="enquiry-form enquiry-form--thanks" role="status">
        <h3
          className="enquiry-form__thanks-title"
          ref={thanksRef}
          tabIndex={-1}
        >
          Thank you{values.name ? `, ${values.name.trim().split(" ")[0]}` : ""}.
        </h3>
        <p className="enquiry-form__thanks-text">
          We have received your message and will get back to you soon.
        </p>
        <Button
          variant="outline"
          arrow={false}
          onClick={() => {
            setValues(emptyValues);
            setStatus("idle");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      className="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      ref={formRef}
    >
      <FormField
        id="name"
        label="Your name"
        required
        autoComplete="name"
        value={values.name}
        onChange={change}
        error={errors.name}
      />
      <FormField
        id="email"
        type="email"
        label="Email address"
        required
        autoComplete="email"
        value={values.email}
        onChange={change}
        error={errors.email}
      />
      <FormField
        id="phone"
        type="tel"
        label="Phone"
        autoComplete="tel"
        value={values.phone}
        onChange={change}
        hint="Include your country code if you are outside Uganda."
      />
      <FormField
        as="select"
        id="interest"
        label="How would you like to get involved?"
        required
        options={interestOptions}
        value={values.interest}
        onChange={change}
        error={errors.interest}
      />
      <FormField
        as="textarea"
        id="message"
        label="Message"
        value={values.message}
        onChange={change}
        hint="Tell us a little about yourself or your organisation."
      />

      {/* Spam trap: hidden from people and screen readers */}
      <div className="enquiry-form__trap" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={change}
        />
      </div>

      {status === "failed" && (
        <p className="enquiry-form__alert" role="alert">
          Sorry, we could not send your message. Please try again in a moment.
        </p>
      )}

      <Button
        type="submit"
        disabled={status === "sending"}
        className="enquiry-form__submit"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
