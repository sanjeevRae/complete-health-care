import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import { getPathname } from '@/i18n/navigation';
import AppointmentButton from '@/components/AppointmentButton';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'home_treatement' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'home_treatement' });
  return (
    <>
      <div className="PageFitness">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                {t("home_treatment")}
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/home-therapy.webp" loading="eager" decoding="async" fetchPriority="high" width={1173} height={665} draggable={false} alt={t("a_physiotherapist_guides_an_older_woman")} />
            </figure>
          </div>
        </section>
        <section className="BlockTextSteps" data-layout-theme="light" data-background="--color-white">
          <div className="BlockTextSteps_wrapper">
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                {t("complete_healthcare_brings_physiotherapy_and_rehabilitation")}
              </p>
            </article>
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                {t("designed_for_elderly_patients_stroke_survivors")}
              </p>
              <p className="BlockTextSteps_text BlockTextSteps_text-more-description">
                {t.rich("open_daily_8_am_7_pmsame", { br: () => <br /> })}
              </p>
            </article>
            <div className="BlockTextSteps_item" aria-hidden="true"></div>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("home_treatment")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("three_areas_of_home_care")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("our_home_treatment_covers_assessment_and")}
                </p>
              </div>
              <AppointmentButton className="TextCenter_button" label={t("book_a_home_visit")} />
            </div>
          </div>
          <div className="Accordions" data-animation-out="next" style={{"--accordions-length":"3"} as React.CSSProperties}>
            <div className="Accordions_wrapper">
              <div className="AccordionList">
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1712407615" aria-controls="accordion-section-1712407615" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("area_1_home_assessment_safety")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1712407615" aria-labelledby="accordion-1712407615" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("we_begin_by_understanding_your_condition")}
                            <span className="Apple-converted-space"></span>
                          </p>
                          <p>
                            {t.rich("what_we_check", { em1: chunks => <em>{chunks}</em> })}
                          </p>
                          <ul>
                            <li>
                              {t("your_pain_stiffness_strength_and_range")}
                            </li>
                            <li>
                              {t("balance_walking_and_safe_movement_around")}
                            </li>
                            <li>
                              {t("slip_and_fall_risks_in_the")}
                            </li>
                            <li>
                              {t("bed_chair_and_toilet_transfers")}
                            </li>
                            <li>
                              {t("daily_routines_and_the_support_available")}
                            </li>
                            <li>
                              {t("recovery_goals_that_matter_to_you")}
                            </li>
                            <li>
                              {t("a_clear_home_exercise_and_follow")}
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
                        <button className="AccordionItem_button" id="accordion-114894596" aria-controls="accordion-section-114894596" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("area_2_movement_rehabilitation")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-114894596" aria-labelledby="accordion-114894596" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("guided_physiotherapy_at_home_to_rebuild")}
                          </p>
                          <p>
                            {t.rich("what_care_includes", { em1: chunks => <em>{chunks}</em> })}
                          </p>
                          <ul>
                            <li>
                              {t("passive_and_active_range_of_motion")}
                            </li>
                            <li>
                              {t("strengthening_and_mobility_training")}
                            </li>
                            <li>
                              {t("balance_and_walking_practice")}
                            </li>
                            <li>
                              {t("pain_and_stiffness_management")}
                            </li>
                            <li>
                              {t("breathing_and_circulation_exercises")}
                            </li>
                            <li>
                              {t("progress_review_and_plan_updates_at")}
                            </li>
                            <li></li>
                          </ul>
                          <p>
                            {t.rich("our_approach", { em1: chunks => <em>{chunks}</em> })}
                          </p>
                          <ul>
                            <li>
                              {t("hands_on_one_to_one_physiotherapy")}
                            </li>
                            <li>
                              {t("exercises_matched_to_your_ability_on")}
                            </li>
                            <li>
                              {t("focus_on_safe_technique_and_steady")}
                            </li>
                            <li>
                              {t("clear_follow_up_so_recovery_keeps")}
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
                        <button className="AccordionItem_button" id="accordion-1974555578" aria-controls="accordion-section-1974555578" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("area_3_daily_living_family_support")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1974555578" aria-labelledby="accordion-1974555578" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("recovery_is_also_about_everyday_life")}
                            <span className="Apple-converted-space"></span>
                          </p>
                          <p>
                            {t.rich("what_we_support", { em1: chunks => <em>{chunks}</em> })}
                          </p>
                          <ul>
                            <li>
                              {t("walking_sitting_and_standing_with_confidence")}
                            </li>
                            <li>
                              {t("dressing_bathing_and_personal_care_routines")}
                            </li>
                            <li>
                              {t("safe_transfers_between_bed_chair_and")}
                              <span className="Apple-converted-space"></span>
                            </li>
                            <li>
                              {t("family_education_on_safe_assistance")}
                            </li>
                            <li>
                              {t("home_safety_advice_for_daily_living")}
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
                      <img className="Image" src="/images/stair-practice.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_supports_an_older_woman")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/seated-exercise.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("an_older_man_practices_a_seated")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/assisted-walking.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_family_member_supports_an_older")} />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("area_1_home_assessment_safety")}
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
                        {t("area_2_movement_rehabilitation")}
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
                        {t("area_3_daily_living_family_support")}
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
        <section className="BlockTextMedia" data-layout-theme="light" data-background="--color-white">
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                {t("assessment")}
              </p>
              <h2 className="TextMedia_title">
                {t("assessment_and_personalised_home_care_plan")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t("good_home_treatment_starts_with_a")}
                </p>
                <ul>
                  <li>
                    {t("mobility_and_joint_function")}
                  </li>
                  <li>
                    {t("balance_and_walking_safety")}
                  </li>
                  <li>
                    {t("muscle_strength")}
                  </li>
                  <li>
                    {t("pain_and_stiffness")}
                  </li>
                  <li>
                    {t("daily_living_ability")}
                  </li>
                </ul>
                <p>
                  {t("from_there_sudeep_dhital_builds_a")}
                </p>
                <ul>
                  <li>
                    {t("guided_physiotherapy_sessions_at_home")}
                  </li>
                  <li>
                    {t("a_simple_home_exercise_programme")}
                  </li>
                  <li>
                    {t("family_training_and_safety_guidance")}
                  </li>
                  <li>
                    {t("follow_up_visits_to_review_progress")}
                  </li>
                </ul>
              </div>
              <AppointmentButton className="TextMedia_button" label={t("book_an_assessment")} />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/care-plan.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_takes_notes_while_discussing")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                {t("our_care")}
              </p>
              <h2 className="TextMedia_title">
                {t("sudeep_dhital_s_care_philosophy")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t("our_care_philosophy_centres_on_hands")}
                </p>
                <ul>
                  <li>
                    {t("one_to_one_physiotherapy_at_home")}
                  </li>
                  <li>
                    {t("care_for_elderly_stroke_and_post")}
                  </li>
                  <li>
                    {t("clear_home_exercise_plans_and_guidance")}
                  </li>
                  <li>
                    {t("family_education_on_safe_transfers")}
                    <span className="Apple-converted-space"></span>
                  </li>
                  <li>
                    {t("regular_reassessment_as_you_recover")}
                  </li>
                </ul>
              </div>
              <AppointmentButton className="TextMedia_button" label={t("book_a_home_visit")} />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/supportive-care.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_gently_holds_an_older")} />
            </figure>
          </article>
        </section>
        <section className="BlockTextList" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-none">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("why_choose_us")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("the_complete_healthcare_difference")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("complete_healthcare_and_rehabilitation_center_pvt")}
                </p>
              </div>
              <AppointmentButton className="TextCenter_button" label={t("book_a_home_visit")} />
            </div>
          </div>
          <ul className="BlockTextList_list">
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                01
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                {t("personalised")}
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                {t("no_two_recoveries_are_the_same")}
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                02
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                {t("hands_on_care")}
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                {t("treatment_is_led_by_sudeep_dhital")}
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                03
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                {t("family_involved")}
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                {t("family_members_learn_safe_transfers_home")}
              </p>
            </li>
          </ul>
        </section>
        <section className="BlockEvents" data-layout-theme="light" data-background="--color-white">
          <div className="TextCenter TextCenter-light">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-none">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("home_visits")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("types_of_home_care_visits")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("from_the_first_assessment_to_family")}
                </p>
              </div>
              <AppointmentButton className="TextCenter_button" label={t("book_a_home_visit")} />
            </div>
          </div>
          <div className="Events">
            <ul className="Events_list">
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/home-assessment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_speaks_with_an_older")} />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      {t("first_home_assessment")}
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        {t("a_first_visit_to_understand_your")}
                      </p>
                    </div>
                    <AppointmentButton className="EventItem_button" label={t("book_this_visit")} />
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/daily-activities.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("an_older_man_practices_lifting_a")} />
                  </figure>
                  <div className="EventItem_content EventItem_content-odd">
                    <h3 className="EventItem_text EventItem_text-title">
                      {t("stroke_recovery_at_home")}
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        {t("consistent_rehabilitation_at_home_after_a")}
                      </p>
                    </div>
                    <AppointmentButton className="EventItem_button" label={t("book_this_visit")} />
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/knee-brace.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_checks_the_fit_of")} />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      {t("post_surgery_recovery")}
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        {t("guided_rehabilitation_at_home_after_orthopaedic")}
                      </p>
                    </div>
                    <AppointmentButton className="EventItem_button" label={t("book_this_visit")} />
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/walker-support.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_helps_an_older_man")} />
                  </figure>
                  <div className="EventItem_content EventItem_content-odd">
                    <h3 className="EventItem_text EventItem_text-title">
                      {t("elderly_mobility_balance")}
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        {t("gentle_strengthening_balance_training_and_fall")}
                      </p>
                    </div>
                    <AppointmentButton className="EventItem_button" label={t("book_this_visit")} />
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/family-training.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_demonstrates_an_arm_exercise")} />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      {t("family_training_visit")}
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        {t("practical_training_for_family_members_on")}
                      </p>
                    </div>
                    <AppointmentButton className="EventItem_button" label={t("book_this_visit")} />
                  </div>
                </article>
              </li>
            </ul>
          </div>
        </section>
        <section className="BlockTextTrail" data-layout-theme="dark" data-background="--color-brown">
          <div className="BlockTextTrail_wrapper">
            <h2 className="BlockTextTrail_text BlockTextTrail_text-title">
              {t("care_at_home_without_the_journey")}
            </h2>
            <div className="BlockTextTrail_text BlockTextTrail_text-description">
              <p>
                {t("if_travelling_to_the_clinic_is")}
              </p>
            </div>
            <div className="BlockTextTrail_text BlockTextTrail_text-more-description">
              <p>
                {t.rich("home_treatment_availablesame_day_appointmentsclear_follow", { br: () => <br /> })}
              </p>
            </div>
            <a className="ButtonPrimary BlockTextTrail_button" href={getPathname({ locale, href: "/about_us/" })}>
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    {t("book_a_home_visit")}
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
              {t("home_treatment_faq")}
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1782633938" aria-controls="faq-section-1782633938" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("who_is_home_treatment_for")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1782633938" aria-labelledby="faq-1782633938" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("home_treatment_is_designed_for")}
                      </p>
                      <ul>
                        <li dir="ltr">
                          {t("elderly_patients_who_need_mobility_and")}
                        </li>
                        <li dir="ltr">
                          {t("stroke_survivors_rebuilding_movement_and_daily")}
                        </li>
                        <li dir="ltr">
                          {t("people_recovering_from_surgery_or_injury")}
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
                    <button className="FaqItem_button" id="faq-162828749" aria-controls="faq-section-162828749" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("how_do_i_book_a_home")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-162828749" aria-labelledby="faq-162828749" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t.rich("call_or_message_us_on_whatsapp", { link1: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">{chunks}</a> })}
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
                    <button className="FaqItem_button" id="faq-2051192159" aria-controls="faq-section-2051192159" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("do_i_need_a_referral_for")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-2051192159" aria-labelledby="faq-2051192159" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <div>
                        <div role="feed" aria-label={t("chat_messages")} aria-describedby="_r_4a9_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={498} aria-posinset={498} aria-label={t("message_498_of_498")}>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  {t("no_referral_is_needed_you_can")}
                                                </p>
                                                <p dir="ltr">
                                                  {t("if_you_have_hospital_discharge_notes")}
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
                    <button className="FaqItem_button" id="faq-609287635" aria-controls="faq-section-609287635" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_happens_during_the_first_home")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-609287635" aria-labelledby="faq-609287635" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("we_assess_your_pain_mobility_strength")}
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
                    <button className="FaqItem_button" id="faq-2089567223" aria-controls="faq-section-2089567223" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("can_family_members_be_involved_in")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-2089567223" aria-labelledby="faq-2089567223" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("yes_we_encourage_family_involvement_and")}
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
                    <button className="FaqItem_button" id="faq-1827030668" aria-controls="faq-section-1827030668" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_are_the_three_areas_of")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1827030668" aria-labelledby="faq-1827030668" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <div>
                        <div role="feed" aria-label={t("chat_messages")} aria-describedby="_r_2tm_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={330} aria-posinset={330} aria-label={t("message_330_of_330")}>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  {t("home_assessment_safety_checks_your_condition")}
                                                </p>
                                                <p dir="ltr">
                                                  {t("movement_rehabilitation_rebuilds_strength_mobility_and")}
                                                </p>
                                                <p dir="ltr">
                                                  {t("daily_living_family_support_helps_with")}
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
