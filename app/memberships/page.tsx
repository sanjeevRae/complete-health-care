import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Us | Complete Healthcare and Rehabilitation Center, Kathmandu",
  description: "Complete Healthcare and Rehabilitation Center Pvt. Ltd. is a physiotherapy and rehabilitation clinic in Kathmandu-16, Bypass, led by Sudeep Dhital with hands-on assessment and clear follow-up care.",
};

export default function Page() {
  return (
    <>
      <div className="PageMemberships">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                About Complete Healthcare
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-13.webp" sizes="max(100vw, 149.4vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1339} draggable={false} alt="Complete Healthcare and Rehabilitation Center in Kathmandu" />
            </figure>
          </div>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                About Us
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Guiding recovery through focused, hands-on care
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Complete Healthcare and Rehabilitation Center Pvt. Ltd. is a physiotherapy and rehabilitation clinic in Kathmandu-16, Bypass. Lead clinician Sudeep Dhital supports patients with practical physiotherapy, rehabilitation guidance, OPD consultation, home treatment planning and follow-up care.
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-52.webp" sizes="(min-width: 768px) 50vw, 136.4vw" loading="lazy" decoding="async" width={1575} height={2000} draggable={false} alt="Complete Healthcare physiotherapy clinic in Kathmandu" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-55.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1585} height={2000} draggable={false} alt="Complete Healthcare physiotherapy clinic in Kathmandu" />
                </figure>
                <h3 className="DualCards_title">
                  Clinic-based care
                </h3>
                <div className="DualCards_description">
                  <p>
                    Visit our Kathmandu clinic for hands-on physiotherapy, massage and steam therapy, acupuncture, cupping and dry needling, OPD consultation and lab support, open daily from 8 AM to 7 PM.
                  </p>
                </div>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-20.webp" sizes="(min-width: 768px) 50vw, 147.3vw" loading="lazy" decoding="async" width={1702} height={2000} draggable={false} alt="Complete Healthcare physiotherapy clinic in Kathmandu" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-32.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1578} height={2000} draggable={false} alt="Complete Healthcare physiotherapy clinic in Kathmandu" />
                </figure>
                <h3 className="DualCards_title">
                  Home treatment
                </h3>
                <div className="DualCards_description">
                  <p>
                    Therapy care arranged at home for elderly patients, stroke survivors and people recovering from surgery who find travel difficult, with guidance for family members too.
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
                  Care shaped around your journey
                </h2>
                <div className="AccordionList_description">
                  <p>
                    We bring physiotherapy, wellness therapy, OPD consultation, home treatment and lab support together, so patients can move from pain to practical care without confusion. Every plan is guided with hands-on assessment and clear follow-up.
                  </p>
                </div>
                <a className="ButtonPrimary AccordionList_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Book appointment
                      </span>
                    </div>
                    <div className="ButtonPrimary_border" aria-hidden="true"></div>
                  </div>
                </a>
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1881910187" aria-controls="accordion-section-1881910187" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              Our Approach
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
                            Every plan starts with a hands-on assessment by Sudeep Dhital. We listen first, check movement and pain, then build practical treatment that fits everyday life for Nepali patients and families.
                          </p>
                          <ul dir="ltr">
                            <li>
                              Hands-on assessment first
                            </li>
                            <li>
                              Clear treatment plan and next steps
                            </li>
                            <li>
                              Home exercise guidance
                            </li>
                            <li>
                              Regular follow-up care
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
                              Why Choose Us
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
                            Clinic and home care under one roof, with same-day appointments and honest guidance at every step of your recovery.
                          </p>
                          <ul dir="ltr">
                            <li>
                              Hands-on physiotherapy
                            </li>
                            <li>
                              Home treatment available
                            </li>
                            <li>
                              OPD consultation and lab support
                            </li>
                            <li>
                              Acupuncture and cupping
                            </li>
                            <li>
                              Massage and steam therapy
                            </li>
                            <li>
                              Open daily, 8 AM to 7 PM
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
                              Services at a Glance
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
                            Eight services working together, chosen and combined around your condition, your goals and your recovery.
                          </p>
                          <ul dir="ltr">
                            <li>
                              Physiotherapy and rehabilitation
                            </li>
                            <li>
                              Home treatment available
                            </li>
                            <li>
                              OPD consultation and lab support
                            </li>
                            <li>
                              Cupping, dry needling and acupuncture
                            </li>
                            <li>
                              Home treatment visits
                            </li>
                            <li>
                              OPD consultation
                            </li>
                            <li>
                              Lab support
                            </li>
                            <li>
                              Same-day appointments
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
                      <img className="Image" src="/images/Atera_web-53.webp" sizes="(min-width: 768px) max(50vw, 80.6vh), max(100vw, 80.6vh)" loading="lazy" decoding="async" width={1612} height={2000} draggable={false} alt="Our Approach" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-22.webp" sizes="(min-width: 768px) max(50vw, 84.4vh), max(100vw, 84.4vh)" loading="lazy" decoding="async" width={1688} height={2000} draggable={false} alt="Why Choose Us" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) max(50vw, 89vh), max(100vw, 89vh)" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Services at a Glance" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Our Approach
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
                        Why Choose Us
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
                        Services at a Glance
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
                First Visit
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Your first visit
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Starting care is simple. Book a visit, meet Sudeep Dhital for a hands-on assessment, and leave with a clear recovery plan and practical next steps.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book appointment
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
          </div>
          <ul className="BlockTextList_list">
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                01
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Book your visit
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                Call or message us on WhatsApp at +977-9849762189, or send the appointment request form below. Same-day appointments are available, and the clinic confirms your visit time.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                02
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Assessment with Sudeep Dhital
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                We take time to understand your pain, movement and daily routine. A hands-on assessment checks strength, mobility and the root cause, so treatment is right for you.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                03
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Your recovery plan
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                You leave with a clear plan: treatment at the clinic or at home, home exercises, and follow-up visits to track progress and adjust care as you recover.
              </p>
            </li>
          </ul>
        </section>
        <section className="BlockContact" data-layout-theme="light" data-background="--color-white">
          <div className="BlockContact_wrapper">
            <figure className="BlockContact_media">
              <img className="Image" src="/images/Atera_web-29.webp" sizes="(min-width: 768px) max(50vw, 80vh), 138.5vw" loading="lazy" decoding="async" width={1600} height={2000} draggable={false} alt="Complete Healthcare physiotherapy clinic in Kathmandu" />
            </figure>
            <div className="BlockContact_content">
              <h2 className="BlockContact_title">
                Request an appointment
              </h2>
              <div className="BlockContact_form">
                <div className="ContactForm">
                  <div className="wpcf7 no-js" id="wpcf7-f1907-p20-o1" lang="en-US" dir="ltr" data-wpcf7-id="1907">
                    <div className="screen-reader-response">
                      <p role="status" aria-live="polite" aria-atomic="true"></p>
                      <ul></ul>
                    </div>
                    <form method="post" className="wpcf7-form init" aria-label="Contact form" noValidate data-status="init">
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
                                First Name
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="given-name">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required" id="contact-form-given-name" autoComplete="given-name" aria-required="true" aria-invalid="false" placeholder="First Name" defaultValue="" type="text" name="given-name" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group">
                          <p>
                            <label htmlFor="contact-form-family-name">
                              <span className="ContactForm_label">
                                Last Name
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="family-name">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required" id="contact-form-family-name" autoComplete="family-name" aria-required="true" aria-invalid="false" placeholder="Last Name" defaultValue="" type="text" name="family-name" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group">
                          <p>
                            <label htmlFor="contact-form-email">
                              <span className="ContactForm_label">
                                Email
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="email">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email" id="contact-form-email" autoComplete="email" aria-required="true" aria-invalid="false" placeholder="Email" defaultValue="" type="email" name="email" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group">
                          <p>
                            <label htmlFor="contact-form-tel">
                              <span className="ContactForm_label">
                                Phone Number
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="tel">
                                <input size={40} maxLength={400} className="wpcf7-form-control wpcf7-tel wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-tel" id="contact-form-tel" autoComplete="tel" aria-required="true" aria-invalid="false" placeholder="Phone Number" defaultValue="" type="tel" name="tel" />
                              </span>
                            </label>
                          </p>
                        </div>
                        <div className="ContactForm_group ContactForm_group-full">
                          <p>
                            <label htmlFor="contact-form-message">
                              <span className="ContactForm_label">
                                Message
                              </span>
                              <br />
                              <span className="wpcf7-form-control-wrap" data-name="message">
                                <textarea cols={40} rows={10} maxLength={2000} className="wpcf7-form-control wpcf7-textarea wpcf7-validates-as-required" id="contact-form-message" aria-required="true" aria-invalid="false" placeholder="Message" name="message"></textarea>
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
                                      I accept to receive email communications, news and clinic updates from Complete Healthcare.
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
                          <input className="wpcf7-form-control wpcf7-submit has-spinner" type="submit" defaultValue="Submit" />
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
              About the clinic
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1067428316" aria-controls="faq-section-1067428316" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          What services does Complete Healthcare offer?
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
                        We offer eight services that work together around your recovery:
                      </p>
                      <ul>
                        <li>
                          <p dir="ltr">
                            Physiotherapy, massage therapy and steam therapy for pain relief, movement recovery, strengthening and mobility support.
                          </p>
                        </li>
                        <li>
                          <p dir="ltr">
                            Cupping and dry needling, and acupuncture, for muscle tension, trigger points and therapeutic pain relief.
                          </p>
                        </li>
                        <li>
                          <p dir="ltr">
                            Home treatment, OPD consultation and lab support, so care continues beyond the clinic when you need it.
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
                          Who will treat me at the clinic?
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
                        Lead clinician Sudeep Dhital guides your care with hands-on assessment, practical physiotherapy and rehabilitation guidance, and clear follow-up at every step.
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
                          Where is the clinic and when is it open?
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
                        We are at Kathmandu-16, Bypass, Kathmandu, Nepal, open daily from 8 AM to 7 PM. Same-day appointments are available; call or WhatsApp +977-9849762189.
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
                          Do you offer treatment at home?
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
                        <div role="feed" aria-label="Chat messages" aria-describedby="_r_5s8_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={504} aria-posinset={504} aria-label="Message 504 of 504">
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  Yes. Home treatment is arranged for elderly patients, stroke survivors and people recovering from surgery, including home safety advice and guidance for family members.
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
                          How do I book an appointment?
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
                        Book directly through our
                        <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener">
                          WhatsApp
                        </a>
                        . Any questions, reach us at
                        <a href="mailto:completehealthcare20@gmail.com">
                          completehealthcare20@gmail.com
                        </a>
                        .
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
                          What conditions do you treat?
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
                        <div role="feed" aria-label="Chat messages" aria-describedby="_r_5s8_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={510} aria-posinset={510} aria-label="Message 510 of 510">
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  We help with back pain and sciatica, neck pain, headaches and migraines, knee pain, feet and ankle pain, sports injuries, mobility problems and post-surgical recovery.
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
                          How can I contact Complete Healthcare?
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
                        <div role="feed" aria-label="Chat messages" aria-describedby="_r_2tm_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={338} aria-posinset={338} aria-label="Message 338 of 338">
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  Call or WhatsApp us at +977-9849762189, or email the team at
                                                  <a href="mailto:completehealthcare20@gmail.com">
                                                    completehealthcare20@gmail.com
                                                  </a>
                                                  and we will help you plan your visit.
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
                    <a className="FaqItem_button" href="/faq/">
                      <span className="FaqItem_label">
                        <span>
                          View all FAQs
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
