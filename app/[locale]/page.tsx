import LanguageSwitch from '@/components/LanguageSwitch';
import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import { getPathname } from '@/i18n/navigation';
import AppointmentButton from '@/components/AppointmentButton';
import type { Metadata } from 'next';
import Conditions from '@/components/Conditions';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'home' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'home' });
  return (
    <>
      <div className="PageHome">
        <section className="BlockWelcome" data-layout-theme="light">
          <div className="BlockWelcome_media BlockWelcome_media-foreground">
            <picture className="BlockWelcome_image">
              <source media="(orientation: portrait)" srcSet="/images/guided-shoulder-exercise-portrait.webp" width={941} height={1672} />
              <img className="Image" src="/images/guided-shoulder-exercise.webp" loading="eager" decoding="async" fetchPriority="high" width={1536} height={1024} draggable={false} alt={t("a_physiotherapist_supports_a_seated_woman")} />
            </picture>
            <div className="BlockWelcome_head">
              <h1 className="BlockWelcome_title">
                <img className="LogoImg LogoImg-white" src="/logo-white.png" alt="" width={512} height={512} />
                <span className="LogoText">{t("complete_health_care_and_rehabitation_centre")}</span>
                <span>
                  {t("complete_healthcare")}
                </span>
              </h1>
              <button className="ButtonMenu" id="button-menu" aria-expanded="false" aria-controls="menu">
                <div className="ButtonMenu_icon" aria-hidden="true">
                  <div className="ButtonMenu_open">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="ButtonMenu_close">
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="ButtonMenu_text">
                  <span className="ButtonMenu_label">
                    {t("menu")}
                  </span>
                </div>
              </button>
              <div className="HeaderActions">
                <LanguageSwitch />
                <ul className="HeaderCta">
                  <li className="HeaderCta_item">
                    <AppointmentButton header />
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="BlockWelcome_wrapper">
            <p className="BlockWelcome_text">
              <span className="BlockWelcome_words">
                <span className="BlockWelcome_line">{t("a_trusted_physiotherapy_and_rehabilitation_clinic")}</span>
                <span className="BlockWelcome_line">{t("kathmandu_complete_healthcare_from_complete")}</span>
                <span className="BlockWelcome_line">{t("meaning_whole_or_total_is_rooted")}</span>
                <span className="BlockWelcome_line">{t("customs_and_a_deep_connection_to")}</span>
                <span className="BlockWelcome_line">{t("and_wellbeing")}</span>
              </span>
            </p>
          </div>
        </section>
        <Conditions />
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("complete_healthcare")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("care_that_moves_you_forward")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("clinic_based_care_or_home_treatment")}
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href={getPathname({ locale, href: "/about_us/" })}>
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      {t("about_us")}
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/treatment-room.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("treatment_table_exercise_balls_and_resistance")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/knee-check.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("care_at_the_clinic")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("physiotherapy_massage_and_steam_therapy_cupping")}
                  </p>
                </div>
                <AppointmentButton className="DualCards_button" />
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/home-assessment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_speaks_with_an_older")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/hand-exercise.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("care_at_your_home")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("home_treatment_for_elderly_patients_stroke")}
                  </p>
                </div>
                <AppointmentButton className="DualCards_button" />
              </div>
            </article>
          </div>
        </section>
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/phone-booking.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_receptionist_takes_a_call_at")} />
            </figure>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              {t("visit_complete_healthcare")}
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                {t("find_us_at_kathmandu_16_bypass")}
              </p>
            </div>
            <div className="BlockMediaCard_text BlockMediaCard_text-more-description">
              <p>
                {t.rich("open_8_am_7_pm_dailysame", { br: () => <br /> })}
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href={getPathname({ locale, href: "/contact/" })}>
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    {t("learn_more")}
                  </span>
                </div>
                <div className="ButtonPrimary_border" aria-hidden="true"></div>
              </div>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
