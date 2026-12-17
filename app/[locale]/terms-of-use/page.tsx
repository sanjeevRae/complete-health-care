import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'terms-of-use' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'terms-of-use' });
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              {t("terms_of_use")}
            </h1>
            <p>
              {t("this_website_provides_general_information_about")}
            </p>
            <h2>
              {t("medical_information")}
            </h2>
            <p>
              {t("website_content_is_general_information_only")}
            </p>
            <h2>
              {t("appointment_requests")}
            </h2>
            <p>
              {t.rich("submitting_an_appointment_request_does_not", { link1: chunks => <a href="tel:+9779849762189">{chunks}</a> })}
            </p>
            <h2>
              {t("treatment_outcomes")}
            </h2>
            <p>
              {t("treatment_suitability_and_outcomes_vary_by")}
            </p>
            <h2>
              {t("emergencies")}
            </h2>
            <p>
              {t("this_website_and_clinic_are_not")}
            </p>
            <h2>
              {t("changes")}
            </h2>
            <p>
              {t.rich("the_clinic_may_update_services_hours", { link1: chunks => <a href="mailto:completehealthcare20@gmail.com">{chunks}</a> })}
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
