import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Treatments | Complete Healthcare Kathmandu",
  description: "Physiotherapy, massage and steam therapy, cupping, dry needling, acupuncture, OPD consultation, lab support and home treatment at Complete Healthcare, Kathmandu-16, Bypass. Open daily 8 AM to 7 PM.",
};

export default function Page() {
  return (
    <>
      <div className="PageTreatments">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Treatments
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-19.webp" sizes="max(100vw, 146.5vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1365} draggable={false} alt="Physiotherapy treatment at Complete Healthcare" />
            </figure>
          </div>
        </section>
        <section className="BlockDownload" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Complete Healthcare
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Explore our treatments
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  With hands-on assessment and practical follow-up, you are in capable hands. Your treatment begins with a consultation with Sudeep Dhital at our clinic in Kathmandu-16, Bypass, or through home treatment if travel is difficult.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) 30.9vw, 91.3vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Physiotherapy for back, neck and shoulder pain" />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              Patient favourite
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Physiotherapy for back, neck and shoulder pain
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                A personalised rehabilitation session combining hands-on manual therapy, guided exercise and mobility work to ease pain, rebuild strength and restore confident movement in daily life.
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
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
                              Physiotherapy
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
                            <b>
                              Movement recovery and strengthening:
                            </b>
                          </p>
                          <ul>
                            <li>
                              Hands-on clinical assessment, manual therapy, guided exercise programmes and neuromuscular training to decrease pain, increase joint mobility and restore full range of motion.
                            </li>
                          </ul>
                          <p>
                            <b>
                              Guided stretching and mobility:
                            </b>
                          </p>
                          <ul>
                            <li>
                              Assisted stretching, joint mobilisation and posture correction for stiffness from desk work, long commutes and old injuries, leaving you moving more freely.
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
                              Massage & Steam Therapy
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
                            <strong>
                              Massage Therapy
                            </strong>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Deep tissue massage: Firm, focused work to release deep-seated muscle knots and tension in the back, neck and shoulders.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Relaxation massage: Gentle hands-on therapy to ease stiffness, strain and stress after long working days.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Sports massage: Targeted muscle relief for training soreness, tight legs and recovery between sessions.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Posture relief: Focused work for neck, shoulder and upper back tension from desk work and phone use.
                              </p>
                            </li>
                          </ul>
                          <p>
                            <strong>
                              Steam Therapy
                            </strong>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Steam for stiffness: Warmth-based therapy to ease muscle tension, improve comfort and prepare tight areas for treatment.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Steam with massage: A combined session where warmth relaxes the muscles before hands-on massage work.
                              </p>
                            </li>
                          </ul>
                          <p dir="ltr">
                            <b>
                              Who it helps
                            </b>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Neck and shoulder tension from desk work and long hours sitting.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Lower back stiffness from commuting, lifting and weak core muscles.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Stress, poor sleep and general muscle tightness.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Muscle soreness and tightness after sports and training.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Desk workers with postural strain, headaches and upper back pain.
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
                              Cupping, Dry Needling & Acupuncture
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
                            <strong>
                              Cupping & Dry Needling
                            </strong>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Dry needling: Fine sterile needles into trigger points to release tight muscle knots and relieve stubborn tension.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Cupping therapy: Suction cups increase blood flow, stretch tight fascia and support myofascial release and healing.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Combined treatment: Dry needling and cupping planned together for chronic neck, shoulder and back tension.
                              </p>
                            </li>
                          </ul>
                          <p>
                            <b>
                              Acupuncture
                            </b>
                          </p>
                          <ul>
                            <li dir="ltr">
                              Acupuncture for pain relief: Needle-based care to support relief from back, neck and joint pain.
                            </li>
                            <li dir="ltr">
                              Acupuncture for headaches: Treatment support for tension headaches, migraines and cervical strain.
                            </li>
                            <li dir="ltr">
                              Acupuncture for balance: Gentle therapeutic care to support relaxation, sleep and general wellbeing.
                            </li>
                            <li dir="ltr">
                              Clear guidance: Every session is explained first, so you know what to expect before treatment begins.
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
                              OPD Consultation & Lab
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
                            <strong>
                              OPD Consultation
                            </strong>
                          </p>
                          <ul>
                            <li dir="ltr">
                              Clinical consultation for symptoms, movement assessment, treatment planning and follow-up guidance with Sudeep Dhital.
                            </li>
                            <li dir="ltr">
                              Follow-up planning: Progress checks, updated exercise plans and clear next steps at every visit.
                            </li>
                          </ul>
                          <p dir="ltr">
                            <strong>
                              Lab Support
                            </strong>
                          </p>
                          <ul>
                            <li dir="ltr">
                              Diagnostic support to help patients move from consultation to care with confidence.
                            </li>
                            <li dir="ltr">
                              From consultation to care: Results are explained in simple language and linked directly to your treatment plan.
                            </li>
                          </ul>
                          <p dir="ltr">
                            <strong>
                              Home Treatment
                            </strong>
                          </p>
                          <ul>
                            <li dir="ltr">
                              Care at home for elderly patients, stroke survivors and people recovering from major surgery who find travel difficult or painful.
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
                      <img className="Image" src="/images/Atera_web-63.webp" sizes="(min-width: 768px) max(50vw, 83.4vh), max(100vw, 83.4vh)" loading="lazy" decoding="async" width={1667} height={2000} draggable={false} alt="Physiotherapy at Complete Healthcare" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-36.webp" sizes="(min-width: 768px) max(50vw, 76.5vh), max(100vw, 76.5vh)" loading="lazy" decoding="async" width={1530} height={2000} draggable={false} alt="Massage and steam therapy at Complete Healthcare" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-47.webp" sizes="(min-width: 768px) max(50vw, 82.8vh), max(100vw, 82.8vh)" loading="lazy" decoding="async" width={1656} height={2000} draggable={false} alt="Cupping, dry needling and acupuncture at Complete Healthcare" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-41.webp" sizes="(min-width: 768px) max(50vw, 77.7vh), max(100vw, 77.7vh)" loading="lazy" decoding="async" width={1553} height={2000} draggable={false} alt="OPD consultation and lab support at Complete Healthcare" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Physiotherapy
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
                        Massage & Steam Therapy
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
                        Cupping, Dry Needling & Acupuncture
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
                        OPD Consultation & Lab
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
                Care at clinic or home
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Treatment plans shaped around your recovery
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Every plan starts with assessment. Visit our clinic in Kathmandu-16, Bypass, open daily 8 AM to 7 PM with same-day appointments, or arrange home treatment. Move gradually from pain relief to strength and confident daily movement, following guidance from Sudeep Dhital.
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-18.webp" sizes="(min-width: 768px) 50vw, 145.4vw" loading="lazy" decoding="async" width={1679} height={2000} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-26.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1746} height={2000} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
                </figure>
                <h3 className="DualCards_title">
                  Your first visit
                </h3>
                <div className="DualCards_description">
                  <p>
                    Consultation, assessment and a clear recovery plan. We check joint mobility, muscle strength and movement patterns to find the root cause of your pain, then agree practical treatment and home exercise steps together.
                  </p>
                </div>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-37.webp" sizes="(min-width: 768px) 50vw, 142.6vw" loading="lazy" decoding="async" width={1648} height={2000} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-33.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1725} height={2000} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
                </figure>
                <h3 className="DualCards_title">
                  Follow-up care
                </h3>
                <div className="DualCards_description">
                  <p>
                    Progress is reviewed at each visit. Your plan is adjusted as pain eases and strength returns, with clear home guidance so recovery continues between sessions.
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
                Home Treatment
              </p>
              <h2 className="TextMedia_title">
                Recovery care at home
              </h2>
              <div className="TextMedia_content">
                <p>
                  Designed for elderly patients, stroke survivors and individuals recovering from major surgery. Our therapist visits you with the necessary equipment and provides guided care and home safety advice:
                </p>
                <div>
                  <div role="feed" aria-label="Chat messages" aria-describedby="_r_1pc_">
                    <div tabIndex={0} role="article" aria-setsize={410} aria-posinset={410} aria-label="Message 410 of 410">
                      <ul>
                        <li dir="ltr">
                          We assess your home environment to prevent slip and fall risks.
                        </li>
                        <li dir="ltr">
                          Passive and active range-of-motion exercises rebuild movement safely.
                        </li>
                        <li dir="ltr">
                          Re-learn daily functional tasks such as walking, sitting and dressing.
                        </li>
                      </ul>
                      <p>
                        Family members learn safe transfers and how to assist with confidence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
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
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-39.webp" sizes="(min-width: 768px) max(50vw, 90vh), 155.8vw" loading="lazy" decoding="async" width={1799} height={2000} draggable={false} alt="Home physiotherapy treatment in Kathmandu" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                Conditions
              </p>
              <h2 className="TextMedia_title">
                Conditions we treat
              </h2>
              <div className="TextMedia_content">
                <p dir="ltr">
                  From back pain and sciatica to neck pain, knee pain, headaches, sports injuries and post-surgical recovery, treatment is matched to your symptoms and goals after a hands-on assessment.
                </p>
                <p dir="ltr">
                  Common reasons patients visit us:
                </p>
                <ul>
                  <li dir="ltr">
                    Headaches, migraines and neck pain from posture and desk work.
                  </li>
                  <li dir="ltr">
                    Back pain, sciatica, knee pain, sports injuries and recovery after surgery.
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      See conditions
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-35.webp" sizes="(min-width: 768px) max(50vw, 84.2vh), 145.8vw" loading="lazy" decoding="async" width={1684} height={2000} draggable={false} alt="Conditions treated at Complete Healthcare" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Conditions Treated
              </h2>
              <div className="TextMedia_content">
                <p dir="ltr">
                  Everyday pain is common in Kathmandu, from bumpy road commutes and long sitting hours to incorrect lifting. Active, guided recovery works better than rest alone.
                </p>
                <p dir="ltr">
                  Each plan is built around your symptoms, your work and your daily routine.
                </p>
                <ul dir="ltr">
                  <li>
                    Hands-on assessment before treatment begins
                  </li>
                  <li>
                    Clinic care or home treatment available
                  </li>
                  <li>
                    Same-day appointments, open daily
                  </li>
                  <li>
                    Clear home exercise guidance at every visit
                  </li>
                  <li>
                    Open daily from 8 AM to 7 PM
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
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
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-12.webp" sizes="(min-width: 768px) max(50vw, 156.1vh), 270.2vw" loading="lazy" decoding="async" width={2000} height={1281} draggable={false} alt="Conditions treated at Complete Healthcare" />
            </figure>
          </article>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Why choose us
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Care led by Sudeep Dhital
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Complete Healthcare and Rehabilitation Center brings physiotherapy, massage and steam therapy, acupuncture, cupping, dry needling, OPD consultation, home treatment and lab support together, so patients can move from pain to practical care without confusion.
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-59.webp" sizes="(min-width: 768px) 74.1vw, 230.7vw" loading="lazy" decoding="async" width={2000} height={1500} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-28.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1589} height={2000} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
                </figure>
                <h3 className="DualCards_title">
                  Hands-on physiotherapy
                </h3>
                <div className="DualCards_description">
                  <p>
                    Assessment, manual therapy and guided exercise programmes built around your recovery goals, with clear follow-up at every step.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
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
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-61.webp" sizes="(min-width: 768px) 74.1vw, 230.7vw" loading="lazy" decoding="async" width={2000} height={1500} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-44.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Complete Healthcare clinic in Kathmandu" />
                </figure>
                <h3 className="DualCards_title">
                  Home treatment available
                </h3>
                <div className="DualCards_description">
                  <p>
                    Physiotherapy at home for elderly patients, stroke survivors and post-surgical recovery, with family guidance included.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Call the clinic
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
              Treatment FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-565363292" aria-controls="faq-section-565363292" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          What treatments are available at Complete Healthcare?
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
                        Complete Healthcare offers physiotherapy, massage and steam therapy, cupping, dry needling, acupuncture, OPD consultation, lab support and home treatment, led by
                        <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">
                          Sudeep Dhital
                        </a>
                        in
                        <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">
                          Kathmandu-16, Bypass
                        </a>
                        .
                      </p>
                      <p dir="ltr">
                        Treatments help back pain, sciatica, neck pain, knee pain, headaches, sports injuries and post-surgical recovery.
                      </p>
                      <p dir="ltr">
                        You can book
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
                    <button className="FaqItem_button" id="faq-1492300538" aria-controls="faq-section-1492300538" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          Do I need a referral to start treatment?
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
                        No referral is needed for most visits. Book an OPD consultation and
                      </p>
                      <ul>
                        <li dir="ltr">
                          <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">
                            Sudeep Dhital
                          </a>
                          will assess your symptoms, movement and strength before recommending the right treatment for you.
                        </li>
                        <li dir="ltr">
                          <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">
                            Home treatment
                          </a>
                          is available for patients who find travel difficult, including elderly, stroke and post-surgical patients across Kathmandu.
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
                          Do I need to book treatments in advance?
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
                        Same-day appointments are often available, and booking ahead helps secure your preferred time. You can book
                        <a href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener">
                          on WhatsApp
                        </a>
                        or by calling +977-9849762189.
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
                          Is home treatment available?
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
                        Yes. Home treatment is available in Kathmandu for elderly patients, stroke survivors and people recovering from surgery. Call the clinic to check availability in your area.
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
                          What should I do before my treatment?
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
                        <div tabIndex={0} role="article" aria-setsize={348} aria-posinset={340} aria-label="Message 340 of 348">
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <p dir="ltr">
                                            Wear comfortable clothing and bring any reports or scans you have. Tell us about injuries, medication or health concerns before your session begins. Please give us notice if you need to reschedule your visit.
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
