import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'cookies-policy' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'cookies-policy' });
  return (
    <>
      <div className="PageDefault">
        <article className="PageDefault_article" data-layout-theme="dark" data-background="--color-black">
          <div className="PageDefault_content">
            <h1>
              {t("cookies_policy")}
            </h1>
            <p>
              {t("this_website_uses_cookies_cookies_are")}
            </p>
            <h2>
              {t("what_cookies_do")}
            </h2>
            <ul>
              <li>
                {t("essential_cookies_help_pages_load_and")}
              </li>
              <li>
                {t("preference_cookies_remember_choices_you_make")}
              </li>
              <li>
                {t("embedded_content_such_as_maps_may")}
              </li>
            </ul>
            <h2>
              {t("managing_cookies")}
            </h2>
            <p>
              {t("you_can_accept_or_decline_non")}
            </p>
            <h2>
              {t("questions")}
            </h2>
            <p>
              {t.rich("for_questions_about_cookies_or_privacy", { link1: chunks => <a href="mailto:completehealthcare20@gmail.com">{chunks}</a>, link2: chunks => <a href="tel:+9779849762189">{chunks}</a> })}
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
