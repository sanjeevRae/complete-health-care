import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Cookie Policy | Complete Healthcare",
  description: "How the Complete Healthcare website uses cookies and how you can manage your cookie preferences.",
};

export default function Page() {
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              Cookies Policy
            </h1>
            <p>
              This website uses cookies. Cookies are small files stored in your browser that help the site work properly and remember simple preferences, such as your cookie choice.
            </p>
            <h2>
              What cookies do
            </h2>
            <ul>
              <li>
                Essential cookies help pages load and basic features work.
              </li>
              <li>
                Preference cookies remember choices you make on the site.
              </li>
              <li>
                Embedded content, such as maps, may set its own cookies under the provider's terms.
              </li>
            </ul>
            <h2>
              Managing cookies
            </h2>
            <p>
              You can accept or decline non-essential cookies in the banner on this site, and you can also block or delete cookies in your browser settings at any time. Blocking essential cookies may affect how parts of the site work.
            </p>
            <h2>
              Questions
            </h2>
            <p>
              For questions about cookies or privacy at Complete Healthcare and Rehabilitation Center Pvt. Ltd., email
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
