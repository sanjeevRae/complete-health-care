import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Spa Days Glasgow | Luxury Spa Packages, Bathhouse & Wellness Experiences | Atera",
  description: "Discover luxury spa days in Glasgow at Atera. Unwind in our Mediterranean-inspired bathhouse, explore spa packages, treatments, spa days for two, group experiences and wellness rituals designed to help you relax and reconnect.",
};

export default function Page() {
  return (
    <>
      <div className="PageTreatments">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Luxury Spa Days in Glasgow
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-22.webp" sizes="max(100vw, 84.4vh)" loading="eager" decoding="async" fetchPriority="high" width={1688} height={2000} draggable={false} alt="Luxury Spa Days in Glasgow" />
            </figure>
          </div>
        </section>
        <section className="BlockDownload" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <h2 className="TextCenter_text TextCenter_text-title">
                Leave the pace of the city behind
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Hidden beneath the bustle of Glasgow city centre, atera offers a distinctive alternative to the traditional spa. Our Mediterranean-inspired bathhouse combines thermal bathing experiences, restorative spa treatments and contemporary wellness rituals designed to help you slow down, reconnect and embrace a gentler rhythm.
                </p>
                <p>
                  Whether you're seeking a peaceful solo escape, a luxury spa day for two, a group spa experience or a wellness retreat in the city, you'll find space to breathe, reset and simply be.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://aterabathhouseandspa.try.be/" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Escape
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
              <img className="Image" src="/images/Atera_web-40.webp" sizes="(min-width: 768px) 29.3vw, 77vw" loading="lazy" decoding="async" width={1500} height={2000} draggable={false} alt="Bathhouse & Thermal Spa Experiences" />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              At the heart of every spa day
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Bathhouse & Thermal Spa Experiences
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                At the heart of every atera spa day is our signature bathhouse experience. Inspired by centuries of bathing traditions, our thermal spa journey encourages you to move between warmth, water and rest at your own pace. Gentle rituals and thoughtfully designed spaces invite you to slow down, reconnect and enjoy the benefits of mindful relaxation.
              </p>
              <p>
                Whether you're new to thermal bathing or returning to a ritual you love, our bathhouse provides a unique opportunity to embrace stillness and restore balance in central Glasgow.
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="/bathhouse/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Relax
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
                  Spa Day Packages
                </h2>
                <div className="AccordionList_description">
                  <p>
                    Whether you're planning a restorative solo escape, a spa day for two or a memorable celebration with friends, our spa day packages bring together some of atera's most loved experiences.
                  </p>
                  <p>
                    Combining time in the bathhouse with treatments and rituals, each package is thoughtfully designed to help you pause, unwind and reconnect, leaving you refreshed, rebalanced and renewed.
                  </p>
                </div>
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1969593458" aria-controls="accordion-section-1969593458" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              Spa Days for Two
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
                            Some experiences are simply better shared. Whether you’re celebrating an anniversary, planning a date day or creating a special memory together, our spa days for two offer the perfect opportunity to slow down and reconnect side by side in our Mediterranean-inspired bathhouse.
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
                              Group Spa Days & Special Occasions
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
                            From birthdays and hen parties to bridal gatherings and corporate wellbeing experiences, our group spa days bring up to 24 people together. Groups of six or more receive complimentary prosecco on arrival, while groups of ten or more also enjoy a Hammam experience.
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
                      <img className="Image" src="/images/Atera_web-47.webp" sizes="(min-width: 768px) max(50vw, 82.8vh), max(100vw, 82.8vh)" loading="lazy" decoding="async" width={1656} height={2000} draggable={false} alt="Spa Days for Two" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-19.webp" sizes="(min-width: 768px) max(50vw, 146.5vh), max(100vw, 146.5vh)" loading="lazy" decoding="async" width={2000} height={1365} draggable={false} alt="Group Spa Days & Special Occasions" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Spa Days for Two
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
                        Group Spa Days & Special Occasions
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
                Treatments & Rituals
              </p>
              <h2 className="TextMedia_title">
                Every spa day is an opportunity to reconnect with yourself
              </h2>
              <div className="TextMedia_content">
                <p>
                  Enhance your experience with a treatment or ritual designed to bring balance to both body and mind. Whether you’re looking to ease tension, encourage relaxation or simply enjoy a moment dedicated entirely to you, our therapists will help create an experience tailored to your wellbeing.
                </p>
                <p>
                  Thoughtfully designed to complement your time in the bathhouse, our treatments invite you to slow down, let go of the outside world and embrace a deeper state of relaxation.
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="/treatments-rituals/">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Discover
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) max(50vw, 89vh), 154.1vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Every spa day is an opportunity to reconnect with yourself" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                The Essential Escape by ELEMIS £215
              </h2>
              <div className="TextMedia_content">
                <p>
                  2 hours bathhouse access
                  <br />
                  50-minute ELEMIS treatment
                  <br />
                  2-course Mediterranean-inspired lunch
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be/items/6a4bd50c7b6976c063071468/the-essential-escape-by-elemis" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      View
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-28.webp" sizes="(min-width: 768px) max(50vw, 79.5vh), 137.6vw" loading="lazy" decoding="async" width={1589} height={2000} draggable={false} alt="The Essential Escape by ELEMIS \u00a3215" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Ultimate Tranquillity by Comfort Zone £225
              </h2>
              <div className="TextMedia_content">
                <p>
                  2 hours bathhouse access
                  <br />
                  50-minute Comfort Zone treatment
                  <br />
                  2-course Mediterranean-inspired lunch
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be/items/6a675d253bad781e3202e2be/ultimate-tranquility-by-comfort-zone" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      View
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-41.webp" sizes="(min-width: 768px) max(50vw, 77.7vh), 134.5vw" loading="lazy" decoding="async" width={1553} height={2000} draggable={false} alt="Ultimate Tranquillity by Comfort Zone \u00a3225" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                The Signature Retreat by ELEMIS £265
              </h2>
              <div className="TextMedia_content">
                <p>
                  2 hours bathhouse access
                  <br />
                  80-minute ELEMIS treatment
                  <br />
                  2-course Mediterranean-inspired lunch
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be/items/6a675b19c957d259090a23d1/the-signature-retreat-by-elemis" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      View
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-46.webp" sizes="(min-width: 768px) max(50vw, 80.8vh), 139.9vw" loading="lazy" decoding="async" width={1616} height={2000} draggable={false} alt="The Signature Retreat by ELEMIS \u00a3265" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Escape From Within by Comfort Zone £275
              </h2>
              <div className="TextMedia_content">
                <p>
                  2 hours bathhouse access
                  <br />
                  80-minute Comfort Zone treatment of your choice
                  <br />
                  2-course Mediterranean-inspired lunch
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be/items/6a675fd2e208f0844e06dd46/escape-from-within-by-comfort-zone" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      View
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) max(50vw, 89vh), 154.1vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Escape From Within by Comfort Zone \u00a3275" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Spa Gift Vouchers
              </h2>
              <div className="TextMedia_content">
                <p>
                  The most meaningful gifts aren’t things. They’re moments of stillness. Time to reconnect. An opportunity to slow down and simply be.
                </p>
                <p>
                  An atera gift voucher is an invitation to pause, unwind and embrace a little more wellbeing. Whether you’re celebrating a birthday, anniversary, Christmas, Mother’s Day, Father’s Day or a special milestone, it’s a thoughtful way to share the experience of relaxation and renewal.
                </p>
                <p>
                  Redeemable across our bathhouse experiences, spa packages and treatments, gift vouchers allow your recipient to choose the experience that’s right for them. Because everyone deserves time to restore.
                </p>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://atera.giftpro.co.uk" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Gift
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-39.webp" sizes="(min-width: 768px) max(50vw, 90vh), 155.8vw" loading="lazy" decoding="async" width={1799} height={2000} draggable={false} alt="Spa Gift Vouchers" />
            </figure>
          </article>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Trusted Partners
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Discover our partners
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Every spa day package features treatments from our trusted skincare partners, who understand the power of ancient botanics and the latest science.
                </p>
              </div>
              <div className="TextCenter_text TextCenter_text-more-description">
                <p>
                  Unwind with a bespoke bathing journey, deep tissue massage, rejuvenating facials and more.
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-59.webp" sizes="(min-width: 768px) 74.1vw, 230.7vw" loading="lazy" decoding="async" width={2000} height={1500} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-28.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1589} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  ELEMIS
                </h3>
                <div className="DualCards_description">
                  <p>
                    ELEMIS' name is synonymous with luxury. By harnessing the power of natural ingredients with cutting-edge science, ELEMIS treatments and products deliver exceptional results alongside a profound sense of emotional equilibrium.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://elemis.com/uk" target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Learn More
                      </span>
                    </div>
                    <div className="ButtonPrimary_border" aria-hidden="true"></div>
                  </div>
                </a>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-61.webp" sizes="(min-width: 768px) 74.1vw, 230.7vw" loading="lazy" decoding="async" width={2000} height={1500} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-44.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Comfort Zone
                </h3>
                <div className="DualCards_description">
                  <p>
                    Comfort Zone skincare solutions restore skin's natural vitality through evidence-backed formulas. Plump, smooth, hydrate and brighten a fatigued complexion with carefully-developed treatments tailored to individual skin concerns.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://uk.comfortzoneskin.com/" target="_blank" rel="noreferrer noopener">
                  <div className="ButtonPrimary_wrapper">
                    <div className="ButtonPrimary_label">
                      <span>
                        Learn More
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
              Spa Day FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-384789132" aria-controls="faq-section-384789132" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          What is included in a spa day at atera?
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
                        Spa day experiences vary and include access to our bathhouse, thermal experiences and treatment upgrades.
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
                          Do you offer spa days for two?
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
                        Yes. Our spa days for two are designed for couples, friends and anyone looking to share a relaxing wellness experience together.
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
                          Can I book a group spa experience?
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
                        Absolutely. We welcome group bookings for up to 24 people for celebrations, wellbeing events and special occasions.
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
                          Are spa gift vouchers available?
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
                        Yes. Gift vouchers can be purchased online and redeemed against eligible experiences and treatments.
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
                          Where is atera located?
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
                        In Glasgow city centre at 89 Oswald Street, making it easily accessible for guests across Glasgow and Scotland.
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
                          Question?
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
