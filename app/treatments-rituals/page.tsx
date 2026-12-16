import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Luxury Spa & Wellness Treatments in Glasgow | atera",
  description: "Discover luxury spa treatments and wellness rituals at atera in Glasgow. Experience bespoke facials, massages & restorative therapies designed to relax & renew.",
};

export default function Page() {
  return (
    <>
      <div className="PageTreatments">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Treatments and rituals
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-19.webp" sizes="max(100vw, 146.5vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1365} draggable={false} alt="Treatments and rituals" />
            </figure>
          </div>
        </section>
        <section className="BlockDownload" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Atera
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Explore our treatments collection
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  With our highly-trained therapists and premium skincare partners, you can relax: you're in capable hands. Your treatment begins with a consultation. Bathhouse access can be added to an eligible treatment booking or enjoyed as part of a spa-day package.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="BlockMediaCard" data-layout-theme="light" data-background="--color-white">
          <div className="BlockMediaCard_wrapper">
            <figure className="BlockMediaCard_media">
              <img className="Image" src="/images/Atera_web-44.webp" sizes="(min-width: 768px) 30.9vw, 91.3vw" loading="lazy" decoding="async" width={1780} height={2000} draggable={false} alt="Back, Face & Scalp Massage with Himalayan Salt" />
            </figure>
            <p className="BlockMediaCard_text BlockMediaCard_text-surtitle">
              Atera's favourite
            </p>
            <h2 className="BlockMediaCard_text BlockMediaCard_text-title">
              Back, Face & Scalp Massage with Himalayan Salt
            </h2>
            <div className="BlockMediaCard_text BlockMediaCard_text-description">
              <p>
                A deeply calming, full-sensory experience beginning with a Tranquillity Ritual, followed by a personalised facial and signature back massage using Tranquillity Aromatherapy Oil from Comfort Zone with warm Himalayan salt stones. Leaves skin radiant, body restored and a profound sense of calm and wellbeing.
              </p>
            </div>
            <a className="ButtonPrimary BlockMediaCard_button" href="https://aterabathhouseandspa.try.be/items/6a6749856ab5118626078410/comfort-zone-atera-signature-ritual-80-min" target="_blank" rel="noreferrer noopener">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Book now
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
                              Signature experiences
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
                              Atera Signature Ritual by Comfort Zone:
                            </b>
                          </p>
                          <ul>
                            <li>
                              A deeply calming, full-sensory ritual combining a personalised facial and signature back massage with Comfort Zone Tranquillity Aromatherapy Oil and warm Himalayan salt stones.
                            </li>
                          </ul>
                          <p>
                            <b>
                              Atera Stretch Ritual by Comfort Zone:
                            </b>
                          </p>
                          <ul>
                            <li>
                              A fully or semi-clothed ritual combining guided breathwork, assisted stretching and gentle joint mobilisation, inspired by Thai stretching techniques and mindful movement, leaving both body and mind feeling lighter, calmer and rebalanced.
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
                              Facials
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
                              ELEMIS Expert™ Touch Facials
                            </strong>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Nourish: A triple-cleanse facial using superfood-infused oils to leave skin nourished, rebalanced and radiant.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Reveal: Patented Tri-Enzyme technology minimises pores and uneven skin texture for visibly resurfaced, glowing skin.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Renew: Clinically proven formulas and skin-lifting massage techniques to reduce fine lines and restore firmness after just one treatment.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Define: Intelligent skincare delivering transformative results for energised, sculpted-looking skin.
                              </p>
                            </li>
                          </ul>
                          <p>
                            <strong>
                              Comfort Zone Advanced Facials
                            </strong>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Sublime Skin Pro-Lift: An intensive facial for thinning, lined skin with loss of elasticity. Kobido massage and a replumping peel-off mask deliver an instant filler effect, leaving skin firmer and lifted.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Skin Regimen Lx Longevity Collagen: Targets visible signs of premature ageing with immediate results, delivering instant firmness, improved hydration and younger-looking skin.
                              </p>
                            </li>
                          </ul>
                          <p dir="ltr">
                            <b>
                              Targeted Skin Solutions
                            </b>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Luminant Brightening: Corrects dark spots, hyperpigmentation and uneven tone. Suitable for all skin types including during pregnancy.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Hydra Glow: Profound hydration and immediate radiance for a healthy, dewy complexion.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Remedy Soothing: Soothes discomfort, strengthens the skin’s defence and promotes resilience in sensitive skin.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Renight: Restores and replenishes skin damaged by sun, pollution and ageing.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Skin Regimen Lx Longevity Detox: Detoxifies, firms and lifts skin against pollution, impurities and early signs of ageing.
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
                              Massage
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
                              ELEMIS Massage
                            </strong>
                          </p>
                          <ul>
                            <li>
                              <p dir="ltr">
                                Deep Tissue Tension-Ease: A full-body massage tailored to ease tension and target deep-seated muscle knots, leaving you renewed, grounded and focused.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Hot Stone: Heated volcanic stones and warm Frangipani Monoi Body Oil soothe a tired mind and relieve aching muscles.
                              </p>
                            </li>
                            <li>
                              <p dir="ltr">
                                Absolute Face & Body Ritual: A fully tailored experience combining your choice of facial and body treatments. Choose your own combination or let your therapist prescribe the perfect ritual from head to toe.
                              </p>
                            </li>
                          </ul>
                          <p>
                            <b>
                              Comfort Zone Massage & Wellness
                            </b>
                          </p>
                          <ul>
                            <li dir="ltr">
                              Tranquillity™ Pro-Sleep: An Ayurvedic-inspired ritual using sound, essential oils and unique massage techniques to induce deep calm, emotional balance and restful sleep.
                            </li>
                            <li dir="ltr">
                              Aromasoul Elements: A bespoke aromatherapy massage beginning with a sensory oil selection inspired by the ancient cultures of the Orient, Arabia, India or the Mediterranean.
                            </li>
                            <li dir="ltr">
                              Gua Sha Mud: Traditional Chinese Medicine techniques combined with Gua Sha stones and thermal mud to tone, sculpt and revitalise.
                            </li>
                            <li dir="ltr">
                              Himalayan Salt: Warmed Himalayan salt stones ease muscle aches, alleviate tension and leave skin soft, nourished and toned.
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
                              Body Treatments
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
                              Body Rituals
                            </strong>
                          </p>
                          <ul>
                            <li dir="ltr">
                              Aromasoul Ritual: Deep exfoliation followed by a bespoke aromatherapy massage inspired by the ancient cultures of the Orient, Arabia, India or the Mediterranean, finished with a firming, hydrating body envelopment.
                            </li>
                            <li dir="ltr">
                              Magnesium Salt Ritual – New!
                            </li>
                          </ul>
                          <p dir="ltr">
                            <strong>
                              Body Scrubs & Wraps
                            </strong>
                          </p>
                          <ul>
                            <li dir="ltr">
                              Body Glow Scrub: Exfoliation to remove dead skin cells, improve circulation and soften the skin, finished with a nourishing body cream.
                            </li>
                            <li dir="ltr">
                              Regenerative Body Renewal Ritual: Deep exfoliation, a nutritional body mask and scalp massage, completed with antioxidant-rich oil for skin elasticity, tone and nourishment.
                            </li>
                          </ul>
                          <p dir="ltr">
                            <strong>
                              Pregnancy Massage
                            </strong>
                          </p>
                          <ul>
                            <li dir="ltr">
                              New Life New Mum: A gentle, specialised massage for expectant and new mothers, relieving backache and swelling, improving circulation and providing deep relaxation.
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
                      <img className="Image" src="/images/Atera_web-63.webp" sizes="(min-width: 768px) max(50vw, 83.4vh), max(100vw, 83.4vh)" loading="lazy" decoding="async" width={1667} height={2000} draggable={false} alt="Signature experiences" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-36.webp" sizes="(min-width: 768px) max(50vw, 76.5vh), max(100vw, 76.5vh)" loading="lazy" decoding="async" width={1530} height={2000} draggable={false} alt="Facials" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-47.webp" sizes="(min-width: 768px) max(50vw, 82.8vh), max(100vw, 82.8vh)" loading="lazy" decoding="async" width={1656} height={2000} draggable={false} alt="Massage" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-41.webp" sizes="(min-width: 768px) max(50vw, 77.7vh), max(100vw, 77.7vh)" loading="lazy" decoding="async" width={1553} height={2000} draggable={false} alt="Body Treatments" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Signature experiences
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
                        Facials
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
                        Massage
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
                        Body Treatments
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
                Thermal experiences
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Signature bathing and thermal experiences
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  General bathhouse access includes the hydrotherapy pool and thermal suite. Hammam and Rhassoul sessions are booked separately unless expressly included in your chosen experience. Move gradually between warmth, cooling and rest, following guidance from the Atera team.
                </p>
              </div>
            </div>
          </div>
          <div className="DualCards">
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-18.webp" sizes="(min-width: 768px) 50vw, 145.4vw" loading="lazy" decoding="async" width={1679} height={2000} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-26.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1746} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Atera Mediterranean Thermal Journey
                </h3>
                <div className="DualCards_description">
                  <p>
                    Inspired by ancient Mediterranean bathing traditions, the Atera Mediterranean Bathing Ritual is a signature thermal journey designed to purify the body, stimulate circulation and restore balance. Moving through a sequence of heat, steam, mineral-rich mud and sensory water experiences, this immersive ritual encourages circulation, supports detoxification, and prepares the body for deeper relaxation.
                  </p>
                </div>
              </div>
            </article>
            <article className="DualCards_item">
              <figure className="DualCards_background" style={{"--background-opacity":"1"} as React.CSSProperties}>
                <img className="Image" src="/images/Atera_web-37.webp" sizes="(min-width: 768px) 50vw, 142.6vw" loading="lazy" decoding="async" width={1648} height={2000} draggable={false} alt="Atera Spa" />
              </figure>
              <div className="DualCards_content">
                <figure className="DualCards_media">
                  <img className="Image" src="/images/Atera_web-33.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1725} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Full Thermal Journey
                </h3>
                <div className="DualCards_description">
                  <p>
                    A complete purification ritual moving through traditional hammam cleansing and kessa exfoliation, mineral-rich Rhassoul clay, ceremonial sauna and cold plunge to stimulate circulation, release tension and restore balance. Also available as a private experience for up to 10 guests.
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
                Bathhouse Ritual
              </p>
              <h2 className="TextMedia_title">
                The Hammam Journey
              </h2>
              <div className="TextMedia_content">
                <p>
                  Inspired by centuries of Mediterranean bathing traditions, this signature experience invites you to journey through a sequence of restorative spaces:
                </p>
                <div>
                  <div role="feed" aria-label="Chat messages" aria-describedby="_r_1pc_">
                    <div tabIndex={0} role="article" aria-setsize={410} aria-posinset={410} aria-label="Message 410 of 410">
                      <ul>
                        <li dir="ltr">
                          Begin with gentle steam in the hammam, then use your kessa glove to exfoliate and reveal smooth, radiant skin.
                        </li>
                        <li dir="ltr">
                          Continue into the Rhassoul Ritual Space, where you apply mineral-rich thermal mud to leave your skin feeling soft and refreshed.
                        </li>
                        <li dir="ltr">
                          Complete your journey beneath the Experience Showers.
                        </li>
                      </ul>
                      <p>
                        Your ritual includes a personal kessa glove, yours to keep.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book a visit
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-39.webp" sizes="(min-width: 768px) max(50vw, 90vh), 155.8vw" loading="lazy" decoding="async" width={1799} height={2000} draggable={false} alt="The Hammam Journey" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                Thermal Experience
              </p>
              <h2 className="TextMedia_title">
                Aufguss
              </h2>
              <div className="TextMedia_content">
                <p dir="ltr">
                  Aufguss is a Scandinavian sauna ritual combining thermotherapy and aromatherapy, led by a trained sauna master who melts essential oil-infused snowballs over the stones and circulates waves of scented steam through the space.
                </p>
                <p dir="ltr">
                  Two rituals are offered at Atera:
                </p>
                <ul>
                  <li dir="ltr">
                    The Discovery: an introductory ceremony, gently awakening the senses through music, aromatic oils and flowing steam.
                  </li>
                  <li dir="ltr">
                    The Meditative: the fuller expression of the ritual. Ice spheres melt slowly over hot stones as the meister choreographs sweeping towel movements, building waves of warmth and scent.
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Discover at Atera
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-35.webp" sizes="(min-width: 768px) max(50vw, 84.2vh), 145.8vw" loading="lazy" decoding="async" width={1684} height={2000} draggable={false} alt="Aufguss" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row-reverse">
            <div className="TextMedia_wrapper">
              <h2 className="TextMedia_title">
                Spa Days
              </h2>
              <div className="TextMedia_content">
                <p dir="ltr">
                  Spend a little longer beneath the city. Atera spa days bring together thermal bathing, personalised treatments and Mediterranean-inspired food in one unhurried experience.
                </p>
                <p dir="ltr">
                  Each package is built around how you want to feel: restored, radiant or simply still.
                </p>
                <ul dir="ltr">
                  <li>
                    Thermal bathhouse access included
                  </li>
                  <li>
                    Choice of Comfort Zone or ELEMIS journeys
                  </li>
                  <li>
                    Lunch in atera Café included
                  </li>
                  <li>
                    Treatment time from 50 to 100 minutes
                  </li>
                  <li>
                    Available for individuals and couples
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book your spa day
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-12.webp" sizes="(min-width: 768px) max(50vw, 156.1vh), 270.2vw" loading="lazy" decoding="async" width={2000} height={1281} draggable={false} alt="Spa Days" />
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
                  <img className="Image" src="/images/Atera_web-28.webp" sizes="27.8vw" loading="lazy" decoding="async" width={1589} height={2000} draggable={false} alt="Atera Spa" />
                </figure>
                <h3 className="DualCards_title">
                  Elemis
                </h3>
                <div className="DualCards_description">
                  <p>
                    ELEMIS’ name is synonymous with luxury. By harnessing the power of natural ingredients  with cutting-edge science, ELEMIS treatments and products deliver exceptional results alongside a profound sense of emotional equilibrium.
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
                    Comfort Zone skincare solutions restore skin’s natural vitality through evidence-backed formulas. Plump, smooth, hydrate and brighten a fatigued complexion with carefully-developed treatments tailored to individual skin concerns.
                  </p>
                </div>
                <a className="ButtonPrimary DualCards_button" href="https://uk.comfortzoneskin.com/" target="_blank" rel="noreferrer noopener">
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
                          What treatments are available at Atera?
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
                        Atera offers a full menu of facials, massages, body treatments and bathing rituals, delivered by experienced therapists using
                        <a href="https://elemis.com/uk" target="_blank" rel="noopener">
                          ELEMIS
                        </a>
                        and
                        <a href="https://uk.comfortzoneskin.com/" target="_blank" rel="noopener">
                          Comfort Zone
                        </a>
                        products.
                      </p>
                      <p dir="ltr">
                        Treatments include deep tissue and hot stone massage, results-driven facials, body scrubs, wraps and pregnancy massage.
                      </p>
                      <p dir="ltr">
                        The full menu is available
                        <a href="https://aterabathhouseandspa.try.be/" target="_blank" rel="noopener">
                          online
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
                          Which skincare brands does Atera use?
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
                        Atera partners with ELEMIS and Comfort Zone:
                      </p>
                      <ul>
                        <li dir="ltr">
                          <a href="https://elemis.com/uk" target="_blank" rel="noopener">
                            ELEMIS
                          </a>
                          combines professional spa expertise with skincare informed by science and nature.
                        </li>
                        <li dir="ltr">
                          <a href="https://uk.comfortzoneskin.com/" target="_blank" rel="noopener">
                            Comfort Zone
                          </a>
                          is rooted in Italy and focuses on skin vitality, comfort and balance through high-performance, sustainably developed formulations.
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
                        Yes. Advance booking is recommended to secure your preferred time, particularly for evenings and weekends. Treatments can be booked
                        <a href="https://aterabathhouseandspa.try.be/" target="_blank" rel="noopener">
                          online
                        </a>
                        or by contacting spa reception.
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
                          Are treatments available during pregnancy?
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
                        Yes. Atera offers a specialist pregnancy massage suitable during and after pregnancy. Please inform the team when booking and advise your therapist of any health concerns during your consultation.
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
                                            Arrive hydrated and avoid a heavy meal immediately beforehand. Let your therapist know about any injuries, allergies, medication or health concerns before your session begins. Please provide 24 hours’ notice if you need to cancel, as late cancellations and no-shows incur a 100% charge.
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
