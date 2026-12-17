import { getTranslations } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: LocalizedRoute): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('meta_title'), description: t('meta_description') };
}

export default async function Page({ params }: LocalizedRoute) {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: 'contact' });
  return (
    <>
      <div className="PageCafe">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                {t("visit_complete_healthcare_in_kathmandu")}
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/reception.webp" loading="eager" decoding="async" fetchPriority="high" width={1173} height={665} draggable={false} alt={t("a_member_of_the_clinic_team")} />
            </figure>
          </div>
        </section>
        <section className="BlockTextCenter" data-layout-theme="light" data-background="--color-white">
          <div className="TextCenter TextCenter-light">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-large">
              <h2 className="TextCenter_text TextCenter_text-title">
                {t("contact_complete_healthcare")}
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  {t("complete_healthcare_and_rehabilitation_center_pvt")}
                </p>
              </div>
              <div className="TextCenter_text TextCenter_text-more-description">
                <p>
                  {t.rich("open_daily_8_am_7_pmsame", { br: () => <br /> })}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="light" data-background="--color-white">
          <div className="Accordions" data-animation-in="previous" data-animation-out="next" style={{"--accordions-length":"4"} as React.CSSProperties}>
            <div className="Accordions_wrapper">
              <div className="AccordionList">
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1618830283" aria-controls="accordion-section-1618830283" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("visit_us")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1618830283" aria-labelledby="accordion-1618830283" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("you_are_welcome_at_our_clinic")}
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
                        <button className="AccordionItem_button" id="accordion-1949645373" aria-controls="accordion-section-1949645373" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("opening_hours")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1949645373" aria-labelledby="accordion-1949645373" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("we_are_open_every_day_of")}
                          </p>
                          <ul>
                            <li>
                              {t("open_daily_8_am_7_pm")}
                            </li>
                            <li>
                              {t("same_day_appointments_available")}
                            </li>
                            <li>
                              {t("clinic_care_and_home_treatment")}
                            </li>
                            <li>
                              {t("opd_consultation_and_lab_support")}
                            </li>
                            <li>
                              {t("call_977_9849762189_to_book")}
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
                        <button className="AccordionItem_button" id="accordion-1480552488" aria-controls="accordion-section-1480552488" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("location_directions")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1480552488" aria-labelledby="accordion-1480552488" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t.rich("find_the_clinic", { em1: chunks => <em>{chunks}</em> })}
                          </p>
                          <ul>
                            <li>
                              {t("complete_healthcare_and_rehabilitation_center_pvt_2")}
                            </li>
                            <li>
                              {t("kathmandu_16_bypass_kathmandu_nepal")}
                            </li>
                            <li>
                              {t("open_daily_8_am_7_pm_2")}
                            </li>
                          </ul>
                          <p>
                            {t.rich("get_directions", { em1: chunks => <em>{chunks}</em> })}
                          </p>
                          <ul>
                            <li>
                              {t("see_the_clinic_on_google_maps")}
                            </li>
                            <li>
                              {t("call_us_on_977_9849762189_if")}
                            </li>
                            <li>
                              {t("home_treatment_is_also_available_if")}
                              <span className="Apple-converted-space"></span>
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
                        <button className="AccordionItem_button" id="accordion-789147070" aria-controls="accordion-section-789147070" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              {t("call_whatsapp_book_an_appointment")}
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-789147070" aria-labelledby="accordion-789147070" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            {t("the_fastest_way_to_reach_us")}
                          </p>
                          <ul>
                            <li>
                              {t("call_977_9849762189")}
                            </li>
                            <li>
                              {t("whatsapp_977_9849762189")}
                              <span className="Apple-converted-space"></span>
                            </li>
                            <li>
                              {t("email_completehealthcare20_gmail_com")}
                            </li>
                            <li>
                              {t("open_daily_8_am_7_pm")}
                            </li>
                            <li>
                              {t("same_day_appointments_available")}
                            </li>
                            <li>
{t("book_on_whatsapp_977_9849762189")}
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
                      <img className="Image" src="/images/treatment-room.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("treatment_table_exercise_balls_and_resistance")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/clinic-hours.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_clock_beside_the_entrance_to")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/kathmandu.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_tree_lined_street_in_kathmandu")} />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/phone-booking.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt={t("a_receptionist_takes_a_call_at")} />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        {t("visit_us")}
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
                        {t("opening_hours")}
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
                        {t("location_directions")}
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
                        {t("call_whatsapp_book_an_appointment")}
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
      </div>
    </>
  );
}
