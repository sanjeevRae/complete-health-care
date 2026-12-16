import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "atera | Luxury Spa & Bathhouse in Glasgow City Centre",
  description: "Discover atera, a luxury spa and bathhouse in Glasgow, offering thermal experiences, restorative treatments and rituals, plus fitness and wellness. Book now",
};

export default function Page() {
  return (
    <>
      <div className="PageHome">
        <section className="BlockWelcome" data-layout-theme="light">
          <div className="BlockWelcome_media BlockWelcome_media-foreground">
            <figure className="BlockWelcome_image">
              <img className="Image" src="/images/Atera_web-12.webp" sizes="max(100vw, 156.1vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1281} draggable={false} alt="Atera Spa" />
            </figure>
            <div className="BlockWelcome_head">
              <h1 className="BlockWelcome_title">
                <svg viewBox="0 0 99 35">
                  <use href="#s-logo" />
                </svg>
                <span>
                  Atera Spa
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
                  <a className="HeaderCta_button" href="https://atera.giftpro.co.uk/" target="_blank" rel="noreferrer noopener">
                    <span>
                      Gift voucher
                    </span>
                  </a>
                </li>
                <li className="HeaderCta_item">
                  <a className="HeaderCta_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                    <span>
                      Book now
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="BlockWelcome_wrapper">
            <p className="BlockWelcome_text">
              A holistic bathhouse and spa hidden in the heart of Glasgow. Atera - from ‘terra’, meaning land or earth - is rooted in Mediterranean wellness customs and a deep connection to ancient elements and natural rhythms.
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
                <a className="ButtonPrimary BlockServices_button" href="/bathhouse/">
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
                <a className="ButtonPrimary BlockServices_button" href="/treatments-rituals/">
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
                <a className="ButtonPrimary BlockServices_button" href="/fitness/">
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
                Join Atera
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Become a member
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Two memberships; two different levels of benefits. From regular discounts and access to priority booking to bespoke monthly treatments and seasonal wellness events, find your perfect balance.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="/memberships/">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      See memberships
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
                <img className="Image" src="/images/Atera_web-18.webp" sizes="(min-width: 768px) 50vw, 145.4vw" loading="lazy" decoding="async" width={1679} height={2000} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-50.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1568} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Element membership
                </h3>
                <div className="DualCards_description">
                  <p>
                    Element membership gives you seven-day-a-week access to the fitness studio, hydropool, sauna and steam room, with no time restrictions and discounts on treatments and classes.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://aterabathhouseandspa.try.be/memberships/a285ee6b-ebc6-42e0-bdd2-d0ae997849d2" target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Apply now
                      </span>
                    </div>
                    <div className="ButtonPrimary_border" aria-hidden="true"></div>
                  </div>
                </a>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-58.webp" sizes="(min-width: 768px) 50vw, 138.7vw" loading="lazy" decoding="async" width={1602} height={2000} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-26.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1746} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Celeste Membership
                </h3>
                <div className="DualCards_description">
                  <p>
                    Celeste membership adds contrast therapy and six Hammam or Sauna & Plunge experiences per month to your weekly rhythm, alongside full fitness and bathhouse access, discounts on treatments and classes and one guest pass per month.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://aterabathhouseandspa.try.be/memberships/a285f914-f254-49fd-a270-d5593c64d199" target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Apply now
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
              <img className="Image" src="/images/Atera_web-8.webp" sizes="(min-width: 768px) 29.3vw, 74.4vw" loading="lazy" decoding="async" width={1422} height={2000} draggable={false} alt="Discover Atera Caf\u00e9" />
            </figure>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Discover Atera Café
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                Take time to nourish body and mind at Atera Café. Inspired by the Mediterranean’s seasonal ‘land to table’ ethos, enjoy delicious light lunches, naturally-sweet treats and a carefully-curated wine list. Radiance begins within.
              </p>
            </div>
            <div className="BlockMediaCard_text BlockMediaCard_text-more-description">
              <p>
                Open 9 am - 7 pm daily
                <br />
                No reservations needed
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="/atera-cafe/">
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
