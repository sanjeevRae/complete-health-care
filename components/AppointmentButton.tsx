import { useTranslations } from 'next-intl';

type AppointmentButtonProps = {
  header?: boolean;
  className?: string;
  label?: string;
};

export default function AppointmentButton({
  header = false,
  className = '',
  label,
}: AppointmentButtonProps) {
  const t = useTranslations('common');
  const text = label ?? t('book_appointment');
  return (
    <button
      type="button"
      className={header ? 'HeaderCta_button' : `ButtonPrimary ${className}`.trim()}
      aria-haspopup="dialog"
      aria-controls="appointment-dialog"
    >
      {header ? <span>{text}</span> : (
        <span className="ButtonPrimary_wrapper">
          <span className="ButtonPrimary_label"><span>{text}</span></span>
          <span className="ButtonPrimary_border" aria-hidden="true" />
        </span>
      )}
    </button>
  );
}
