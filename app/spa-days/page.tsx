import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Conditions We Treat | Complete Healthcare Kathmandu",
  description: "Back pain and sciatica, neck pain, headaches, knee pain, sports injuries and post-surgical recovery treated at Complete Healthcare, Kathmandu-16, Bypass. Clinic and home treatment, open daily 8 AM to 7 PM.",
};

export default function Page() {
  return (
    <>
      <div className="PageTreatments">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Conditions We Treat
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-22.webp" sizes="max(100vw, 84.4vh)" loading="eager" decoding="async" fetchPriority="high" width={1688} height={2000} draggable={false} alt="Conditions treated at Complete Healthcare Kathmandu" />
            </figure>
          </div>
        </section>
        <section className="BlockDownload" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <h2 className="TextCenter_text TextCenter_text-title">
                Pain relief and recovery in Kathmandu
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Complete Healthcare and Rehabilitation Center in Kathmandu-16, Bypass helps patients recover from everyday pain, sports injuries, mobility problems and surgery, with physiotherapy, home treatment, OPD consultation and clear follow-up care led by Sudeep Dhital.
                </p>
                <p>
                  Whether you have back pain and sciatica, neck pain, knee pain, headaches, a sports injury or post-surgical stiffness, your plan starts with a hands-on assessment and practical next steps.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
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
        </section>
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/Atera_web-40.webp" sizes="(min-width: 768px) 29.3vw, 77vw" loading="lazy" decoding="async" width={1500} height={2000} draggable={false} alt="Back pain and sciatica treatment" />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              Conditions treated
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Back pain and sciatica
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                Back pain is one of the most common reasons patients visit us. Bumpy road commutes, long sitting hours and incorrect lifting strain the spine, while sciatica sends sharp, shooting pain, numbness or tingling from the lower back down the leg.
              </p>
              <p>
                Guided physiotherapy helps with decompression exercises, core stabilisation and manual therapy, so you recover actively instead of relying on rest alone.
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="/bathhouse/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Discuss your symptoms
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
                  Condition groups
                </h2>
                <div className="AccordionList_description">
                  <p>
                    Conditions are grouped by the area of the body, so you can quickly find the symptoms that match yours and understand how treatment can help.
                  </p>
                  <p>
                    Every condition starts with assessment first. Treatment may combine physiotherapy, massage and steam therapy, cupping, dry needling, acupuncture, OPD consultation and home exercises.
                  </p>
                </div>
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1969593458" aria-controls="accordion-section-1969593458" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              Neck, shoulder and headaches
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
                            Neck stiffness, shoulder pain, frozen shoulder and postural strain from desk work often come with tension headaches, migraines and dizziness. Treatment focuses on cervical mobility, posture correction and strengthening the muscles that support your head and shoulders.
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
                              Knee, feet and ankle pain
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
                            Knee pain, leg weakness, foot pain and ankle strain affect walking, stairs and balance. Rehabilitation rebuilds strength and movement control, with practical guidance for daily activities and safe return to sport.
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
                      <img className="Image" src="/images/Atera_web-47.webp" sizes="(min-width: 768px) max(50vw, 82.8vh), max(100vw, 82.8vh)" loading="lazy" decoding="async" width={1656} height={2000} draggable={false} alt="Neck, shoulder and headache treatment" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-19.webp" sizes="(min-width: 768px) max(50vw, 146.5vh), max(100vw, 146.5vh)" loading="lazy" decoding="async" width={2000} height={1365} draggable={false} alt="Knee, feet and ankle pain treatment" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Neck & Headaches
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
                        Knee, Feet & Ankle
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
                Sports injuries
              </p>
              <h2 className="TextMedia_title">
                Recovery after injury or surgery
              </h2>
              <div className="TextMedia_content">
                <p>
                  Minor sprains, strains and joint pain can become chronic if ignored, changing how you move and overloading other joints. Early OPD assessment identifies the root cause before small problems grow.
                </p>
                <p>
                  After orthopedic surgery such as knee replacement or ligament reconstruction, guided rehabilitation restores function, strength and range of motion step by step.
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="/treatments-rituals/">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      See treatments
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) max(50vw, 89vh), 154.1vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Sports injury and post-surgical rehabilitation" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Headaches & Migraines
              </h2>
              <div className="TextMedia_content">
                <p>
                  Tension headaches and dizziness
                  <br />
                  Cervical strain assessment
                  <br />
                  Posture and desk-work guidance
                </p>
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
              <img className="Image" src="/images/Atera_web-28.webp" sizes="(min-width: 768px) max(50vw, 79.5vh), 137.6vw" loading="lazy" decoding="async" width={1589} height={2000} draggable={false} alt="Headaches and migraines treatment" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Neck & Shoulder Pain
              </h2>
              <div className="TextMedia_content">
                <p>
                  Neck stiffness and upper back tension
                  <br />
                  Manual therapy and mobility work
                  <br />
                  Strengthening and home exercises
                </p>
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
              <img className="Image" src="/images/Atera_web-41.webp" sizes="(min-width: 768px) max(50vw, 77.7vh), 134.5vw" loading="lazy" decoding="async" width={1553} height={2000} draggable={false} alt="Neck and shoulder pain treatment" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Back Pain & Sciatica
              </h2>
              <div className="TextMedia_content">
                <p>
                  Lower back pain and stiffness
                  <br />
                  Shooting leg pain and nerve irritation
                  <br />
                  Core stabilisation programme
                </p>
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
              <img className="Image" src="/images/Atera_web-46.webp" sizes="(min-width: 768px) max(50vw, 80.8vh), 139.9vw" loading="lazy" decoding="async" width={1616} height={2000} draggable={false} alt="Back pain and sciatica treatment" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Knee, Feet & Ankle Pain
              </h2>
              <div className="TextMedia_content">
                <p>
                  Knee pain and leg weakness
                  <br />
                  Foot pain, ankle strain and balance
                  <br />
                  Movement rehabilitation plan
                </p>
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
              <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) max(50vw, 89vh), 154.1vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Knee, feet and ankle pain treatment" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Home Treatment
              </h2>
              <div className="TextMedia_content">
                <p>
                  Recovery is easier when care comes to you.
                </p>
                <p>
                  Home physiotherapy supports elderly patients, stroke survivors and people recovering from major surgery who find travel to the clinic difficult, exhausting or painful.
                </p>
                <p>
                  Care includes home safety assessment, range-of-motion exercises, re-learning daily tasks like walking and dressing, and education for family members on safe transfers and assistance.
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book home visit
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
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Why choose us
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Hands-on care, clear follow-up
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Every plan is guided by Sudeep Dhital with hands-on assessment, clear follow-up and treatment options that fit everyday Nepali patients and families.
                </p>
              </div>
              <div className="TextCenter_text TextCenter_text-more-description">
                <p>
                  Visit the clinic in Kathmandu-16, Bypass, or arrange home treatment. Same-day appointments are available, open daily 8 AM to 7 PM.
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
                  Sudeep Dhital
                </h3>
                <div className="DualCards_description">
                  <p>
                    Lead clinician at Complete Healthcare, supporting patients with practical physiotherapy, rehabilitation guidance, OPD consultation, home treatment planning, acupuncture, cupping, dry needling and follow-up care.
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
                  Open daily
                </h3>
                <div className="DualCards_description">
                  <p>
                    Complete Healthcare and Rehabilitation Center, Kathmandu-16, Bypass. Open daily from 8 AM to 7 PM, with same-day appointments and home treatment available. Call or WhatsApp +977-9849762189.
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
              Conditions FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-384789132" aria-controls="faq-section-384789132" aria-expanded="false">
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
                  <div className="FaqItem_content" id="faq-section-384789132" aria-labelledby="faq-384789132" aria-hidden="true" role="region">
                    <div className="FaqItem_content-wrapper">
                      <p>
                        We treat headaches and migraines, neck and shoulder pain, frozen shoulder, back pain and sciatica, knee pain, feet and ankle pain, sports injuries, post-surgical stiffness and stroke recovery needs.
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
                          Do you treat sciatica and back pain?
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
                        Yes. Treatment can include decompression exercises, core stabilisation, manual therapy and guided strengthening to relieve nerve pressure and support your spine.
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
                          Can treatment be done at home?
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
                        Yes. Home treatment is available in Kathmandu for elderly patients, stroke survivors and people recovering from surgery. Call +977-9849762189 to check availability in your area.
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
                          Do I need reports or scans before visiting?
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
                        Bring any reports or scans if you have them. If not, start with an OPD consultation and assessment, and lab support can be arranged when needed.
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
                          Where is Complete Healthcare located?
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
                        We are in Kathmandu-16, Bypass, Kathmandu, open daily from 8 AM to 7 PM. Call or WhatsApp +977-9849762189, or email completehealthcare20@gmail.com.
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
                          More questions?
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
