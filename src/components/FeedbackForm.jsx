import React from "react";
export default function FeedbackForm({
  selected,
  reason,
  handleChange,
  handleSubmit,
  disabled,
  submitting,
}) {
  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <label htmlFor="reason">
        Why is {selected.name} your favorite starter?
      </label>
      <textarea
        id="reason"
        value={reason}
        onChange={(event) => handleChange(event.target.value)}
        disabled={submitting}
        required
        maxLength={500}
        placeholder="Its design, evolutions, memories from the games…"
      />
      <div className="form-bottom">
        <small>{reason.length}/500 characters</small>
        <button className="primary" disabled={disabled || !reason.trim()}>
          {submitting ? "Submitting…" : "Submit feedback"}
        </button>
      </div>
    </form>
  );
}
