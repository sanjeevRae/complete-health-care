import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'legal-copyright' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'legal-copyright' });
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              {t("legal_copyright")}
            </h1>
            <p>
              {t("copyright_complete_healthcare_and_rehabilitation_center")}
            </p>
            <p>
              {t("the_text_images_logo_and_other")}
            </p>
            <p>
              {t.rich("for_permission_requests_or_legal_questions", { link1: chunks => <a href="mailto:completehealthcare20@gmail.com">{chunks}</a>, link2: chunks => <a href="tel:+9779849762189">{chunks}</a> })}
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
