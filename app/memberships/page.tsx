import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Spa & Wellness Membership in Glasgow City Centre | atera",
  description: "Become an atera member and enjoy exclusive access to our bathhouse, fitness facilities and wellness experiences, plus year-round member benefits. Join now.",
};

export default function Page() {
  return (
    <>
      <div className="PageMemberships">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Join Atera’s private memberships
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-13.webp" sizes="max(100vw, 149.4vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1339} draggable={false} alt="Join Atera\u2019s private memberships" />
            </figure>
          </div>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Memberships
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Become a member
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Elevate your wellbeing with an Atera wellness membership. Discover personalised fitness programmes, rejuvenating spa treatments and exclusive access to events. Join Glasgow’s most discerning wellness community today.
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-52.webp" sizes="(min-width: 768px) 50vw, 136.4vw" loading="lazy" decoding="async" width={1575} height={2000} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-55.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1585} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Fitness access
                </h3>
                <div className="DualCards_description">
                  <p>
                    Make movement part of your everyday rhythm. Your membership gives you full access to Atera's three-zone fitness studio, from high-intensity training to reformer Pilates and mindful movement.
                  </p>
                </div>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-20.webp" sizes="(min-width: 768px) 50vw, 147.3vw" loading="lazy" decoding="async" width={1702} height={2000} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-32.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1578} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Bathhouse & Spa access
                </h3>
                <div className="DualCards_description">
                  <p>
                    Bring the bathhouse into your weekly routine. Warm water, heat and cold immersion, rooted in the unhurried traditions of Mediterranean bathing.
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
                  Memberships options
                </h2>
                <div className="AccordionList_description">
                  <p>
                    It’s powerful to be part of something. Make wellness your ritual and become an Atera member today. Choose from three different memberships for a range of discounts, invitations to exclusive events and treatments.
                  </p>
                </div>
                <a className="ButtonPrimary AccordionList_button" href="https://aterabathhouseandspa.try.be/memberships" target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Join now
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
                              Element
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
                            Element membership gives you seven-day-a-week access to the fitness studio, hydropool, sauna and steam room, with no time restrictions. Train when you want, unwind when you need to.
                          </p>
                          <ul dir="ltr">
                            <li>
                              Full fitness access
                            </li>
                            <li>
                              Access to hydropool, sauna and steam room
                            </li>
                            <li>
                              20% off spa treatments
                            </li>
                            <li>
                              50% off fitness classes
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
                              Celeste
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
                            Celeste membership adds contrast therapy and six Hammam or Sauna & Plunge experiences per month to your weekly rhythm, alongside full fitness and bathhouse access.
                          </p>
                          <ul dir="ltr">
                            <li>
                              Full fitness access
                            </li>
                            <li>
                              Access to hydropool, sauna, steam room and contrast therapy
                            </li>
                            <li>
                              Six Hammam or Sauna & Plunge experiences per month
                            </li>
                            <li>
                              20% off spa treatments
                            </li>
                            <li>
                              50% off fitness classes
                            </li>
                            <li>
                              One guest pass per month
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
                              Founders Circle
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
                            For those who make exceptional wellbeing part of everyday life. Founders Circle offers unlimited access to everything Atera has to offer, with monthly treatments, early access to events and the space to go further.
                          </p>
                          <ul dir="ltr">
                            <li>
                              Full fitness access
                            </li>
                            <li>
                              Access to hydropool, sauna, steam room and contrast therapy
                            </li>
                            <li>
                              Six Hammam or Sauna & Plunge experiences per month
                            </li>
                            <li>
                              One complimentary 50-minute treatment per month
                            </li>
                            <li>
                              20% off additional spa treatments
                            </li>
                            <li>
                              50% off fitness classes
                            </li>
                            <li>
                              Two guest passes per month
                            </li>
                            <li>
                              Early access to events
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
                      <img className="Image" src="/images/Atera_web-53.webp" sizes="(min-width: 768px) max(50vw, 80.6vh), max(100vw, 80.6vh)" loading="lazy" decoding="async" width={1612} height={2000} draggable={false} alt="Element" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-22.webp" sizes="(min-width: 768px) max(50vw, 84.4vh), max(100vw, 84.4vh)" loading="lazy" decoding="async" width={1688} height={2000} draggable={false} alt="Celeste" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) max(50vw, 89vh), max(100vw, 89vh)" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Founders Circle" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Element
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
                        Celeste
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
                        Founders Circle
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
                Application
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                How to become a member?
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Designed for those who value exceptional wellness experiences, an Atera membership is an opportunity to join an exclusive community dedicated to living well every day.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://aterabathhouseandspa.try.be/memberships" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Apply today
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
                Apply online
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                Choose your membership tier and complete your application through our booking platform. Membership is capped, so we recommend applying early to secure your place.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                02
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Meet the team
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                Before you begin, we take the time to understand you. Your lifestyle, your wellness goals, what you're looking to change and how Atera can best support you on that journey.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                03
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Start your journey
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                Begin with a comprehensive diagnostic assessment and a 60-minute consultation with your coach, where we'll build a personalised programme around how you want to feel.
              </p>
            </li>
          </ul>
        </section>
        <section className="BlockContact" data-layout-theme="light" data-background="--color-white">
          <div className="BlockContact_wrapper">
            <figure className="BlockContact_media">
              <img className="Image" src="/images/Atera_web-29.webp" sizes="(min-width: 768px) max(50vw, 80vh), 138.5vw" loading="lazy" decoding="async" width={1600} height={2000} draggable={false} alt="Atera Spa" />
            </figure>
            <div className="BlockContact_content">
              <h2 className="BlockContact_title">
                Questions about membership?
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
                                      I accept to receive email communications, news and special offers from Atera.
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
              Membership FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1067428316" aria-controls="faq-section-1067428316" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          What membership options are available at Atera?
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
                        Atera offers three membership tiers:
                      </p>
                      <ul>
                        <li>
                          <p dir="ltr">
                            Element gives you seven-day-a-week access to fitness, the hydropool, sauna and steam room, with 20% off spa treatments and 50% off fitness classes.
                          </p>
                        </li>
                        <li>
                          <p dir="ltr">
                            Celeste includes everything in Element, plus contrast therapy, six Hammam or Sauna & Plunge experiences per month and one guest pass per month.
                          </p>
                        </li>
                        <li>
                          <p dir="ltr">
                            Founders Circle includes everything in Celeste, plus one complimentary 50-minute treatment per month, two guest passes per month and early access to events.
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
                          What is the difference between Element and Celeste membership?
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
                        Both tiers include access to fitness, the hydropool, sauna and steam room, and 20% off spa treatments. Celeste adds contrast therapy and six Hammam or Sauna & Plunge experiences per month, as well as one guest pass per month.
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
                          Is Atera membership capped?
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
                        Yes. Membership numbers are deliberately capped to ensure the space remains calm, considered and never overcrowded.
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
                          Can I bring guests as an Atera member?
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
                                                  Yes. Celeste members receive one guest pass per month and Founders Circle members receive two. Element membership does not include guest passes.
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
                          How do I apply for an Atera membership?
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
                        Memberships can be applied for directly through our
                        <a href="https://aterabathhouseandspa.try.be/" target="_blank" rel="noopener">
                          booking platform
                        </a>
                        . Any questions, reach us at
                        <a href="mailto:contact@atera.spa">
                          contact@atera.spa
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
                          Can I use Atera treatments and Atera Café as a member?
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
                                                  Yes. All members receive 20% off spa treatments. Atera Café is open to all members and day visitors. Additional treatments and experiences can be booked separately.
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
                          Can I upgrade my membership?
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
                                                  Yes. You can move between membership tiers at any time. Contact the team at
                                                  <a href="mailto:contact@atera.spa">
                                                    contact@atera.spa
                                                  </a>
                                                  to discuss your options.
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
