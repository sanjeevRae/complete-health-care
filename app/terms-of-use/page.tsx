import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Website Terms of Use | Complete Healthcare",
  description: "Terms for using the Complete Healthcare website, appointment requests, and general treatment information.",
};

export default function Page() {
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              Terms of use
            </h1>
            <p>
              This website provides general information about Complete Healthcare and Rehabilitation Center Pvt. Ltd., our physiotherapy and rehabilitation services in Kathmandu, and ways to request an appointment.
            </p>
            <h2>
              Medical information
            </h2>
            <p>
              Website content is general information only and is not a substitute for an in-person medical assessment. Please consult qualified clinical staff before starting or changing any treatment plan.
            </p>
            <h2>
              Appointment requests
            </h2>
            <p>
              Submitting an appointment request does not confirm a booking. Your appointment is confirmed only when the clinic contacts you and confirms availability. You can also book by phone or WhatsApp on
              <a href="tel:+9779849762189">
                +977-9849762189
              </a>
              .
            </p>
            <h2>
              Treatment outcomes
            </h2>
            <p>
              Treatment suitability and outcomes vary by patient and condition. Nothing on this website is a guarantee of a particular result.
            </p>
            <h2>
              Emergencies
            </h2>
            <p>
              This website and clinic are not an emergency service. For urgent or life-threatening symptoms, contact the appropriate emergency service or go to the nearest emergency department.
            </p>
            <h2>
              Changes
            </h2>
            <p>
              The clinic may update services, hours, policies, and website content at any time. Questions can be sent to
              <a href="mailto:completehealthcare20@gmail.com">
                completehealthcare20@gmail.com
              </a>
              .
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
