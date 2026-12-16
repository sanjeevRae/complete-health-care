import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Luxury Bathhouse & Thermal Spa in Glasgow | atera",
  description: "Uncover atera, a luxury bathhouse in Glasgow. Journey through thermal pools, saunas & immersive thermal experiences designed to relax & restore. View now",
};

export default function Page() {
  return (
    <>
      <div className="PageBathhouse">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Below the city streets, time flows at a different pace
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-45.webp" sizes="max(100vw, 138.4vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1445} draggable={false} alt="Below the city streets, time flows at a different pace" />
            </figure>
          </div>
        </section>
        <section className="BlockTextSteps" data-layout-theme="light" data-background="--color-white">
          <div className="BlockTextSteps_wrapper">
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                From an ordinary street-level doorway, follow the glow to a subterranean sanctuary.
              </p>
            </article>
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                Unearth Atera’s buried treasure: a suite of immersion areas, expansive thermal ritual spaces and seven specialist treatment rooms delivering innovative formulations for face and body.
              </p>
              <p className="BlockTextSteps_text BlockTextSteps_text-more-description">
                Monday to Friday: 7 am - 9 pm
                <br />
                Saturday & Sunday: 8 am - 8 pm
              </p>
            </article>
            <div className="BlockTextSteps_item" aria-hidden="true"></div>
          </div>
        </section>
        <section className="BlockMedia" data-layout-theme="dark">
          <div className="BlockMedia_wrapper">
            <figure className="BlockMedia_media">
              <img className="Image" src="/images/Atera_web-19.webp" sizes="max(100vw, 146.5vh)" loading="lazy" decoding="async" width={2000} height={1365} draggable={false} alt="Atera Spa" />
            </figure>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Bathhouse facilities
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Journey through Atera’s thermal offering
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Find your light and elevate your wellbeing with specially-selected scents, ambient soundscapes and carefully-choreographed lighting inspired by the Mediterranean sun.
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
                              12m Hydrotherapy vitality pool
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
                            Our 12m vitality pool is the largest of its kind in Scotland, replicating the effects of a massage with powerful hydrotherapy jets and consistent 37 degree waters. Feel yourself transported to distant shores, aided by ambient lighting mirroring the sun’s daily journey.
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
                              Ceremonial sauna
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
                            Complete with relaxing soundscapes and unique Mediterranean-inspired aromatherapy blends, Atera’s ceremonial sauna will soothe the body and calm the mind. With space for up to 20 guests, there’s plenty of space to awaken your natural flow. 80–95°C; dry heat.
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
                              Steam room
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
                            The healing properties of steam have been known for centuries, providing respiratory relief, lowering cortisol levels and hydrating parched skin. Infused with carefully-selected botanics and herbs to help relaxation and reflection. 45–50°C.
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
                              Finnish sauna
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
                            Allow your thoughts to turn inwards and surrender to the quiet sanctuary of the Finnish sauna. More intimate than its ceremonial counterpart, this is the perfect space for quiet reflection and to find your inner calm. 70–80°C; dry heat.
                            <em>
                              <span className="Apple-converted-space"></span>
                            </em>
                          </p>
                          <p>
                            (Supplement required)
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
                              Hammam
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
                            Indulge in the centuries-old ritual of the hammam. Embrace the warm air followed by a mineral-rich salt scrub to exfoliate and restore natural radiance. Then apply detoxifying Rhassoul clays in the mud room before concluding with a sauna and invigorating cold plunge. 40–50°C.
                          </p>
                          <p>
                            <em>
                              <span className="Apple-converted-space">
                                (Supplement required)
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
                              Revitalising plunge pools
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
                            Time to return to your senses? A cold dip sharpens the mind as well as delivering physical benefits including vascular stimulation and countering inflammation. Take the plunge and experience a profound sense of renewal. 8–10°C.
                          </p>
                          <p>
                            <em>
                              <span className="Apple-converted-space">
                                (Supplement required)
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
                      <img className="Image" src="/images/Atera_web-27.webp" sizes="(min-width: 768px) max(50vw, 84.4vh), max(100vw, 84.4vh)" loading="lazy" decoding="async" width={1687} height={2000} draggable={false} alt="12m Hydrotherapy vitality pool" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-32.webp" sizes="(min-width: 768px) max(50vw, 78.9vh), max(100vw, 78.9vh)" loading="lazy" decoding="async" width={1578} height={2000} draggable={false} alt="Ceremonial sauna" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-65.webp" sizes="(min-width: 768px) max(50vw, 93vh), max(100vw, 93vh)" loading="lazy" decoding="async" width={1859} height={2000} draggable={false} alt="Steam room" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-56.webp" sizes="(min-width: 768px) max(50vw, 133.3vh), max(100vw, 133.3vh)" loading="lazy" decoding="async" width={2000} height={1500} draggable={false} alt="Finnish sauna" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-40.webp" sizes="(min-width: 768px) max(50vw, 75vh), max(100vw, 75vh)" loading="lazy" decoding="async" width={1500} height={2000} draggable={false} alt="Hammam" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-26.webp" sizes="(min-width: 768px) max(50vw, 87.3vh), max(100vw, 87.3vh)" loading="lazy" decoding="async" width={1746} height={2000} draggable={false} alt="Revitalising plunge pools" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        12m Hydrotherapy vitality pool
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
                        Ceremonial sauna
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
                        Steam room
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
                        Finnish sauna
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
                        Hammam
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
                        Revitalising plunge pools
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
              <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) 30.9vw, 91.3vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Atera Signature Ritual" />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              Treatments & rituals
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Atera Signature Ritual
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                A deeply calming, full-sensory experience beginning with a Tranquillity Ritual, followed by a personalised facial & signature back massage using our Tranquillity Aromatherapy Oil with warm Himalayan salt stones. Leaves skin radiant, body restored and a profound sense of calm & wellbeing.
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="/treatments-rituals/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Explore rituals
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
              <img className="Image" src="/images/Atera_web-66.webp" sizes="max(100vw, 126.9vh)" loading="lazy" decoding="async" width={2000} height={1576} draggable={false} alt="Atera Spa" />
            </figure>
          </div>
        </section>
        <section className="BlockDualCards" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Discover our partners
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Skincare Partners
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Our trusted skincare partners understand the power of ancient botanics and the latest science. Unwind with a bespoke bathing journey, deep tissue massage, rejuvenating facials and more.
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
                  <img className="Image" src="/images/Atera_web-36.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1530} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Elemis
                </h3>
                <div className="DualCards_description">
                  <p>
                    Elemis is a British skincare brand inspired by the transformative power of nature and the latest biotechnology. Through touch, texture and scent, Elemis products and rituals deliver a holistic sense of wellbeing as well as visible, clinically-proven results.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://elemis.com/uk" target="_blank" rel="noreferrer noopener">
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
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-63.webp" sizes="(min-width: 768px) 50vw, 144.4vw" loading="lazy" decoding="async" width={1667} height={2000} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-28.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1589} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Comfort Zone
                </h3>
                <div className="DualCards_description">
                  <p>
                    Comfort Zone combines botanics with advanced skincare science to awaken your radiance. Through high-performance ingredients, Comfort Zone formulations and treatments support resilient, balanced, younger-looking skin.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://uk.comfortzoneskin.com" target="_blank" rel="noreferrer noopener">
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
          </div>
        </section>
        <section className="BlockTextTrail" data-layout-theme="dark" data-background="--color-brown">
          <div className="BlockTextTrail_wrapper">
            <p className="BlockTextTrail_text BlockTextTrail_text-surtitle">
              memberships
            </p>
            <h2 className="BlockTextTrail_text BlockTextTrail_text-title">
              Become a member
            </h2>
            <div className="BlockTextTrail_text BlockTextTrail_text-description">
              <p>
                Unlock a world of member benefits and discover a sanctuary where wellness is a way of life. Atera membership is your key to feeling balanced, revitalised and glowing every day.
              </p>
            </div>
            <div className="BlockTextTrail_text BlockTextTrail_text-more-description">
              <p>
                Full diagnostic onboarding
                <br />
                Expert coaching
                <br />
                Priority booking
              </p>
            </div>
            <a className="ButtonPrimary BlockTextTrail_button" href="/memberships/">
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
        <section className="BlockFaq" data-layout-theme="dark" data-background="--color-black">
          <div className="BlockFaq_wrapper">
            <h2 className="BlockFaq_title">
              Bathhouse FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1441782130" aria-controls="faq-section-1441782130" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          What is included in bathhouse access?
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
                        Bathhouse access includes the 12m x 8m hydrotherapy pool, ceremonial sauna, Finnish sauna, steam room, cold plunge pool, hot and cold experience showers and the poolside relaxation areas. Hammam and Rhassoul sessions are booked separately unless included in your chosen package.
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
                          What is the recommended order for using the bathhouse facilities?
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
                                                  For the most beneficial experience, begin with heat in the steam room or Finnish sauna, move to the hydrotherapy pool, then take a cold plunge. Rest and hydrate between rounds before repeating the cycle. The Atera team is on hand to guide you through the journey.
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
                        Yes. We recommend booking ahead, particularly for evenings and weekends. Bathhouse sessions, treatments and guided experiences can all be reserved online.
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
                          What should I bring?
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
                        Please bring swimwear. Robes, towels, slippers and spa amenities are provided. We recommend leaving jewellery and valuables at home.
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
                          Can children use the bathhouse?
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
                        Guests aged 14 to 16 may use the spa facilities with a waiver signed by a parent or guardian, during designated time slots between 9-11am and 4-6pm. The bathhouse is otherwise an adult space.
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
                          What is an Aufguss ceremony?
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
                        Aufguss is a guided sauna ritual in which a trained sauna master circulates steam infused with essential oils through the ceremonial sauna, building heat and intensity gradually. Two rituals are offered at Atera: The Discovery, an introductory experience, and a second more intensive ceremony. Sessions are scheduled throughout the week.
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
                          What is the hammam and Rhassoul experience?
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
                        The hammam uses gentle steam to prepare the skin, followed by traditional kessa exfoliation. The Rhassoul is a dedicated ritual space where mineral-rich Moroccan clay is applied to detoxify and nourish. Both can be booked as part of a guided thermal journey or as a standalone self-guided experience.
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
