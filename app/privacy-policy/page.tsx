import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Privacy Policy | Complete Healthcare",
  description: "How Complete Healthcare and Rehabilitation Center Pvt. Ltd. in Kathmandu uses appointment details and protects patient information.",
};

export default function Page() {
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              Privacy Policy
            </h1>
            <p>
              Complete Healthcare and Rehabilitation Center Pvt. Ltd. uses appointment details only to contact patients, understand the requested service, and manage clinic follow-up.
            </p>
            <h2>
              Information we collect
            </h2>
            <p>
              When you request an appointment through this website, by phone, or by WhatsApp, we may collect your name, phone number, email address, selected service, and the message you provide. During care, we may also note relevant health information needed to assess and treat you safely.
            </p>
            <h2>
              How we use your information
            </h2>
            <ul>
              <li>
                To contact you about your appointment request and confirm your visit.
              </li>
              <li>
                To understand your condition and plan suitable treatment.
              </li>
              <li>
                To manage follow-up care, home treatment visits, and clinic records.
              </li>
            </ul>
            <h2>
              Who can see your information
            </h2>
            <p>
              Appointment and treatment information is restricted to authorised clinic staff involved in your care. We do not sell your personal information, and we share it only where needed for your care or where required by law.
            </p>
            <h2>
              How long we keep it
            </h2>
            <p>
              We retain appointment information only as long as reasonably needed for appointment coordination, follow-up, recordkeeping, or legal obligations.
            </p>
            <h2>
              Your choices
            </h2>
            <p>
              For access, correction, or removal of your information, email
              <a href="mailto:completehealthcare20@gmail.com">
                completehealthcare20@gmail.com
              </a>
              or call
              <a href="tel:+9779849762189">
                +977-9849762189
              </a>
              . Our clinic is at Kathmandu-16, Bypass, Kathmandu, Nepal, open daily from 8 AM to 7 PM.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
