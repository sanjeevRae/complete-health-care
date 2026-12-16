import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Legal & Copyright | atera Bathhouse & Spa",
  description: "Read the legal and copyright information for the atera website, including details about ownership of the site and its content.",
};

export default function Page() {
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              Legal & Copyright
            </h1>
            <p></p>
          </div>
        </article>
      </div>
    </>
  );
}
