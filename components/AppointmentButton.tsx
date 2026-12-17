type AppointmentButtonProps = {
  header?: boolean;
  className?: string;
  label?: string;
};

export default function AppointmentButton({
  header = false,
  className = '',
  label = 'Book appointment',
}: AppointmentButtonProps) {
  return (
    <button
      type="button"
      className={header ? 'HeaderCta_button' : `ButtonPrimary ${className}`.trim()}
      aria-haspopup="dialog"
      aria-controls="appointment-dialog"
    >
      {header ? <span>{label}</span> : (
        <span className="ButtonPrimary_wrapper">
          <span className="ButtonPrimary_label"><span>{label}</span></span>
          <span className="ButtonPrimary_border" aria-hidden="true" />
        </span>
      )}
    </button>
  );
}
