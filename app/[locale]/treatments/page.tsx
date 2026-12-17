import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import { getPathname } from '@/i18n/navigation';
import AppointmentButton from '@/components/AppointmentButton';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'treatments' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'treatments' });
  return (
    <>
      <div className="PageTreatments">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                {t("treatments")}
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/shoulder-assessment.webp" loading="eager" decoding="async" fetchPriority="high" width={1173} height={665} draggable={false} alt={t("a_physiotherapist_checks_a_seated_patient")} />
            </figure>
          </div>
        </section>
        <section className="BlockDownload" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("complete_healthcare")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("explore_our_treatments")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("with_hands_on_assessment_and_practical")}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/back-assessment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_checks_a_seated_patient_2")} />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              {t("patient_favourite")}
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              {t("physiotherapy_for_back_neck_and_shoulder")}
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                {t("a_personalised_rehabilitation_session_combining_hands")}
              </p>
            </div>
            <AppointmentButton className="BlockMediaCard_button" />
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="Accordions" style={{"--accordions-length":"4"} as React.CSSProperties}>
            <div className="Accordions_wrapper">
              <div className="AccordionList">
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-443863450" aria-controls="accordion-section-443863450" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("physiotherapy")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-443863450" aria-labelledby="accordion-443863450" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t.rich("movement_recovery_and_strengthening", { b1: chunks => <b>{chunks}</b> })}
                          </p>
                          <ul>
                            <li>
                              {t("hands_on_clinical_assessment_manual_therapy")}
                            </li>
                          </ul>
                          <p>
                            {t.rich("guided_stretching_and_mobility", { b1: chunks => <b>{chunks}</b> })}
                          </p>
                          <ul>
                            <li>
                              {t("assisted_stretching_joint_mobilisation_and_posture")}
                            </li>
                          </ul>
                          <div>
                            <div></div>
                          </div>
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
                        <button className="AccordionItem_button" id="accordion-651557691" aria-controls="accordion-section-651557691" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("massage_steam_therapy")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-651557691" aria-labelledby="accordion-651557691" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t.rich("massage_therapy", { strong1: chunks => <strong>{chunks}</strong> })}
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                {t("deep_tissue_massage_firm_focused_work")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("relaxation_massage_gentle_hands_on_therapy")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("sports_massage_targeted_muscle_relief_for")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("posture_relief_focused_work_for_neck")}
                              </p>
                            </li>
                          </ul>
                          <p>
                            {t.rich("steam_therapy", { strong1: chunks => <strong>{chunks}</strong> })}
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                {t("steam_for_stiffness_warmth_based_therapy")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("steam_with_massage_a_combined_session")}
                              </p>
                            </li>
                          </ul>
                          <p dir="ltr">
                            {t.rich("who_it_helps", { b1: chunks => <b>{chunks}</b> })}
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                {t("neck_and_shoulder_tension_from_desk")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("lower_back_stiffness_from_commuting_lifting")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("stress_poor_sleep_and_general_muscle")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("muscle_soreness_and_tightness_after_sports")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("desk_workers_with_postural_strain_headaches")}
                              </p>
                            </li>
                          </ul>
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
                        <button className="AccordionItem_button" id="accordion-194688261" aria-controls="accordion-section-194688261" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("cupping_dry_needling_acupuncture")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-194688261" aria-labelledby="accordion-194688261" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t.rich("cupping_dry_needling", { strong1: chunks => <strong>{chunks}</strong> })}
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                {t("dry_needling_fine_sterile_needles_into")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("cupping_therapy_suction_cups_increase_blood")}
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                {t("combined_treatment_dry_needling_and_cupping")}
                              </p>
                            </li>
                          </ul>
                          <p>
                            {t.rich("acupuncture", { b1: chunks => <b>{chunks}</b> })}
                          </p>
                          <ul>
                            <li dir="ltr">
                              {t("acupuncture_for_pain_relief_needle_based")}
                            </li>
                            <li dir="ltr">
                              {t("acupuncture_for_headaches_treatment_support_for")}
                            </li>
                            <li dir="ltr">
                              {t("acupuncture_for_balance_gentle_therapeutic_care")}
                            </li>
                            <li dir="ltr">
                              {t("clear_guidance_every_session_is_explained")}
                            </li>
                          </ul>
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
                        <button className="AccordionItem_button" id="accordion-1054997036" aria-controls="accordion-section-1054997036" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("opd_consultation_lab")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1054997036" aria-labelledby="accordion-1054997036" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p dir="ltr">
                            {t.rich("opd_consultation", { strong1: chunks => <strong>{chunks}</strong> })}
                          </p>
                          <ul>
                            <li dir="ltr">
                              {t("clinical_consultation_for_symptoms_movement_assessment")}
                            </li>
                            <li dir="ltr">
                              {t("follow_up_planning_progress_checks_updated")}
                            </li>
                          </ul>
                          <p dir="ltr">
                            {t.rich("lab_support", { strong1: chunks => <strong>{chunks}</strong> })}
                          </p>
                          <ul>
                            <li dir="ltr">
                              {t("diagnostic_support_to_help_patients_move")}
                            </li>
                            <li dir="ltr">
                              {t("from_consultation_to_care_results_are")}
                            </li>
                          </ul>
                          <p dir="ltr">
                            {t.rich("home_treatment", { strong1: chunks => <strong>{chunks}</strong> })}
                          </p>
                          <ul>
                            <li dir="ltr">
                              {t("care_at_home_for_elderly_patients")}
                            </li>
                          </ul>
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
                      <img className="Image" src="/images/shoulder-mobility.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_woman_reaches_up_along_wooden")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/calf-massage.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_massages_a_patient_s")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/cupping.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("glass_cupping_vessels_and_individually_packaged")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/outpatient-consultation.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_doctor_speaks_with_a_patient")} />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("physiotherapy")}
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
                        {t("massage_steam_therapy")}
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
                        {t("cupping_dry_needling_acupuncture")}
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
                        {t("opd_consultation_lab")}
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
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("care_at_clinic_or_home")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("treatment_plans_shaped_around_your_recovery")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("every_plan_starts_with_assessment_visit")}
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/first-consultation.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_listens_as_a_patient")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/appointment-desk.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("your_first_visit")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("consultation_assessment_and_a_clear_recovery")}
                  </p>
                </div>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/parallel-bars.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("an_older_man_practices_walking_between")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/rehab-equipment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("follow_up_care")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("progress_is_reviewed_at_each_visit")}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="BlockTextMedia" data-layout-theme="light" data-background="--color-white">
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                {t("home_treatment_2")}
              </p>
              <h2 className="TextMedia_title">
                {t("recovery_care_at_home")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t("designed_for_elderly_patients_stroke_survivors")}
                </p>
                <div>
                  <div role="feed" aria-label={t("chat_messages")} aria-describedby="_r_1pc_">
                    <div tabIndex={0} role="article" aria-setsize={410} aria-posinset={410} aria-label={t("message_410_of_410")}>
                      <ul>
                        <li dir="ltr">
                          {t("we_assess_your_home_environment_to")}
                        </li>
                        <li dir="ltr">
                          {t("passive_and_active_range_of_motion")}
                        </li>
                        <li dir="ltr">
                          {t("re_learn_daily_functional_tasks_such")}
                        </li>
                      </ul>
                      <p>
                        {t("family_members_learn_safe_transfers_and")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <AppointmentButton className="TextMedia_button" />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/hand-exercise.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_supports_a_patient_s")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                {t("conditions")}
              </p>
              <h2 className="TextMedia_title">
                {t("conditions_we_treat")}
              </h2>
              <div className="TextMedia_content">
                <p dir="ltr">
                  {t("from_back_pain_and_sciatica_to")}
                </p>
                <p dir="ltr">
                  {t("common_reasons_patients_visit_us")}
                </p>
                <ul>
                  <li dir="ltr">
                    {t("headaches_migraines_and_neck_pain_from")}
                  </li>
                  <li dir="ltr">
                    {t("back_pain_sciatica_knee_pain_sports")}
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      {t("see_conditions")}
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/neck-pain.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_woman_at_a_computer_holds")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                {t("conditions_treated")}
              </h2>
              <div className="TextMedia_content">
                <p dir="ltr">
                  {t("everyday_pain_is_common_in_kathmandu")}
                </p>
                <p dir="ltr">
                  {t("each_plan_is_built_around_your")}
                </p>
                <ul dir="ltr">
                  <li>
                    {t("hands_on_assessment_before_treatment_begins")}
                  </li>
                  <li>
                    {t("clinic_care_or_home_treatment_available")}
                  </li>
                  <li>
                    {t("same_day_appointments_open_daily")}
                  </li>
                  <li>
                    {t("clear_home_exercise_guidance_at_every")}
                  </li>
                  <li>
                    {t("open_daily_from_8_am_to")}
                  </li>
                </ul>
              </div>
              <AppointmentButton className="TextMedia_button" />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/sports-injury.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_runner_pauses_on_the_track")} />
            </figure>
          </article>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("why_choose_us")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("care_led_by_sudeep_dhital")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("complete_healthcare_and_rehabilitation_center_brings")}
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/knee-check.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_examines_a_seated_patient")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/treatment-room.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("hands_on_physiotherapy")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("assessment_manual_therapy_and_guided_exercise")}
                  </p>
                </div>
                <AppointmentButton className="DualCards_button" />
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/home-visit-kit.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_home_physiotherapy_kit_with_a")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/home-assessment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("home_treatment_available")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("physiotherapy_at_home_for_elderly_patients")}
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        {t("call_the_clinic")}
                      </span>
                    </div>
                    <div className="ButtonPrimary_border" aria-hidden="true"></div>
                  </div>
                </a>
              </div>
            </article>
          </div>
        </section>
        <section className="BlockFaq" data-layout-theme="dark" data-background="--color-black">
          <div className="BlockFaq_wrapper">
            <h2 className="BlockFaq_title">
              {t("treatment_faq")}
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-565363292" aria-controls="faq-section-565363292" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_treatments_are_available_at_complete")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-565363292" aria-labelledby="faq-565363292" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t.rich("complete_healthcare_offers_physiotherapy_massage_and", { link1: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">{chunks}</a>, link2: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">{chunks}</a> })}
                      </p>
                      <p dir="ltr">
                        {t("treatments_help_back_pain_sciatica_neck")}
                      </p>
                      <p dir="ltr">
                        {t.rich("you_can_book_on_whatsapp", { link1: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">{chunks}</a> })}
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
                    <button className="FaqItem_button" id="faq-1492300538" aria-controls="faq-section-1492300538" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("do_i_need_a_referral_to")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1492300538" aria-labelledby="faq-1492300538" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("no_referral_is_needed_for_most")}
                      </p>
                      <ul>
                        <li dir="ltr">
                          {t.rich("sudeep_dhital_will_assess_your_symptoms", { link1: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">{chunks}</a> })}
                        </li>
                        <li dir="ltr">
                          {t.rich("home_treatment_is_available_for_patients", { link1: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">{chunks}</a> })}
                        </li>
                      </ul>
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
                    <button className="FaqItem_button" id="faq-922064136" aria-controls="faq-section-922064136" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("do_i_need_to_book_treatments")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-922064136" aria-labelledby="faq-922064136" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t.rich("same_day_appointments_are_often_available", { link1: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">{chunks}</a> })}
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
                    <button className="FaqItem_button" id="faq-1696234798" aria-controls="faq-section-1696234798" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("is_home_treatment_available")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1696234798" aria-labelledby="faq-1696234798" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("yes_home_treatment_is_available_in")}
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
                    <button className="FaqItem_button" id="faq-314231862" aria-controls="faq-section-314231862" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_should_i_do_before_my")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-314231862" aria-labelledby="faq-314231862" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <div>
                        <div tabIndex={0} role="article" aria-setsize={348} aria-posinset={340} aria-label={t("message_340_of_348")}>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <p dir="ltr">
                                            {t("wear_comfortable_clothing_and_bring_any")}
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
