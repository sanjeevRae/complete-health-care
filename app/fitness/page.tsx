import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Home Treatment Physiotherapy in Kathmandu | Complete Healthcare",
  description: "Home treatment physiotherapy in Kathmandu from Complete Healthcare and Rehabilitation Center. Care at home for elderly patients, stroke survivors and post-surgery recovery, led by Sudeep Dhital.",
};

export default function Page() {
  return (
    <>
      <div className="PageFitness">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Home Treatment
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-3.webp" sizes="max(100vw, 140vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1429} draggable={false} alt="Home Treatment" />
            </figure>
          </div>
        </section>
        <section className="BlockTextSteps" data-layout-theme="light" data-background="--color-white">
          <div className="BlockTextSteps_wrapper">
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                Complete Healthcare brings physiotherapy and rehabilitation care to your home in Kathmandu, guided by lead clinician Sudeep Dhital.
              </p>
            </article>
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                Designed for elderly patients, stroke survivors and people recovering from surgery who find travelling to a clinic difficult or painful.
              </p>
              <p className="BlockTextSteps_text BlockTextSteps_text-more-description">
                Open daily: 8 AM - 7 PM
                <br />
                Same-day appointments available
              </p>
            </article>
            <div className="BlockTextSteps_item" aria-hidden="true"></div>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Home Treatment
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Three Areas of Home Care
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Our home treatment covers assessment and safety, movement and rehabilitation, and daily living support for you and your family. Every visit is planned around your condition, your home and your recovery goals, with clear follow-up care.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book a home visit
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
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
                              Area 1: Home Assessment & Safety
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
                            We begin by understanding your condition, your mobility and your home environment. A careful assessment helps us plan safe, practical treatment and reduce the risk of slips and falls at home.
                            <span className="Apple-converted-space"></span>
                          </p>
                          <p>
                            <em>
                              What we check
                            </em>
                          </p>
                          <ul>
                            <li>
                              Your pain, stiffness, strength and range of motion
                            </li>
                            <li>
                              Balance, walking and safe movement around the home
                            </li>
                            <li>
                              Slip and fall risks in the bedroom, bathroom and stairs
                            </li>
                            <li>
                              Bed, chair and toilet transfers
                            </li>
                            <li>
                              Daily routines and the support available from family
                            </li>
                            <li>
                              Recovery goals that matter to you
                            </li>
                            <li>
                              A clear home exercise and follow-up plan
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
                              Area 2: Movement & Rehabilitation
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
                            Guided physiotherapy at home to rebuild strength, mobility and confidence after stroke, surgery, injury or a long period of rest.
                          </p>
                          <p>
                            <em>
                              What care includes
                            </em>
                          </p>
                          <ul>
                            <li>
                              Passive and active range-of-motion exercises
                            </li>
                            <li>
                              Strengthening and mobility training
                            </li>
                            <li>
                              Balance and walking practice
                            </li>
                            <li>
                              Pain and stiffness management
                            </li>
                            <li>
                              Breathing and circulation exercises
                            </li>
                            <li>
                              Progress review and plan updates at every visit
                            </li>
                            <li></li>
                          </ul>
                          <p>
                            <em>
                              Our approach
                            </em>
                          </p>
                          <ul>
                            <li>
                              Hands-on, one-to-one physiotherapy care
                            </li>
                            <li>
                              Exercises matched to your ability on the day
                            </li>
                            <li>
                              Focus on safe technique and steady consistency
                            </li>
                            <li>
                              Clear follow-up so recovery keeps moving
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
                              Area 3: Daily Living & Family Support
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
                            Recovery is also about everyday life. We help you relearn daily tasks step by step, and we teach family members how to support you safely between visits.
                            <span className="Apple-converted-space"></span>
                          </p>
                          <p>
                            <em>
                              What we support
                            </em>
                          </p>
                          <ul>
                            <li>
                              Walking, sitting and standing with confidence
                            </li>
                            <li>
                              Dressing, bathing and personal care routines
                            </li>
                            <li>
                              Safe transfers between bed, chair and toilet
                              <span className="Apple-converted-space"></span>
                            </li>
                            <li>
                              Family education on safe assistance
                            </li>
                            <li>
                              Home safety advice for daily living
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
                      <img className="Image" src="/images/Atera_web-4.webp" sizes="(min-width: 768px) max(50vw, 81.8vh), max(100vw, 81.8vh)" loading="lazy" decoding="async" width={1635} height={2000} draggable={false} alt="Area 1: Home Assessment & Safety" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-48.webp" sizes="(min-width: 768px) max(50vw, 84.8vh), max(100vw, 84.8vh)" loading="lazy" decoding="async" width={1695} height={2000} draggable={false} alt="Area 2: Movement & Rehabilitation" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-53.webp" sizes="(min-width: 768px) max(50vw, 80.6vh), max(100vw, 80.6vh)" loading="lazy" decoding="async" width={1612} height={2000} draggable={false} alt="Area 3: Daily Living & Family Support" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Area 1: Home Assessment & Safety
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
                        Area 2: Movement & Rehabilitation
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
                        Area 3: Daily Living & Family Support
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
                Assessment
              </p>
              <h2 className="TextMedia_title">
                Assessment and Personalised Home Care Plan
              </h2>
              <div className="TextMedia_content">
                <p>
                  Good home treatment starts with a clear picture of where you are today. During assessment we look at:
                </p>
                <ul>
                  <li>
                    Mobility and joint function
                  </li>
                  <li>
                    Balance and walking safety
                  </li>
                  <li>
                    Muscle strength
                  </li>
                  <li>
                    Pain and stiffness
                  </li>
                  <li>
                    Daily living ability
                  </li>
                </ul>
                <p>
                  From there, Sudeep Dhital builds a personalised home care plan that may include:
                </p>
                <ul>
                  <li>
                    Guided physiotherapy sessions at home
                  </li>
                  <li>
                    A simple home exercise programme
                  </li>
                  <li>
                    Family training and safety guidance
                  </li>
                  <li>
                    Follow-up visits to review progress
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book an assessment
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-52.webp" sizes="(min-width: 768px) max(50vw, 78.8vh), 136.4vw" loading="lazy" decoding="async" width={1575} height={2000} draggable={false} alt="Assessment and Personalised Home Care Plan" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                Our care
              </p>
              <h2 className="TextMedia_title">
                Sudeep Dhital’s care philosophy
              </h2>
              <div className="TextMedia_content">
                <p>
                  Our care philosophy centres on hands-on assessment, honest guidance and steady follow-up, so patients and families always know the next step.
                </p>
                <ul>
                  <li>
                    One-to-one physiotherapy at home
                  </li>
                  <li>
                    Care for elderly, stroke and post-surgery patients
                  </li>
                  <li>
                    Clear home exercise plans and guidance
                  </li>
                  <li>
                    Family education on safe transfers
                    <span className="Apple-converted-space"></span>
                  </li>
                  <li>
                    Regular reassessment as you recover
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book a home visit
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-51.webp" sizes="(min-width: 768px) max(50vw, 75vh), 129.8vw" loading="lazy" decoding="async" width={1500} height={2000} draggable={false} alt="Sudeep Dhital’s care philosophy" />
            </figure>
          </article>
        </section>
        <section className="BlockTextList" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-none">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Why choose us?
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                The Complete Healthcare difference
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Complete Healthcare and Rehabilitation Center Pvt. Ltd. brings physiotherapy, rehabilitation, OPD consultation and lab support together in Kathmandu-16, Bypass, and brings the same care to your home when travelling is hard.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book a home visit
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
                Personalised
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                No two recoveries are the same. Your home care plan is built around your condition, your home and your goals, and it changes as you get stronger.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                02
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Hands-on care
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                Treatment is led by Sudeep Dhital with practical, hands-on physiotherapy and clear guidance at every visit, in the clinic or at home.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                03
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Family involved
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                Family members learn safe transfers, home exercises and daily support, so recovery continues confidently between visits.
              </p>
            </li>
          </ul>
        </section>
        <section className="BlockEvents" data-layout-theme="light" data-background="--color-white">
          <div className="TextCenter TextCenter-light">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-none">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Home visits
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Types of Home Care Visits
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  From the first assessment to family training, our home visits in Kathmandu support elderly patients, stroke survivors and people recovering from surgery. Same-day appointments are available, open daily 8 AM to 7 PM.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book a home visit
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
          </div>
          <div className="Events">
            <ul className="Events_list">
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/Atera_web-50.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1568} height={2000} draggable={false} alt="First Home Assessment" />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      First Home Assessment
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        A first visit to understand your condition, check mobility and home safety, and agree a personalised recovery plan with clear next steps for you and your family.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            Book this visit
                          </span>
                        </div>
                        <div className="ButtonPrimary_border" aria-hidden="true"></div>
                      </div>
                    </a>
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/Atera_web-58.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1602} height={2000} draggable={false} alt="Stroke Recovery at Home" />
                  </figure>
                  <div className="EventItem_content EventItem_content-odd">
                    <h3 className="EventItem_text EventItem_text-title">
                      Stroke Recovery at Home
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        Consistent rehabilitation at home after a stroke, with range-of-motion exercises, balance and walking practice, and support to relearn daily movements in a familiar place.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            Book this visit
                          </span>
                        </div>
                        <div className="ButtonPrimary_border" aria-hidden="true"></div>
                      </div>
                    </a>
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/Atera_web-57.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1689} height={2000} draggable={false} alt="Post-Surgery Recovery" />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      Post-Surgery Recovery
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        Guided rehabilitation at home after orthopaedic surgery, helping manage swelling and stiffness while safely restoring movement, strength and confidence step by step.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            Book this visit
                          </span>
                        </div>
                        <div className="ButtonPrimary_border" aria-hidden="true"></div>
                      </div>
                    </a>
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/Atera_web-55.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1585} height={2000} draggable={false} alt="Elderly Mobility & Balance" />
                  </figure>
                  <div className="EventItem_content EventItem_content-odd">
                    <h3 className="EventItem_text EventItem_text-title">
                      Elderly Mobility & Balance
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        Gentle strengthening, balance training and fall-risk assessment for elderly patients, supporting safer walking and more confident daily living at home.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            Book this visit
                          </span>
                        </div>
                        <div className="ButtonPrimary_border" aria-hidden="true"></div>
                      </div>
                    </a>
                  </div>
                </article>
              </li>
              <li className="Events_item">
                <article className="EventItem">
                  <figure className="EventItem_media">
                    <img className="Image" src="/images/Atera_web-5.webp" sizes="(min-width: 768px) 58.4vw, 143.6vw" loading="lazy" decoding="async" width={2000} height={1429} draggable={false} alt="Family Training Visit" />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      Family Training Visit
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        Practical training for family members on safe transfers, assisted exercises and daily care, so you can support your loved one safely between physiotherapy visits.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            Book this visit
                          </span>
                        </div>
                        <div className="ButtonPrimary_border" aria-hidden="true"></div>
                      </div>
                    </a>
                  </div>
                </article>
              </li>
            </ul>
          </div>
        </section>
        <section className="BlockTextTrail" data-layout-theme="dark" data-background="--color-brown">
          <div className="BlockTextTrail_wrapper">
            <h2 className="BlockTextTrail_text BlockTextTrail_text-title">
              Care at home, without the journey
            </h2>
            <div className="BlockTextTrail_text BlockTextTrail_text-description">
              <p>
                If travelling to the clinic is difficult, Complete Healthcare can come to you. Book a home visit and start recovery where you feel most comfortable.
              </p>
            </div>
            <div className="BlockTextTrail_text BlockTextTrail_text-more-description">
              <p>
                home treatment available
                <br />
                same-day appointments
                <br />
                clear follow-up care
              </p>
            </div>
            <a className="ButtonPrimary BlockTextTrail_button" href="/memberships/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Book a home visit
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
              Home Treatment FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1782633938" aria-controls="faq-section-1782633938" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          Who is home treatment for?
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
                        Home treatment is designed for:
                      </p>
                      <ul>
                        <li dir="ltr">
                          Elderly patients who need mobility and balance support,
                        </li>
                        <li dir="ltr">
                          Stroke survivors rebuilding movement and daily skills, and
                        </li>
                        <li dir="ltr">
                          People recovering from surgery or injury at home.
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
                          How do I book a home visit?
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
                        Call or message us on WhatsApp at +977-9849762189, or book
                        <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">
                          on WhatsApp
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
                    <button className="FaqItem_button" id="faq-2051192159" aria-controls="faq-section-2051192159" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          Do I need a referral for home treatment?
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
                        <div role="feed" aria-label="Chat messages" aria-describedby="_r_4a9_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={498} aria-posinset={498} aria-label="Message 498 of 498">
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  No referral is needed. You can contact Complete Healthcare directly to discuss your condition and arrange a home visit in Kathmandu.
                                                </p>
                                                <p dir="ltr">
                                                  If you have hospital discharge notes or reports, keeping them ready helps us plan your care.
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
                          What happens during the first home visit?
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
                        We assess your pain, mobility, strength and home safety, discuss your recovery goals, and agree a personalised treatment and home exercise plan with clear follow-up.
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
                          Can family members be involved in the care?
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
                        Yes. We encourage family involvement and teach safe transfers, assisted exercises and daily support, so recovery continues confidently between visits.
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
                          What are the three areas of home care?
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
                        <div role="feed" aria-label="Chat messages" aria-describedby="_r_2tm_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={330} aria-posinset={330} aria-label="Message 330 of 330">
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  Home Assessment & Safety checks your condition and fall risks at home.
                                                </p>
                                                <p dir="ltr">
                                                  Movement & Rehabilitation rebuilds strength, mobility and walking.
                                                </p>
                                                <p dir="ltr">
                                                  Daily Living & Family Support helps with everyday tasks and family training.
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
