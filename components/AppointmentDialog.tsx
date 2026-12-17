'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import './AppointmentDialog.css';

export default function AppointmentDialog() {
  const t = useTranslations('appointment');
  const [showPreviewNote, setShowPreviewNote] = useState(false);
  const previewNote = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (showPreviewNote) previewNote.current?.scrollIntoView({ block: 'nearest' });
  }, [showPreviewNote]);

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
            {t("complete_healthcare")}
          </div>
          <button type="button" className="Appointment_close" aria-label={t("close_appointment_form")}>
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
          }}
        >
          <h2 id="appointment-title">{t("book_an_appointment")}</h2>
          <p>{t("tell_us_how_to_reach_you")}</p>
          <div className="Appointment_fields">
            <label>
              {t("full_name")}
              <input type="text" name="name" autoComplete="name" maxLength={100} pattern=".*\S.*" required />
            </label>
            <label>
              {t("phone_number")}
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={30}
                pattern="(?=(?:\P{Nd}*\p{Nd}){7,15}\P{Nd}*$)\+?[\p{Nd}\s\(\)\-\.]+"
                title={t("enter_a_phone_number_with_7")}
                required
              />
            </label>
            <label>
              {t("email")}
              <input type="email" name="email" autoComplete="email" maxLength={254} required />
            </label>
            <label>
              {t("message") + ' '} <span>{t("optional")}</span>
              <textarea name="message" rows={3} maxLength={1000} placeholder={t("preferred_day_time_or_type_of")} />
            </label>
          </div>
          <button className="Appointment_send" type="submit">
            {t("send")}
            <svg viewBox="0 0 26 16" fill="none" aria-hidden="true">
              <path d="M0 8h24m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <p ref={previewNote} className="Appointment_note" role="status">
            {showPreviewNote && t("preview_only")}
          </p>
        </form>
      </div>
    </dialog>
  );
}
