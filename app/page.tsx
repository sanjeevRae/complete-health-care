import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Complete Healthcare | Physiotherapy & Rehabilitation in Kathmandu",
  description: "Complete Healthcare and Rehabilitation Center in Kathmandu-16, Bypass. Physiotherapy, pain relief, home treatment, acupuncture, cupping, OPD consultation and lab support. Book an appointment.",
};

export default function Page() {
  return (
    <>
      <div className="PageHome">
        <section className="BlockWelcome" data-layout-theme="light">
          <div className="BlockWelcome_media BlockWelcome_media-foreground">
            <picture className="BlockWelcome_image">
              <source media="(orientation: portrait)" srcSet="/images/guided-shoulder-exercise-portrait.webp" width={941} height={1672} />
              <img className="Image" src="/images/guided-shoulder-exercise.webp" loading="eager" decoding="async" fetchPriority="high" width={1536} height={1024} draggable={false} alt="A physiotherapist supports a seated woman as she raises her arm" />
            </picture>
            <div className="BlockWelcome_head">
              <h1 className="BlockWelcome_title">
                <img className="LogoImg LogoImg-white" src="/logo-white.png" alt="" width={512} height={512} />
                <span className="LogoText">Complete Health Care And Rehabitation Centre</span>
                <span>
                  Complete Healthcare
                </span>
              </h1>
              <button className="ButtonMenu" id="button-menu" aria-expanded="false" aria-controls="menu">
                <div className="ButtonMenu_icon" aria-hidden="true">
                  <div className="ButtonMenu_open">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="ButtonMenu_close">
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="ButtonMenu_text">
                  <span className="ButtonMenu_label">
                    Menu
                  </span>
                </div>
              </button>
              <ul className="HeaderCta">
                <li className="HeaderCta_item">
                  <a className="HeaderCta_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noreferrer noopener">
                    <span>
                      Book appointment
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="BlockWelcome_wrapper">
            <p className="BlockWelcome_text">
              <span className="BlockWelcome_words">
                <span className="BlockWelcome_line">A trusted physiotherapy and rehabilitation clinic in</span>
                <span className="BlockWelcome_line">Kathmandu. Complete Healthcare - from ‘complete’,</span>
                <span className="BlockWelcome_line">meaning whole or total - is rooted in hands-on healing</span>
                <span className="BlockWelcome_line">customs and a deep connection to movement, recovery</span>
                <span className="BlockWelcome_line">and wellbeing.</span>
              </span>
            </p>
          </div>
        </section>
        <section className="BlockServices" data-layout-theme="light">
          <div className="BlockServices_path" aria-hidden="true">
            <svg className="BlockServices_svg" preserveAspectRatio="none">
              <path className="BlockServices_svgPath" d="" />
            </svg>
            <div className="BlockServices_glow">
              <div className="BlockServices_glow-wrapper">
                <div></div>
              </div>
            </div>
          </div>
          <div className="BlockServices_wrapper">
            <article className="BlockServices_item">
              <div className="BlockServices_item-wrapper">
                <h2 className="BlockServices_text BlockServices_text-title">
                  An elemental ethos
                </h2>
                <div className="BlockServices_text BlockServices_text-description">
                  <p>
                    Below the city streets, time flows differently. At Atera, find a new pace - one in harmony with the daily arc of the sun, gentle ripples at the shoreline and the slow lengthening of shadows.
                  </p>
                  <p>
                    Discover a complete array of wellbeing experiences, from relaxing Hammam and Finnish saunas to invigorating vitality and cold plunge pools.
                  </p>
                </div>
                <a className="ButtonPrimary BlockServices_button" href="/physiotherapy/">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Discover the bathhouse
                      </span>
                    </div>
                    <div className="ButtonPrimary_border" aria-hidden="true"></div>
                  </div>
                </a>
              </div>
            </article>
            <article className="BlockServices_item">
              <div className="BlockServices_item-wrapper">
                <h2 className="BlockServices_text BlockServices_text-title">
                  Treatments and bathing journeys
                </h2>
                <div className="BlockServices_text BlockServices_text-description">
                  <p>
                    Atera’s bathing journeys and signature rituals are powered by Elemis and Comfort Zone, balancing science-backed formulations with integrity. Choose a tailored bathing experience, facial, body treatment or massage from our exclusive spa menu. It’s time for a brighter you.
                  </p>
                </div>
                <a className="ButtonPrimary BlockServices_button" href="/treatments/">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Our treatments
                      </span>
                    </div>
                    <div className="ButtonPrimary_border" aria-hidden="true"></div>
                  </div>
                </a>
              </div>
            </article>
            <article className="BlockServices_item">
              <div className="BlockServices_item-wrapper">
                <h2 className="BlockServices_text BlockServices_text-title">
                  Fitness
                </h2>
                <div className="BlockServices_text BlockServices_text-description">
                  <p>
                    Precision diagnostics from Technogym’s state-of-the-art gym equipment will help you create an individual fitness programme and track your progress. Challenge yourself with expert-led classes or find time to realign in Glasgow’s latest reformer Pilates studio.
                  </p>
                </div>
                <a className="ButtonPrimary BlockServices_button" href="/home_treatement/">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Learn more
                      </span>
                    </div>
                    <div className="ButtonPrimary_border" aria-hidden="true"></div>
                  </div>
                </a>
              </div>
            </article>
            <div className="BlockServices_item" aria-hidden="true"></div>
          </div>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Complete Healthcare
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Care that moves you forward
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Clinic-based care or home treatment, with hands-on assessment, clear follow-up and practical next steps. Same-day appointments, open daily 8 AM to 7 PM in Kathmandu-16, Bypass.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="/about_us/">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      About us
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/treatment-room.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="Treatment table, exercise balls and resistance bands in a physiotherapy room" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/knee-check.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  Care at the clinic
                </h3>
                <div className="DualCards_description">
                  <p>
                    Physiotherapy, massage and steam therapy, cupping, dry needling and acupuncture, with OPD consultation and lab support under one roof.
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
                <img className="Image" src="/images/home-assessment.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A physiotherapist speaks with an older woman in her living room" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/hand-exercise.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="" />
                </figure>
                <h3 className="DualCards_title">
                  Care at your home
                </h3>
                <div className="DualCards_description">
                  <p>
                    Home treatment for elderly patients, stroke survivors and post-surgery recovery, with guided exercises, fall-risk assessment and family education.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://wa.me/9779849762189?text=Hello%20Complete%20Healthcare%2C%20I%20would%20like%20to%20ask%20about%20home%20treatment." target="_blank" rel="noreferrer noopener">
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
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/phone-booking.webp" loading="lazy" decoding="async" width={556} height={696} draggable={false} alt="A receptionist takes a call at the appointment desk" />
            </figure>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Visit Complete Healthcare
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                Find us at Kathmandu-16, Bypass. Call or WhatsApp +977-9849762189, or email completehealthcare20@gmail.com to request your visit.
              </p>
            </div>
            <div className="BlockMediaCard_text BlockMediaCard_text-more-description">
              <p>
                Open 8 am - 7 pm daily
                <br />
                Same-day appointments available
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="/contact/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Learn more
                  </span>
                </div>
                <div className="ButtonPrimary_border" aria-hidden="true"></div>
              </div>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
