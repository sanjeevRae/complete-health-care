import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Legal and Copyright | Complete Healthcare",
  description: "Legal and copyright information for the Complete Healthcare and Rehabilitation Center Pvt. Ltd. website.",
};

export default function Page() {
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              Legal &amp; Copyright
            </h1>
            <p>
              Copyright Complete Healthcare and Rehabilitation Center Pvt. Ltd., Kathmandu-16, Bypass, Kathmandu, Nepal. All rights reserved.
            </p>
            <p>
              The text, images, logo, and other content on this website belong to Complete Healthcare and Rehabilitation Center Pvt. Ltd. or its content providers. Please do not copy, reproduce, or reuse them without written permission.
            </p>
            <p>
              For permission requests or legal questions, email
              <a href="mailto:completehealthcare20@gmail.com">
                completehealthcare20@gmail.com
              </a>
              or call
              <a href="tel:+9779849762189">
                +977-9849762189
              </a>
              .
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
