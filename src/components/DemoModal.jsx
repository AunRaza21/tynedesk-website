import React, { useEffect, useRef, useState } from "react";
import { CheckIcon } from "./Icons";

export function DemoModal({ isOpen, sourceLabel, onClose }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interests, setInterests] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailInputRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    setSubmitted(false);

    const timer = setTimeout(() => {
      emailInputRef.current?.focus();
    }, 30);

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    const trimmedInterests = interests.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (trimmedInterests.length < 2) {
      setError("Please share a short note on what interests you.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          phone: phone.trim(),
          interests: trimmedInterests,
          source: sourceLabel || "Book a demo"
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
      setEmail("");
      setPhone("");
      setInterests("");
      setTimeout(() => closeBtnRef.current?.focus(), 30);
    } catch (err) {
      setError(err.message || "Could not submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        aria-describedby="demo-modal-desc"
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow">{sourceLabel || "Book a demo"}</span>
            <h2 id="demo-modal-title" className="modal-title">
              {submitted ? "Request received" : "Book a 20-minute demo"}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="modal-success" role="status" aria-live="polite">
            <div className="success-badge">
              <CheckIcon size={24} />
            </div>
            <p id="demo-modal-desc">
              Thank you. We’ve received your request and will be in touch within two working days to
              arrange your demo.
            </p>
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Return to Tyne Desk
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p id="demo-modal-desc" className="modal-intro">
              Leave your details below and we’ll be in touch within two working days to show you a
              practice session from start to finish.
            </p>

            <div className="field">
              <label htmlFor="demo-email">
                Email <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <input
                ref={emailInputRef}
                id="demo-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="demo-phone">
                Phone <span className="optional-mark">(optional)</span>
              </label>
              <input
                id="demo-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+44 7700 900000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="demo-interests">
                What interests you? <span className="required-mark" aria-hidden="true">*</span>
              </label>
              <textarea
                id="demo-interests"
                name="interests"
                rows={4}
                required
                placeholder="For example: a school pilot for secondary students, how teacher review works, or workplace practice."
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
              />
            </div>

            <p className="modal-privacy">
              Please don’t include any information about individual students in this form.
            </p>

            {error && (
              <p className="modal-error" role="alert">
                {error}
              </p>
            )}

            <div className="modal-actions">
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary" disabled={submitting}>
                {submitting ? "Sending..." : "Request a demo"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
