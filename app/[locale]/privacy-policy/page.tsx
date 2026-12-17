import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'privacy-policy' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'privacy-policy' });
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              {t("privacy_policy")}
            </h1>
            <p>
              {t("complete_healthcare_and_rehabilitation_center_pvt")}
            </p>
            <h2>
              {t("information_we_collect")}
            </h2>
            <p>
              {t("when_you_request_an_appointment_through")}
            </p>
            <h2>
              {t("how_we_use_your_information")}
            </h2>
            <ul>
              <li>
                {t("to_contact_you_about_your_appointment")}
              </li>
              <li>
                {t("to_understand_your_condition_and_plan")}
              </li>
              <li>
                {t("to_manage_follow_up_care_home")}
              </li>
            </ul>
            <h2>
              {t("who_can_see_your_information")}
            </h2>
            <p>
              {t("appointment_and_treatment_information_is_restricted")}
            </p>
            <h2>
              {t("how_long_we_keep_it")}
            </h2>
            <p>
              {t("we_retain_appointment_information_only_as")}
            </p>
            <h2>
              {t("your_choices")}
            </h2>
            <p>
              {t.rich("for_access_correction_or_removal_of", { link1: chunks => <a href="mailto:completehealthcare20@gmail.com">{chunks}</a>, link2: chunks => <a href="tel:+9779849762189">{chunks}</a> })}
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
