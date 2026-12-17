import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import { getPathname } from '@/i18n/navigation';
import AppointmentButton from '@/components/AppointmentButton';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'conditions' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'conditions' });
  return (
    <>
      <div className="PageTreatments">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                {t("conditions_we_treat")}
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/knee-assessment.webp" loading="eager" decoding="async" fetchPriority="high" width={1173} height={665} draggable={false} alt={t("a_physiotherapist_checks_a_patient_s")} />
            </figure>
          </div>
        </section>
        <section className="BlockDownload" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("pain_relief_and_recovery_in_kathmandu")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("complete_healthcare_and_rehabilitation_center_in")}
                </p>
                <p>
                  {t("whether_you_have_back_pain_and")}
                </p>
              </div>
              <AppointmentButton className="TextCenter_button" />
            </div>
          </div>
        </section>
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/lower-back-pain.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_man_holds_his_lower_back")} />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              {t("conditions_treated")}
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              {t("back_pain_and_sciatica")}
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                {t("back_pain_is_one_of_the")}
              </p>
              <p>
                {t("guided_physiotherapy_helps_with_decompression_exercises")}
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href={getPathname({ locale, href: "/physiotherapy/" })}>
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    {t("discuss_your_symptoms")}
                  </span>
                </div>
                <div className="ButtonPrimary_border" aria-hidden="true"></div>
              </div>
            </a>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="Accordions" style={{"--accordions-length":"2"} as React.CSSProperties}>
            <div className="Accordions_wrapper">
              <div className="AccordionList">
                <h2 className="AccordionList_title">
                  {t("condition_groups")}
                </h2>
                <div className="AccordionList_description">
                  <p>
                    {t("conditions_are_grouped_by_the_area")}
                  </p>
                  <p>
                    {t("every_condition_starts_with_assessment_first")}
                  </p>
                </div>
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1969593458" aria-controls="accordion-section-1969593458" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("neck_shoulder_and_headaches")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1969593458" aria-labelledby="accordion-1969593458" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("neck_stiffness_shoulder_pain_frozen_shoulder")}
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
                        <button className="AccordionItem_button" id="accordion-1104169972" aria-controls="accordion-section-1104169972" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("knee_feet_and_ankle_pain")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1104169972" aria-labelledby="accordion-1104169972" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("knee_pain_leg_weakness_foot_pain")}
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
                      <img className="Image" src="/images/shoulder-assessment.webp" loading="lazy" decoding="async" width={1173} height={665} draggable={false} alt={t("a_physiotherapist_checks_a_seated_patient")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/knee-check.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_examines_a_seated_patient")} />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("neck_headaches")}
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
                        {t("knee_feet_ankle")}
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
                {t("sports_injuries")}
              </p>
              <h2 className="TextMedia_title">
                {t("recovery_after_injury_or_surgery")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t("minor_sprains_strains_and_joint_pain")}
                </p>
                <p>
                  {t("after_orthopedic_surgery_such_as_knee")}
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href={getPathname({ locale, href: "/treatments/" })}>
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      {t("see_treatments")}
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/sports-injury.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_runner_pauses_on_the_track")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                {t("headaches_migraines")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t.rich("tension_headaches_and_dizzinesscervical_strain_assessmentposture", { br: () => <br /> })}
                </p>
              </div>
              <AppointmentButton className="TextMedia_button" />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/headache.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_woman_rests_her_fingertips_on")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                {t("neck_shoulder_pain")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t.rich("neck_stiffness_and_upper_back_tensionmanual", { br: () => <br /> })}
                </p>
              </div>
              <AppointmentButton className="TextMedia_button" />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/neck-pain.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_woman_at_a_computer_holds")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                {t("back_pain_sciatica")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t.rich("lower_back_pain_and_stiffnessshooting_leg", { br: () => <br /> })}
                </p>
              </div>
              <AppointmentButton className="TextMedia_button" />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/back-assessment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_checks_a_seated_patient_2")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                {t("knee_feet_ankle_pain")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t.rich("knee_pain_and_leg_weaknessfoot_pain", { br: () => <br /> })}
                </p>
              </div>
              <AppointmentButton className="TextMedia_button" />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/ankle-exam.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_supports_the_heel_while")} />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                {t("home_treatment")}
              </h2>
              <div className="TextMedia_content">
                <p>
                  {t("recovery_is_easier_when_care_comes")}
                </p>
                <p>
                  {t("home_physiotherapy_supports_elderly_patients_stroke")}
                </p>
                <p>
                  {t("care_includes_home_safety_assessment_range")}
                </p>
              </div>
              <AppointmentButton className="TextMedia_button" label={t("book_home_visit")} />
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/home-assessment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_speaks_with_an_older")} />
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
                {t("hands_on_care_clear_follow_up")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("every_plan_is_guided_by_sudeep")}
                </p>
              </div>
              <div className="TextCenter_text TextCenter_text-more-description">
                <p>
                  {t("visit_the_clinic_in_kathmandu_16")}
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/rehab-equipment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_foam_roller_hand_weights_and")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/calf-massage.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("sudeep_dhital")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("lead_clinician_at_complete_healthcare_supporting")}
                  </p>
                </div>
                <AppointmentButton className="DualCards_button" />
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/clinic-hours.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_clock_beside_the_entrance_to")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/phone-booking.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("open_daily")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("complete_healthcare_and_rehabilitation_center_kathmandu")}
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
              {t("conditions_faq")}
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-384789132" aria-controls="faq-section-384789132" aria-expanded="false">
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
                  <div className="FaqItem_content" id="faq-section-384789132" aria-labelledby="faq-384789132" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p>
                        {t("we_treat_headaches_and_migraines_neck")}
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
                    <button className="FaqItem_button" id="faq-1645136800" aria-controls="faq-section-1645136800" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("do_you_treat_sciatica_and_back")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1645136800" aria-labelledby="faq-1645136800" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p>
                        {t("yes_treatment_can_include_decompression_exercises")}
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
                    <button className="FaqItem_button" id="faq-787616743" aria-controls="faq-section-787616743" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("can_treatment_be_done_at_home")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-787616743" aria-labelledby="faq-787616743" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p>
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
                    <button className="FaqItem_button" id="faq-163914741" aria-controls="faq-section-163914741" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("do_i_need_reports_or_scans")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-163914741" aria-labelledby="faq-163914741" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p>
                        {t("bring_any_reports_or_scans_if")}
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
                    <button className="FaqItem_button" id="faq-1483367251" aria-controls="faq-section-1483367251" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("where_is_complete_healthcare_located")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1483367251" aria-labelledby="faq-1483367251" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p>
                        {t("we_are_in_kathmandu_16_bypass")}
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
                          {t("more_questions")}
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
