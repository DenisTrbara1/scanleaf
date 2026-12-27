"use client";

import { useId, useState } from "react";
import { notifyMailto } from "@/lib/contact";

type Props = {
  buttonLabel?: string;
  placeholder?: string;
  inputLabel?: string;
};

/**
 * DEMAND TEST ONLY: submitting this form opens the visitor's email app with a
 * message to CONTACT_EMAIL and the subject "Notify me: PDF to Markdown".
 *
 * WHEN YOU ADD A REAL BACKEND LATER: replace the `window.location.href` line in
 * handleSubmit with a POST request to your signup endpoint. See
 * src/lib/contact.ts for the full checklist.
 */
export function NotifyForm({
  buttonLabel = "Tell me when it opens",
  placeholder = "you@example.com",
  inputLabel = "Email address",
}: Props) {
  const id = useId();
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = notifyMailto(email);
  }

  return (
    <form className="notify-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor={id}>
        {inputLabel}
      </label>
      <input
        id={id}
        className="input"
        type="email"
        name="email"
        inputMode="email"
        autoComplete="email"
        placeholder={placeholder}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <button className="btn" type="submit">
        {buttonLabel}
      </button>
    </form>
  );
}
