import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import { getPathname } from '@/i18n/navigation';
import AppointmentButton from '@/components/AppointmentButton';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'physiotherapy' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'physiotherapy' });
  return (
    <>
      <div className="PageBathhouse">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                {t("move_better_live_stronger_recover_with")}
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/resistance-training.webp" loading="eager" decoding="async" fetchPriority="high" width={1173} height={665} draggable={false} alt={t("a_patient_practices_a_resistance_band")} />
            </figure>
          </div>
        </section>
        <section className="BlockTextSteps" data-layout-theme="light" data-background="--color-white">
          <div className="BlockTextSteps_wrapper">
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                {t("from_pain_and_stiffness_to_strength")}
              </p>
            </article>
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                {t("complete_healthcare_and_rehabilitation_center_brings")}
              </p>
              <p className="BlockTextSteps_text BlockTextSteps_text-more-description">
                {t.rich("open_daily_8_am_7_pmsame", { br: () => <br /> })}
              </p>
            </article>
            <div className="BlockTextSteps_item" aria-hidden="true"></div>
          </div>
        </section>
        <section className="BlockMedia" data-layout-theme="dark">
          <div className="BlockMedia_wrapper">
            <figure className="BlockMedia_media">
              <img className="Image" src="/images/rehab-studio.webp" loading="lazy" decoding="async" width={1173} height={665} draggable={false} alt={t("a_rehabilitation_room_with_walking_rails")} />
            </figure>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("physiotherapy_treatments")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("care_for_pain_injury_and_recovery")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("hands_on_assessment_and_a_clear")}
                </p>
              </div>
            </div>
          </div>
          <div className="Accordions" style={{"--accordions-length":"6"} as React.CSSProperties}>
            <div className="Accordions_wrapper">
              <div className="AccordionList">
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-334290918" aria-controls="accordion-section-334290918" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("back_pain_sciatica")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-334290918" aria-labelledby="accordion-334290918" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("lower_back_pain_sciatica_nerve_irritation")}
                            <span className="Apple-converted-space"></span>
                          </p>
                        </div>
                        <div className="AccordionItem_content-placeholder" aria-hidden="true">
                          <div></div>
                        </div>
                      </div>
                      <div className="AccordionItem_border" aria-hidden="true">
                        <div></div>
                      </div>
                    </article>
                  </li>
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1701773847" aria-controls="accordion-section-1701773847" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("neck_pain_headaches")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1701773847" aria-labelledby="accordion-1701773847" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("neck_stiffness_shoulder_pain_postural_strain")}
                          </p>
                        </div>
                        <div className="AccordionItem_content-placeholder" aria-hidden="true">
                          <div></div>
                        </div>
                      </div>
                      <div className="AccordionItem_border" aria-hidden="true">
                        <div></div>
                      </div>
                    </article>
                  </li>
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-229461652" aria-controls="accordion-section-229461652" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("sports_injuries")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-229461652" aria-labelledby="accordion-229461652" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("sprains_strains_and_sports_injuries_are")}
                            <span className="Apple-converted-space"></span>
                          </p>
                        </div>
                        <div className="AccordionItem_content-placeholder" aria-hidden="true">
                          <div></div>
                        </div>
                      </div>
                      <div className="AccordionItem_border" aria-hidden="true">
                        <div></div>
                      </div>
                    </article>
                  </li>
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1791589958" aria-controls="accordion-section-1791589958" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("knee_feet_ankle_pain")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1791589958" aria-labelledby="accordion-1791589958" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("knee_pain_leg_weakness_foot_pain")}
                            <em>
                              <span className="Apple-converted-space"></span>
                            </em>
                          </p>
                          <p>
                            {t("home_visits_available")}
                          </p>
                        </div>
                        <div className="AccordionItem_content-placeholder" aria-hidden="true">
                          <div></div>
                        </div>
                      </div>
                      <div className="AccordionItem_border" aria-hidden="true">
                        <div></div>
                      </div>
                    </article>
                  </li>
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-511774664" aria-controls="accordion-section-511774664" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("post_surgical_recovery")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-511774664" aria-labelledby="accordion-511774664" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("after_surgery_such_as_ligament_reconstruction")}
                          </p>
                          <p>
                            <em>
                              <span className="Apple-converted-space">
                                {t("home_visits_available")}
                              </span>
                            </em>
                          </p>
                        </div>
                        <div className="AccordionItem_content-placeholder" aria-hidden="true">
                          <div></div>
                        </div>
                      </div>
                      <div className="AccordionItem_border" aria-hidden="true">
                        <div></div>
                      </div>
                    </article>
                  </li>
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-146164566" aria-controls="accordion-section-146164566" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("frozen_shoulder_stiffness")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-146164566" aria-labelledby="accordion-146164566" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("frozen_shoulder_joint_stiffness_and_stubborn")}
                          </p>
                          <p>
                            <em>
                              <span className="Apple-converted-space">
                                {t("home_visits_available")}
                              </span>
                            </em>
                          </p>
                        </div>
                        <div className="AccordionItem_content-placeholder" aria-hidden="true">
                          <div></div>
                        </div>
                      </div>
                      <div className="AccordionItem_border" aria-hidden="true">
                        <div></div>
                      </div>
                    </article>
                  </li>
                </ul>
              </div>
              <div className="AccordionCarousel">
                <ul className="AccordionCarousel_list">
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/lower-back-pain.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_man_holds_his_lower_back")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/neck-pain.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_woman_at_a_computer_holds")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/sports-injury.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_runner_pauses_on_the_track")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/ankle-exam.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_supports_the_heel_while")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/parallel-bars.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("an_older_man_practices_walking_between")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/shoulder-mobility.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_woman_reaches_up_along_wooden")} />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("back_pain_sciatica")}
                      </span>
                      <svg className="AccordionCarousel_buttonBorder" width={10} height={10} viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
                        <circle className="AccordionCarousel_buttonCircle" cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                    </button>
                  </li>
                  <li>
                    <button className="AccordionCarousel_button" data-index="1" aria-disabled="false">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("neck_pain_headaches")}
                      </span>
                      <svg className="AccordionCarousel_buttonBorder" width={10} height={10} viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
                        <circle className="AccordionCarousel_buttonCircle" cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                    </button>
                  </li>
                  <li>
                    <button className="AccordionCarousel_button" data-index="2" aria-disabled="false">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("sports_injuries")}
                      </span>
                      <svg className="AccordionCarousel_buttonBorder" width={10} height={10} viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
                        <circle className="AccordionCarousel_buttonCircle" cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                    </button>
                  </li>
                  <li>
                    <button className="AccordionCarousel_button" data-index="3" aria-disabled="false">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("knee_feet_ankle_pain")}
                      </span>
                      <svg className="AccordionCarousel_buttonBorder" width={10} height={10} viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
                        <circle className="AccordionCarousel_buttonCircle" cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                    </button>
                  </li>
                  <li>
                    <button className="AccordionCarousel_button" data-index="4" aria-disabled="false">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("post_surgical_recovery")}
                      </span>
                      <svg className="AccordionCarousel_buttonBorder" width={10} height={10} viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
                        <circle className="AccordionCarousel_buttonCircle" cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                    </button>
                  </li>
                  <li>
                    <button className="AccordionCarousel_button" data-index="5" aria-disabled="false">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("frozen_shoulder_stiffness")}
                      </span>
                      <svg className="AccordionCarousel_buttonBorder" width={10} height={10} viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
                        <circle className="AccordionCarousel_buttonCircle" cx="5" cy="5" r="4.625" stroke="currentColor" strokeWidth="0.75" />
                      </svg>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/knee-check.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_examines_a_seated_patient")} />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              {t("physiotherapy_care")}
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              {t("hands_on_recovery_guided_by_sudeep")}
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                {t("every_plan_starts_with_a_hands")}
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href={getPathname({ locale, href: "/treatments/" })}>
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    {t("explore_treatments")}
                  </span>
                </div>
                <div className="ButtonPrimary_border" aria-hidden="true"></div>
              </div>
            </a>
          </div>
        </section>
        <section className="BlockMedia" data-layout-theme="dark">
          <div className="BlockMedia_wrapper">
            <figure className="BlockMedia_media">
              <img className="Image" src="/images/walking-practice.webp" loading="lazy" decoding="async" width={1173} height={665} draggable={false} alt={t("a_therapist_guides_a_man_as")} />
            </figure>
          </div>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("more_ways_we_help")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("therapies_that_support_recovery")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("alongside_physiotherapy_the_clinic_offers_massage")}
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/calf-massage.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_massages_a_patient_s")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/treatment-room.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("massage_therapy")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("hands_on_muscle_relief_and_relaxation")}
                  </p>
                </div>
                <AppointmentButton className="DualCards_button" />
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/cupping.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("glass_cupping_vessels_and_individually_packaged")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/acupuncture.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("cupping_dry_needling")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("focused_treatment_for_muscle_tension_and")}
                  </p>
                </div>
                <AppointmentButton className="DualCards_button" />
              </div>
            </article>
          </div>
        </section>
        <section className="BlockTextTrail" data-layout-theme="dark" data-background="--color-brown">
          <div className="BlockTextTrail_wrapper">
            <p className="BlockTextTrail_text BlockTextTrail_text-surtitle">
              {t("home_treatment")}
            </p>
            <h2 className="BlockTextTrail_text BlockTextTrail_text-title">
              {t("care_that_comes_to_your_home")}
            </h2>
            <div className="BlockTextTrail_text BlockTextTrail_text-description">
              <p>
                {t("for_elderly_patients_stroke_survivors_and")}
              </p>
            </div>
            <div className="BlockTextTrail_text BlockTextTrail_text-more-description">
              <p>
                {t.rich("same_day_appointmentshome_treatment_availableclear_follow", { br: () => <br /> })}
              </p>
            </div>
            <a className="ButtonPrimary BlockTextTrail_button" href={getPathname({ locale, href: "/about_us/" })}>
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    {t("see_home_care")}
                  </span>
                </div>
                <div className="ButtonPrimary_border" aria-hidden="true"></div>
              </div>
            </a>
          </div>
        </section>
        <section className="BlockFaq" data-layout-theme="dark" data-background="--color-black">
          <div className="BlockFaq_wrapper">
            <h2 className="BlockFaq_title">
              {t("physiotherapy_faq")}
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1441782130" aria-controls="faq-section-1441782130" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_happens_at_my_first_physiotherapy")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1441782130" aria-labelledby="faq-1441782130" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("your_first_visit_includes_an_opd")}
                      </p>
                    </div>
                    <div className="FaqItem_content-placeholder" aria-hidden="true">
                      <div></div>
                    </div>
                  </div>
                  <div className="FaqItem_border" aria-hidden="true">
                    <div></div>
                  </div>
                </article>
              </li>
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1962625810" aria-controls="faq-section-1962625810" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("which_conditions_do_you_treat")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1962625810" aria-labelledby="faq-1962625810" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <div>
                        <div role="feed" aria-label={t("chat_messages")} aria-describedby="_r_2tm_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={326} aria-posinset={326} aria-label={t("message_326_of_326")}>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  {t("we_help_with_back_pain_and")}
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="FaqItem_content-placeholder" aria-hidden="true">
                      <div></div>
                    </div>
                  </div>
                  <div className="FaqItem_border" aria-hidden="true">
                    <div></div>
                  </div>
                </article>
              </li>
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1704790152" aria-controls="faq-section-1704790152" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("do_i_need_to_book_in")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1704790152" aria-labelledby="faq-1704790152" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("same_day_appointments_are_available_and")}
                      </p>
                    </div>
                    <div className="FaqItem_content-placeholder" aria-hidden="true">
                      <div></div>
                    </div>
                  </div>
                  <div className="FaqItem_border" aria-hidden="true">
                    <div></div>
                  </div>
                </article>
              </li>
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1473313910" aria-controls="faq-section-1473313910" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_should_i_bring_to_my")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1473313910" aria-labelledby="faq-1473313910" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("wear_comfortable_clothing_you_can_move")}
                      </p>
                    </div>
                    <div className="FaqItem_content-placeholder" aria-hidden="true">
                      <div></div>
                    </div>
                  </div>
                  <div className="FaqItem_border" aria-hidden="true">
                    <div></div>
                  </div>
                </article>
              </li>
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1088519303" aria-controls="faq-section-1088519303" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("do_you_offer_treatment_at_home")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1088519303" aria-labelledby="faq-1088519303" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("yes_home_treatment_is_arranged_for")}
                      </p>
                    </div>
                    <div className="FaqItem_content-placeholder" aria-hidden="true">
                      <div></div>
                    </div>
                  </div>
                  <div className="FaqItem_border" aria-hidden="true">
                    <div></div>
                  </div>
                </article>
              </li>
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1551019726" aria-controls="faq-section-1551019726" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_is_cupping_and_dry_needling")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1551019726" aria-labelledby="faq-1551019726" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("dry_needling_uses_fine_sterile_needles")}
                      </p>
                    </div>
                    <div className="FaqItem_content-placeholder" aria-hidden="true">
                      <div></div>
                    </div>
                  </div>
                  <div className="FaqItem_border" aria-hidden="true">
                    <div></div>
                  </div>
                </article>
              </li>
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1832766360" aria-controls="faq-section-1832766360" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("where_is_the_clinic_and_how")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1832766360" aria-labelledby="faq-1832766360" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("complete_healthcare_and_rehabilitation_center_pvt")}
                      </p>
                    </div>
                    <div className="FaqItem_content-placeholder" aria-hidden="true">
                      <div></div>
                    </div>
                  </div>
                  <div className="FaqItem_border" aria-hidden="true">
                    <div></div>
                  </div>
                </article>
              </li>
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <a className="FaqItem_button" href={getPathname({ locale, href: "/faq/" })}>
                      <span className="FaqItem_label">
                        <span>
                          {t("view_all_faqs")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </a>
                  </h3>
                </article>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
