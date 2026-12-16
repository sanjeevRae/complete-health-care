import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Physiotherapy in Kathmandu | Complete Healthcare",
  description: "Physiotherapy and rehabilitation care in Kathmandu-16, Bypass. Hands-on treatment for back pain, neck pain, sports injuries and post-surgical recovery, with home treatment available. Open daily 8 AM to 7 PM.",
};

export default function Page() {
  return (
    <>
      <div className="PageBathhouse">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Move better, live stronger, recover with care
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/resistance-training.webp" loading="eager" decoding="async" fetchPriority="high" width={1173} height={665} draggable={false} alt="A patient practices a resistance band exercise with a physiotherapist" />
            </figure>
          </div>
        </section>
        <section className="BlockTextSteps" data-layout-theme="light" data-background="--color-white">
          <div className="BlockTextSteps_wrapper">
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                From pain and stiffness to strength and movement, guided step by step.
              </p>
            </article>
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                Complete Healthcare and Rehabilitation Center brings physiotherapy, massage therapy, acupuncture, cupping and dry needling, OPD consultation and lab support together in Kathmandu-16, Bypass.
              </p>
              <p className="BlockTextSteps_text BlockTextSteps_text-more-description">
                Open daily: 8 am - 7 pm
                <br />
                Same-day appointments available
              </p>
            </article>
            <div className="BlockTextSteps_item" aria-hidden="true"></div>
          </div>
        </section>
        <section className="BlockMedia" data-layout-theme="dark">
          <div className="BlockMedia_wrapper">
            <figure className="BlockMedia_media">
              <img className="Image" src="/images/rehab-studio.webp" loading="lazy" decoding="async" width={1173} height={665} draggable={false} alt="A rehabilitation room with walking rails, exercise bands and a treatment table" />
            </figure>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Physiotherapy treatments
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Care for pain, injury and recovery
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Hands-on assessment and a clear recovery plan from Sudeep Dhital, with treatment options that fit everyday Nepali patients and families.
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
                              Back pain & sciatica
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
                            Lower back pain, sciatica, nerve irritation and stiffness are assessed hands-on, then treated with manual therapy, decompression and core strengthening exercises that support the spine and ease pressure on the nerve.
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
                              Neck pain & headaches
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
                            Neck stiffness, shoulder pain, postural strain, tension headaches and migraines are treated with manual therapy, mobility work and posture correction, so daily work and travel stop reloading the same painful areas.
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
                              Sports injuries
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
                            Sprains, strains and sports injuries are assessed early, before altered movement turns a minor injury into a chronic problem. Treatment rebuilds strength, balance and confidence for a safe return to activity.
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
                              Knee, feet & ankle pain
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
                            Knee pain, leg weakness, foot pain and ankle strain are treated with strengthening, movement rehabilitation and balance support, helping you walk, climb stairs and stand with less pain.
                            <em>
                              <span className="Apple-converted-space"></span>
                            </em>
                          </p>
                          <p>
                            (Home visits available)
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
                              Post-surgical recovery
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
                            After surgery such as ligament reconstruction or joint replacement, guided rehabilitation restores range of motion, muscle strength and safe daily movement, at the clinic or at home when travel is difficult.
                          </p>
                          <p>
                            <em>
                              <span className="Apple-converted-space">
                                (Home visits available)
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
                              Frozen shoulder & stiffness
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
                            Frozen shoulder, joint stiffness and stubborn muscle tension respond to manual therapy, cupping and dry needling for trigger points, plus a home exercise plan that keeps progress going between visits.
                          </p>
                          <p>
                            <em>
                              <span className="Apple-converted-space">
                                (Home visits available)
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
                      <img className="Image" src="/images/lower-back-pain.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A man holds his lower back near the waist" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/neck-pain.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A woman at a computer holds the back of her neck" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/sports-injury.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A runner pauses on the track to check his knee" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/ankle-exam.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A therapist supports the heel while examining an ankle" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/parallel-bars.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="An older man practices walking between parallel bars with a therapist beside him" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/shoulder-mobility.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A woman reaches up along wooden wall bars to stretch her shoulder" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Back pain & sciatica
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
                        Neck pain & headaches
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
                        Sports injuries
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
                        Knee, feet & ankle pain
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
                        Post-surgical recovery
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
                        Frozen shoulder & stiffness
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
              <img className="Image" src="/images/knee-check.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A physiotherapist examines a seated patient’s knee" />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              Physiotherapy care
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Hands-on recovery, guided by Sudeep Dhital
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                Every plan starts with a hands-on assessment of how you move, where it hurts and what your day demands. Treatment combines manual therapy, guided exercise and clear follow-up, so you always know the next step in your recovery.
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="/treatments/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Explore treatments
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
              <img className="Image" src="/images/walking-practice.webp" loading="lazy" decoding="async" width={1173} height={665} draggable={false} alt="A therapist guides a man as he walks between parallel bars" />
            </figure>
          </div>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                More ways we help
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Therapies that support recovery
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Alongside physiotherapy, the clinic offers massage therapy, steam therapy, acupuncture, cupping and dry needling, OPD consultation and lab support, so care stays joined up in one place.
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/calf-massage.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A physiotherapist massages a patient’s calf on a treatment table" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/treatment-room.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  Massage Therapy
                </h3>
                <div className="DualCards_description">
                  <p>
                    Hands-on muscle relief and relaxation therapy for stiffness, strain and stress. Massage supports your physiotherapy plan by easing tight muscles so movement work can progress.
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
                <img className="Image" src="/images/cupping.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="Glass cupping vessels and individually packaged needles on a treatment tray" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/acupuncture.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  Cupping & Dry Needling
                </h3>
                <div className="DualCards_description">
                  <p>
                    Focused treatment for muscle tension and trigger points. Dry needling releases tight knots, while cupping increases blood flow and helps tissue recover, relieving stubborn neck, shoulder and back tension.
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
          </div>
        </section>
        <section className="BlockTextTrail" data-layout-theme="dark" data-background="--color-brown">
          <div className="BlockTextTrail_wrapper">
            <p className="BlockTextTrail_text BlockTextTrail_text-surtitle">
              Home treatment
            </p>
            <h2 className="BlockTextTrail_text BlockTextTrail_text-title">
              Care that comes to your home
            </h2>
            <div className="BlockTextTrail_text BlockTextTrail_text-description">
              <p>
                For elderly patients, stroke survivors and anyone recovering from major surgery, our therapist visits you at home with guided exercises, fall-risk assessment and support for your family.
              </p>
            </div>
            <div className="BlockTextTrail_text BlockTextTrail_text-more-description">
              <p>
                Same-day appointments
                <br />
                Home treatment available
                <br />
                Clear follow-up care
              </p>
            </div>
            <a className="ButtonPrimary BlockTextTrail_button" href="/about_us/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    See home care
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
              Physiotherapy FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1441782130" aria-controls="faq-section-1441782130" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          What happens at my first physiotherapy visit?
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
                        Your first visit includes an OPD consultation and hands-on assessment of your pain, joint mobility, muscle strength and movement patterns. Sudeep Dhital then explains the likely cause and agrees a clear recovery plan with you.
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
                          Which conditions do you treat?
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
                        <div role="feed" aria-label="Chat messages" aria-describedby="_r_2tm_">
                          <div>
                            <div>
                              <div tabIndex={0} role="article" aria-setsize={326} aria-posinset={326} aria-label="Message 326 of 326">
                                <div>
                                  <div>
                                    <div>
                                      <div>
                                        <div>
                                          <div>
                                            <div>
                                              <div>
                                                <p dir="ltr">
                                                  We help with back pain and sciatica, neck pain, headaches and migraines, knee, feet and ankle pain, sports injuries, frozen shoulder, and recovery after surgery or stroke. If you are unsure, message us on WhatsApp and ask.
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
                          Do I need to book in advance?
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
                        Same-day appointments are available, and the clinic is open daily from 8 AM to 7 PM. Booking ahead by phone or WhatsApp on +977-9849762189 helps us keep your preferred time.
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
                          What should I bring to my appointment?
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
                        Wear comfortable clothing you can move in, and bring any recent reports, scans or lab results you have. If you take regular medication, bring the list so your plan fits your full health picture.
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
                          Do you offer treatment at home?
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
                        Yes. Home treatment is arranged for patients who find travel difficult, including elderly patients, stroke survivors and people recovering from major surgery. Visits include guided exercises and advice for family members.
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
                          What is cupping and dry needling?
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
                        Dry needling uses fine, sterile needles in tight muscle trigger points to release knots and improve blood flow. Cupping uses suction to lift tissue and support healing. Both are used for stubborn muscle tension when massage alone is not enough.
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
                          Where is the clinic and how do I reach you?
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
                        Complete Healthcare and Rehabilitation Center Pvt. Ltd. is at Kathmandu-16, Bypass, Kathmandu, Nepal. Call or WhatsApp +977-9849762189, or email completehealthcare20@gmail.com. We are open daily, 8 AM to 7 PM.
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
