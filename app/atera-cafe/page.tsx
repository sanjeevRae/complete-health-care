import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Nourishing Food & Drinks in Glasgow | atera Caf\u00e9",
  description: "Take time to nourish body and mind at atera caf\u00e9, with seasonal menus, naturally sweet treats and carefully crafted drinks. View menu.",
};

export default function Page() {
  return (
    <>
      <div className="PageCafe">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Mediterranean food from dawn to dusk
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-7.webp" sizes="max(100vw, 140vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1429} draggable={false} alt="Mediterranean food from dawn to dusk" />
            </figure>
          </div>
        </section>
        <section className="BlockTextCenter" data-layout-theme="light" data-background="--color-white">
          <div className="TextCenter TextCenter-light">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-large">
              <h2 className="TextCenter_text TextCenter_text-title">
                Atera Café
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Our plant-forward nutritional menus balance simplicity, honesty and indulgence. Inspired by Mediterranean wellness and created from seasonal Scottish ingredients, we serve fresh salads and sharing platters alongside irresistible sweet treats, Italian coffee and carefully-selected wines.
                </p>
              </div>
              <div className="TextCenter_text TextCenter_text-more-description">
                <p>
                  Open 9 AM - 7 PM daily
                  <br />
                  No reservations required
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="light" data-background="--color-white">
          <div className="Accordions" data-animation-in="previous" data-animation-out="next" style={{"--accordions-length":"4"} as React.CSSProperties}>
            <div className="Accordions_wrapper">
              <div className="AccordionList">
                <ul className="AccordionList_list">
                  <li className="AccordionList_item">
                    <article className="AccordionItem">
                      <h3 className="AccordionItem_title">
                        <button className="AccordionItem_button" id="accordion-1618830283" aria-controls="accordion-section-1618830283" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              Food philosophy
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1618830283" aria-labelledby="accordion-1618830283" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            Wellness shouldn’t feel like deprivation. You can eat well and with pleasure and still support your health goals. Atera Café caters for every dietary preference from plant-based to high-protein and performance nutrition, with a wide range of delicious and satisfying food and drink options.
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
                        <button className="AccordionItem_button" id="accordion-1949645373" aria-controls="accordion-section-1949645373" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              Atera’s ingredients
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1949645373" aria-labelledby="accordion-1949645373" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            Enjoy a cuisine that feels both international and local thanks to a blend of Mediterranean cooking traditions and high-quality Scottish ingredients.
                          </p>
                          <ul>
                            <li>
                              Scottish salmon and seafood
                            </li>
                            <li>
                              Heritage vegetables and greens
                            </li>
                            <li>
                              Artisan cheeses
                            </li>
                            <li>
                              Local dairy and plant-based alternatives
                            </li>
                            <li>
                              Seasonal fruits and berries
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
                        <button className="AccordionItem_button" id="accordion-1480552488" aria-controls="accordion-section-1480552488" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              An evolving food offer
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-1480552488" aria-labelledby="accordion-1480552488" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            <em>
                              Dawn
                            </em>
                          </p>
                          <ul>
                            <li>
                              Light Mediterranean pastries and bakes (e.g. olive oil citrus loaf, pistachio and orange cake, almond biscotti)
                            </li>
                            <li>
                              Mediterranean Yogurt Bowl (greek yogurt / toasted granola / figs / honey / pistachio)
                            </li>
                            <li>
                              Fresh fruit and superfood platters
                            </li>
                          </ul>
                          <p>
                            <em>
                              Noon and Dusk
                            </em>
                          </p>
                          <ul>
                            <li>
                              Mediterranean Sharing Plates (e.g. Scottish cheeses, Mediterranean antipasti and courgetti salad)
                            </li>
                            <li>
                              Light bar bites (e.g. grille peppers and smoked almonds; Kalamata olives; Mozzarella pearls, grilled courgettes and walnuts
                            </li>
                            <li>
                              Plant-forward goodness bowls packed with healthy fats with optional protein add-ons
                              <span className="Apple-converted-space"></span>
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
                        <button className="AccordionItem_button" id="accordion-789147070" aria-controls="accordion-section-789147070" aria-expanded="false">
                          <span className="AccordionItem_label">
                            <span>
                              Sustainability and Respect for Nature
                            </span>
                          </span>
                          <span className="AccordionItem_icon" aria-hidden="true">
                            <span></span>
                          </span>
                        </button>
                      </h3>
                      <div className="AccordionItem_content" id="accordion-section-789147070" aria-labelledby="accordion-789147070" aria-hidden="true" role="region">
                        <div className="AccordionItem_content-wrapper">
                          <p>
                            Wellbeing isn’t just about the individual – it’s also about respecting our environment. Atera strives to cultivate a sense of corporate and collective environmental responsibility through:
                          </p>
                          <ul>
                            <li>
                              Seasonal menus
                            </li>
                            <li>
                              Local sourcing
                              <span className="Apple-converted-space"></span>
                            </li>
                            <li>
                              Reduced food waste
                            </li>
                            <li>
                              Plant-forward dishes
                            </li>
                            <li>
                              Sustainable seafood sourcing
                            </li>
                            <li>
                              <span className="Apple-converted-space">
                                F
                              </span>
                              iltered, locally sourced water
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
                      <img className="Image" src="/images/Atera_web-10.webp" sizes="(min-width: 768px) max(50vw, 79.7vh), max(100vw, 79.7vh)" loading="lazy" decoding="async" width={1594} height={2000} draggable={false} alt="Food philosophy" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-9.webp" sizes="(min-width: 768px) max(50vw, 77.1vh), max(100vw, 77.1vh)" loading="lazy" decoding="async" width={1541} height={2000} draggable={false} alt="Atera\u2019s ingredients" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-8.webp" sizes="(min-width: 768px) max(50vw, 71.1vh), max(100vw, 71.1vh)" loading="lazy" decoding="async" width={1422} height={2000} draggable={false} alt="An evolving food offer" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-16.webp" sizes="(min-width: 768px) max(50vw, 79.9vh), max(100vw, 79.9vh)" loading="lazy" decoding="async" width={1598} height={2000} draggable={false} alt="Sustainability and Respect for Nature" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Food philosophy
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
                        Atera’s ingredients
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
                        An evolving food offer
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
                        Sustainability and Respect for Nature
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
      </div>
    </>
  );
}
