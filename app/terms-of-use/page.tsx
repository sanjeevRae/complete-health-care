import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Website Terms of Use | atera Bathhouse & Spa",
  description: "Read the terms of use for the atera website, including the conditions that apply when accessing, browsing and using the site.",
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
            <p></p>
          </div>
        </article>
      </div>
    </>
  );
}
