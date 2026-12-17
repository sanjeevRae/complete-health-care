'use client';

import { useRef, useState } from 'react';
import './AppointmentDialog.css';

export default function AppointmentDialog() {
  const [showPreviewNote, setShowPreviewNote] = useState(false);
  const previewNote = useRef<HTMLParagraphElement>(null);

  return (
    <dialog
      id="appointment-dialog"
      className="Appointment"
      aria-labelledby="appointment-title"
      onClose={() => setShowPreviewNote(false)}
    >
      <div className="Appointment_panel" data-lenis-prevent="">
        <div className="Appointment_top">
          <div className="Appointment_brand">
            <img src="/logo.png" alt="" width={509} height={512} />
            Complete Healthcare
          </div>
          <button type="button" className="Appointment_close" aria-label="Close appointment form">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <form
          className="Appointment_form"
          onChange={() => setShowPreviewNote(false)}
          onSubmit={event => {
            event.preventDefault();
            setShowPreviewNote(true);
            previewNote.current?.scrollIntoView({ block: 'nearest' });
          }}
        >
          <h2 id="appointment-title">Book an appointment</h2>
          <p>Tell us how to reach you and when you’d like to visit.</p>
          <div className="Appointment_fields">
            <label>
              Full name
              <input type="text" name="name" autoComplete="name" maxLength={100} pattern=".*\S.*" required />
            </label>
            <label>
              Phone number
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={30}
                pattern="(?=(?:\D*\d){7,15}\D*$)\+?[\d\s\(\)\-\.]+"
                title="Enter a phone number with 7 to 15 digits, including your country code if needed."
                required
              />
            </label>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" maxLength={254} required />
            </label>
            <label>
              Message <span>(optional)</span>
              <textarea name="message" rows={3} maxLength={1000} placeholder="Preferred day, time or type of visit" />
            </label>
          </div>
          <button className="Appointment_send" type="submit">
            Send
            <svg viewBox="0 0 26 16" fill="none" aria-hidden="true">
              <path d="M0 8h24m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <p ref={previewNote} className="Appointment_note" role="status">
            {showPreviewNote && 'Preview only. Nothing was sent.'}
          </p>
        </form>
      </div>
    </dialog>
  );
}
