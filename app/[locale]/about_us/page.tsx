import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import { getPathname } from '@/i18n/navigation';
import AppointmentButton from '@/components/AppointmentButton';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'about_us' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'about_us' });
  return (
    <>
      <div className="PageMemberships">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                {t("about_complete_healthcare")}
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/rehab-studio.webp" loading="eager" decoding="async" fetchPriority="high" width={1173} height={665} draggable={false} alt={t("a_rehabilitation_room_with_walking_rails")} />
            </figure>
          </div>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("about_us")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("guiding_recovery_through_focused_hands_on")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("complete_healthcare_and_rehabilitation_center_pvt")}
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/parallel-bars.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("an_older_man_practices_walking_between")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/knee-check.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("clinic_based_care")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("visit_our_kathmandu_clinic_for_hands")}
                  </p>
                </div>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/walker-support.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_therapist_helps_an_older_man")} />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/home-visit-kit.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  {t("home_treatment")}
                </h3>
                <div className="DualCards_description">
                  <p>
                    {t("therapy_care_arranged_at_home_for")}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="Accordions" data-animation-in="previous" style={{"--accordions-length":"3"} as React.CSSProperties}>
            <div className="Accordions_wrapper">
              <div className="AccordionList">
                <h2 className="AccordionList_title">
                  {t("care_shaped_around_your_journey")}
                </h2>
                <div className="AccordionList_description">
                  <p>
                    {t("we_bring_physiotherapy_wellness_therapy_opd")}
                  </p>
                </div>
                <AppointmentButton className="AccordionList_button" />
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1881910187" aria-controls="accordion-section-1881910187" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("our_approach")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1881910187" aria-labelledby="accordion-1881910187" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p dir="ltr">
                            {t("every_plan_starts_with_a_hands")}
                          </p>
                          <ul dir="ltr">
                            <li>
                              {t("hands_on_assessment_first")}
                            </li>
                            <li>
                              {t("clear_treatment_plan_and_next_steps")}
                            </li>
                            <li>
                              {t("home_exercise_guidance")}
                            </li>
                            <li>
                              {t("regular_follow_up_care")}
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
                        <button className="AccordionItem_button" id="accordion-426999763" aria-controls="accordion-section-426999763" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("why_choose_us")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-426999763" aria-labelledby="accordion-426999763" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p dir="ltr">
                            {t("clinic_and_home_care_under_one")}
                          </p>
                          <ul dir="ltr">
                            <li>
                              {t("hands_on_physiotherapy")}
                            </li>
                            <li>
                              {t("home_treatment_available")}
                            </li>
                            <li>
                              {t("opd_consultation_and_lab_support")}
                            </li>
                            <li>
                              {t("acupuncture_and_cupping")}
                            </li>
                            <li>
                              {t("massage_and_steam_therapy")}
                            </li>
                            <li>
                              {t("open_daily_8_am_to_7")}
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
                        <button className="AccordionItem_button" id="accordion-40360070" aria-controls="accordion-section-40360070" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("services_at_a_glance")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-40360070" aria-labelledby="accordion-40360070" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p dir="ltr">
                            {t("eight_services_working_together_chosen_and")}
                          </p>
                          <ul dir="ltr">
                            <li>
                              {t("physiotherapy_and_rehabilitation")}
                            </li>
                            <li>
                              {t("home_treatment_available")}
                            </li>
                            <li>
                              {t("opd_consultation_and_lab_support")}
                            </li>
                            <li>
                              {t("cupping_dry_needling_and_acupuncture")}
                            </li>
                            <li>
                              {t("home_treatment_visits")}
                            </li>
                            <li>
                              {t("opd_consultation")}
                            </li>
                            <li>
                              {t("lab_support")}
                            </li>
                            <li>
                              {t("same_day_appointments")}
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
                      <img className="Image" src="/images/first-consultation.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_physiotherapist_listens_as_a_patient")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/shoulder-mobility.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_woman_reaches_up_along_wooden")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/rehab-equipment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_foam_roller_hand_weights_and")} />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("our_approach")}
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
                        {t("why_choose_us")}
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
                        {t("services_at_a_glance")}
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
        <section className="BlockTextList" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-none">
              <p className="TextCenter_text TextCenter_text-surtitle">
                {t("first_visit")}
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("your_first_visit")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("starting_care_is_simple_book_a")}
                </p>
              </div>
              <AppointmentButton className="TextCenter_button" />
            </div>
          </div>
          <ul className="BlockTextList_list">
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                01
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                {t("book_your_visit")}
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                {t("call_or_message_us_on_whatsapp")}
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                02
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                {t("assessment_with_sudeep_dhital")}
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                {t("we_take_time_to_understand_your")}
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                03
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                {t("your_recovery_plan")}
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                {t("you_leave_with_a_clear_plan")}
              </p>
            </li>
          </ul>
        </section>
        <section className="BlockContact" data-layout-theme="light" data-background="--color-white">
          <div className="BlockContact_wrapper">
            <figure className="BlockContact_media">
              <img className="Image" src="/images/appointment-desk.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("an_appointment_book_and_phone_beside")} />
            </figure>
            <div className="BlockContact_content">
              <h2 className="BlockContact_title">
                {t("request_an_appointment")}
              </h2>
              <div className="BlockContact_form">
                <div className="ContactForm">
                  <div className="wpcf7 no-js" id="wpcf7-f1907-p20-o1" dir="ltr" data-wpcf7-id="1907">
                    <div className="screen-reader-response">
                      <p role="status" aria-live="polite" aria-atomic="true"></p>
                      <ul></ul>
                    </div>
                    <form method="post" className="wpcf7-form init" aria-label={t("contact_form")} noValidate data-status="init">
                      <fieldset className="hidden-fields-container">
                        <input type="hidden" name="_wpcf7" defaultValue="1907" />
                        <input type="hidden" name="_wpcf7_version" defaultValue="6.2.6" />
                        <input type="hidden" name="_wpcf7_locale" defaultValue="en_US" />
                        <input type="hidden" name="_wpcf7_unit_tag" defaultValue="wpcf7-f1907-p20-o1" />
                        <input type="hidden" name="_wpcf7_container_post" defaultValue="20" />
                        <input type="hidden" name="_wpcf7_posted_data_hash" defaultValue="" />
                      </fieldset>
                      <fieldset className="ContactForm_fieldset">
                        <div className="ContactForm_group">
                          <p>
                            <label htmlFor="contact-form-given-name">
                              <span className="ContactForm_label">
                                {t("first_name")}
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="given-name">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required" id="contact-form-given-name" autoComplete="given-name" aria-required="true" aria-invalid="false" placeholder={t("first_name")} defaultValue="" type="text" name="given-name" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group">
                          <p>
                            <label htmlFor="contact-form-family-name">
                              <span className="ContactForm_label">
                                {t("last_name")}
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="family-name">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required" id="contact-form-family-name" autoComplete="family-name" aria-required="true" aria-invalid="false" placeholder={t("last_name")} defaultValue="" type="text" name="family-name" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group">
                          <p>
                            <label htmlFor="contact-form-email">
                              <span className="ContactForm_label">
                                {t("email")}
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="email">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email" id="contact-form-email" autoComplete="email" aria-required="true" aria-invalid="false" placeholder={t("email")} defaultValue="" type="email" name="email" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group">
                          <p>
                            <label htmlFor="contact-form-tel">
                              <span className="ContactForm_label">
                                {t("phone_number")}
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="tel">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-tel wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-tel" id="contact-form-tel" autoComplete="tel" aria-required="true" aria-invalid="false" placeholder={t("phone_number")} defaultValue="" type="tel" name="tel" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group ContactForm_group-full">
                          <p>
                            <label htmlFor="contact-form-message">
                              <span className="ContactForm_label">
                                {t("message")}
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="message">
                                <textarea cols={40} rows={10} maxLength={2000} className="wpcf7-form-control wpcf7-textarea wpcf7-validates-as-required" id="contact-form-message" aria-required="true" aria-invalid="false" placeholder={t("message")} name="message"></textarea>
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group ContactForm_group-full">
                          <p>
                            <span className="wpcf7-form-control-wrap" data-name="bookboost_optin">
                              <span className="wpcf7-form-control wpcf7-acceptance optional">
                                <span className="wpcf7-list-item">
                                  <label>
                                    <input type="checkbox" name="bookboost_optin" defaultValue="1" id="contact-form-bookboost" aria-invalid="false" />
                                    <span className="wpcf7-list-item-label">
                                      {t("i_accept_to_receive_email_communications")}
                                    </span>
                                  </label>
                                </span>
                              </span>
                            </span>
                          </p>
                        </div>
                      </fieldset>
                      <div className="ContactForm_submit">
                        <p>
                          <input className="wpcf7-form-control wpcf7-submit has-spinner" type="submit" defaultValue={t("submit")} />
                        </p>
                      </div>
                      <div className="wpcf7-response-output" aria-hidden="true"></div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="BlockFaq" data-layout-theme="dark" data-background="--color-black">
          <div className="BlockFaq_wrapper">
            <h2 className="BlockFaq_title">
              {t("about_the_clinic")}
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1067428316" aria-controls="faq-section-1067428316" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_services_does_complete_healthcare_offer")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1067428316" aria-labelledby="faq-1067428316" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("we_offer_eight_services_that_work")}
                      </p>
                      <ul>
                        <li>
                          <p dir="ltr">
                            {t("physiotherapy_massage_therapy_and_steam_therapy")}
                          </p>
                        </li>
                        <li>
                          <p dir="ltr">
                            {t("cupping_and_dry_needling_and_acupuncture")}
                          </p>
                        </li>
                        <li>
                          <p dir="ltr">
                            {t("home_treatment_opd_consultation_and_lab")}
                          </p>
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
                    <button className="FaqItem_button" id="faq-633323354" aria-controls="faq-section-633323354" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("who_will_treat_me_at_the")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-633323354" aria-labelledby="faq-633323354" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("lead_clinician_sudeep_dhital_guides_your")}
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
                    <button className="FaqItem_button" id="faq-732882009" aria-controls="faq-section-732882009" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("where_is_the_clinic_and_when")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-732882009" aria-labelledby="faq-732882009" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t("we_are_at_kathmandu_16_bypass")}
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
                    <button className="FaqItem_button" id="faq-1788942325" aria-controls="faq-section-1788942325" aria-expanded="false">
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
                  <div className="FaqItem_content" id="faq-section-1788942325" aria-labelledby="faq-1788942325" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <div>
                        <div role="feed" aria-label={t("chat_messages")} aria-describedby="_r_5s8_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={504} aria-posinset={504} aria-label={t("message_504_of_504")}>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  {t("yes_home_treatment_is_arranged_for")}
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
                    <button className="FaqItem_button" id="faq-945595393" aria-controls="faq-section-945595393" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("how_do_i_book_an_appointment")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-945595393" aria-labelledby="faq-945595393" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p dir="ltr">
                        {t.rich("book_directly_through_our_whatsapp_any", { link1: chunks => <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener">{chunks}</a>, link2: chunks => <a href="mailto:completehealthcare20@gmail.com">{chunks}</a> })}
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
                    <button className="FaqItem_button" id="faq-578368043" aria-controls="faq-section-578368043" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("what_conditions_do_you_treat")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-578368043" aria-labelledby="faq-578368043" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <div>
                        <div role="feed" aria-label={t("chat_messages")} aria-describedby="_r_5s8_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={510} aria-posinset={510} aria-label={t("message_510_of_510")}>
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
                    <button className="FaqItem_button" id="faq-1101563402" aria-controls="faq-section-1101563402" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          {t("how_can_i_contact_complete_healthcare")}
                        </span>
                      </span>
                      <span className="FaqItem_icon" aria-hidden="true">
                        <span></span>
                      </span>
                    </button>
                  </h3>
                  <div className="FaqItem_content" id="faq-section-1101563402" aria-labelledby="faq-1101563402" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <div>
                        <div role="feed" aria-label={t("chat_messages")} aria-describedby="_r_2tm_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={338} aria-posinset={338} aria-label={t("message_338_of_338")}>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  {t.rich("call_or_whatsapp_us_at_977", { link1: chunks => <a href="mailto:completehealthcare20@gmail.com">{chunks}</a> })}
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
