import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "High Performance Gym with Fitness Classes in Glasgow | atera",
  description: "Train smarter at atera's high performance gym in Glasgow. Discover expert-led fitness classes, yoga, Reformer Pilates, personal training and more.",
};

export default function Page() {
  return (
    <>
      <div className="PageFitness">
        <section className="BlockHero" data-layout-theme="dark">
          <div className="BlockHero_wrapper">
            <div className="BlockHero_content">
              <h1 className="BlockHero_title">
                Atera Fitness
              </h1>
            </div>
            <figure className="BlockHero_background" style={{"--media-opacity":"0.9"} as React.CSSProperties}>
              <img className="Image" src="/images/Atera_web-3.webp" sizes="max(100vw, 140vh)" loading="eager" decoding="async" fetchPriority="high" width={2000} height={1429} draggable={false} alt="Atera Fitness" />
            </figure>
          </div>
        </section>
        <section className="BlockTextSteps" data-layout-theme="light" data-background="--color-white">
          <div className="BlockTextSteps_wrapper">
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                Atera offers personalised coaching and data-driven programmes with a focus on holistic wellbeing to balance body and mind.
              </p>
            </article>
            <article className="BlockTextSteps_item">
              <p className="BlockTextSteps_text BlockTextSteps_text-description">
                From high-intensity cardio classes to reformer Pilates, Atera’s offering challenges your body and restores mental calm leading to tangible outcomes.
              </p>
              <p className="BlockTextSteps_text BlockTextSteps_text-more-description">
                Monday to Friday: 7 am - 9 am
                <br />
                Saturday & Sunday: 8 am - 8 am
              </p>
            </article>
            <div className="BlockTextSteps_item" aria-hidden="true"></div>
          </div>
        </section>
        <section className="BlockAccordions" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-large TextCenter_wrapper-spacing-small">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Fitness
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Three Zone Concept
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Our three-zone approach ensures that there’s something for every body (and mind) at Atera. Expect state-of-the-art Technogym equipment with the latest diagnostic assessment technology as well as expert trainers and an intimate, supportive fitness community.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book a class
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
                              Zone 1: The Performance Gym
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
                            The Performance Gym zone is delivered through Technogym’s premium Artis cardio and resistance equipment range and powered by exclusive diagnostic technology. Discover an intelligent training experience informed by your personal data and wellbeing goals.
                            <span className="Apple-converted-space"></span>
                          </p>
                          <p>
                            <em>
                              Features
                            </em>
                          </p>
                          <ul>
                            <li>
                              Technogym Checkup diagnostic station provides comprehensive initial assessments and tailored fitness programmes
                            </li>
                            <li>
                              Premium Artis cardio equipment (treadmills, bikes and cross trainers)
                            </li>
                            <li>
                              Technogym Artis resistance machines with biomechanical precision
                            </li>
                            <li>
                              Artis luxury dumbbells and kettle bells
                            </li>
                            <li>
                              Connected digital consoles with personalised programming
                            </li>
                            <li>
                              Seamless technological integration for tracking individual progress across different machines and areas
                            </li>
                            <li>
                              Facilitates independent training as well as instructor-led classes and PT-coached sessions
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
                              Zone 2: Functional Performance Space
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
                            The functional zone is where gains are made. Featuring Technogym power racks and Skill Line equipment, this is a space for building physical strength and mental fortitude.
                          </p>
                          <p>
                            <em>
                              Equipment
                            </em>
                          </p>
                          <ul>
                            <li>
                              Cutting-edge functional racks from Technogym
                            </li>
                            <li>
                              Performance equipment from Technogym’s market-leading Skill Line range
                            </li>
                            <li>
                              SkillX training stations
                            </li>
                            <li>
                              Free weights and competition-standard dumbbells
                            </li>
                            <li>
                              Kettlebells and resistance tools
                            </li>
                            <li>
                              Mobility and functional conditioning equipment including bands and weighted balls
                            </li>
                            <li></li>
                          </ul>
                          <p>
                            <em>
                              Ethos
                            </em>
                          </p>
                          <ul>
                            <li>
                              Expert-led coaching and individual PT attention
                            </li>
                            <li>
                              Small-group sessions in an exclusive environment with high-end equipment and restricted numbers
                            </li>
                            <li>
                              Focus on technique, consistency and holistic goals
                            </li>
                            <li>
                              Intelligent tracking for measurable progress and outcomes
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
                              Zone 3: Pilates Reformer & Movement Studio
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
                            Our calm studio hosts a range of classes and sessions allowing for mindful movement, flexibility training and core strength development. Recover from intensive performance-based sessions and return to a state of balance.
                            <span className="Apple-converted-space"></span>
                          </p>
                          <p>
                            <em>
                              Features
                            </em>
                          </p>
                          <ul>
                            <li>
                              Spacious, with an industrial aesthetic
                            </li>
                            <li>
                              Premium Pilates reformer machines
                            </li>
                            <li>
                              Instructor-led movement and flexibility-based classes
                              <span className="Apple-converted-space"></span>
                            </li>
                            <li>
                              Small-group sessions to ensure individual attention
                            </li>
                            <li>
                              Private reformer training available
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
                      <img className="Image" src="/images/Atera_web-4.webp" sizes="(min-width: 768px) max(50vw, 81.8vh), max(100vw, 81.8vh)" loading="lazy" decoding="async" width={1635} height={2000} draggable={false} alt="Zone 1: The Performance Gym" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-48.webp" sizes="(min-width: 768px) max(50vw, 84.8vh), max(100vw, 84.8vh)" loading="lazy" decoding="async" width={1695} height={2000} draggable={false} alt="Zone 2: Functional Performance Space" />
                    </figure>
                  </li>
                  <li className="AccordionCarousel_item">
                    <figure className="AccordionCarousel_media">
                      <img className="Image" src="/images/Atera_web-53.webp" sizes="(min-width: 768px) max(50vw, 80.6vh), max(100vw, 80.6vh)" loading="lazy" decoding="async" width={1612} height={2000} draggable={false} alt="Zone 3: Pilates Reformer & Movement Studio" />
                    </figure>
                  </li>
                </ul>
                <ul className="AccordionCarousel_navigation">
                  <li>
                    <button className="AccordionCarousel_button" data-index="0" aria-disabled="true">
                      <span className="AccordionCarousel_buttonLabel">
                        Zone 1: The Performance Gym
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
                        Zone 2: Functional Performance Space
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
                        Zone 3: Pilates Reformer & Movement Studio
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
                Performance
              </p>
              <h2 className="TextMedia_title">
                Performance Assessment and Personalisation
              </h2>
              <div className="TextMedia_content">
                <p>
                  When you want results, precision is everything. With Technogym’s Checkup technology, Atera members undergo a comprehensive, personalised and precise performance evaluation. This includes:
                </p>
                <ul>
                  <li>
                    Mobility and joint function
                  </li>
                  <li>
                    Balance and stability data
                  </li>
                  <li>
                    Strength levels
                  </li>
                  <li>
                    Body composition
                  </li>
                  <li>
                    Functional capacity
                  </li>
                </ul>
                <p>
                  Post-evaluation, Checkup will provide your Wellness Age and individual training programme, giving you a data-informed wellness pathway comprising:
                </p>
                <ul>
                  <li>
                    1:1 personal training recommendations
                  </li>
                  <li>
                    A suggested programme of small-group, instructor-led classes
                  </li>
                  <li>
                    An individual SkillX class schedule
                  </li>
                  <li>
                    Advice on reformer and mobility sessions
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Book a session
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-52.webp" sizes="(min-width: 768px) max(50vw, 78.8vh), 136.4vw" loading="lazy" decoding="async" width={1575} height={2000} draggable={false} alt="Performance Assessment and Personalisation" />
            </figure>
          </article>
          <article className="TextMedia TextMedia-row">
            <div className="TextMedia_wrapper">
              <p className="TextMedia_surtitle">
                Coaching
              </p>
              <h2 className="TextMedia_title">
                Atera’s coaching philosophy
              </h2>
              <div className="TextMedia_content">
                <p>
                  Our fitness philosophy centres on expert-led coaching to aid accountability, consistency and measurable results for body and mind.
                </p>
                <ul>
                  <li>
                    Bookable 1:1 personal training slots
                  </li>
                  <li>
                    Small-group trainer-led sessions
                  </li>
                  <li>
                    Structured SkillX class timetable
                  </li>
                  <li>
                    Initial fitness evaluation using Technogym Checkup
                    <span className="Apple-converted-space"></span>
                  </li>
                  <li>
                    Regular reassessment and progressive programming using Technogym Diagnostic
                  </li>
                </ul>
              </div>
              <a className="ButtonPrimary TextMedia_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Begin your journey
                    </span>
                  </div>
                  <div className="ButtonPrimary_border" aria-hidden="true"></div>
                </div>
              </a>
            </div>
            <figure className="TextMedia_media">
              <img className="Image" src="/images/Atera_web-51.webp" sizes="(min-width: 768px) max(50vw, 75vh), 129.8vw" loading="lazy" decoding="async" width={1500} height={2000} draggable={false} alt="Atera\u2019s coaching philosophy" />
            </figure>
          </article>
        </section>
        <section className="BlockTextList" data-layout-theme="dark" data-background="--color-black">
          <div className="TextCenter TextCenter-dark">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-none">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Why join Atera?
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                The Atera Fitness difference
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  A high-performance environment without the intimidation. At Atera, we lead with wellness-led programming supported by elite equipment and precision diagnostics at the heart of everything we do.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      Begin your journey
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
                Data-driven
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                No more 'one-size-fits-all' programmes. We use the latest diagnostic and monitoring technology from Technogym to create your personalised training schedule.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                02
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Expert-led
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                From qualified personal trainers to elite digital offerings, we only work with the best. Expect expert knowledge, top-tier motivation and total accountability.
              </p>
            </li>
            <li className="BlockTextList_item">
              <div className="BlockTextList_text BlockTextList_text-number">
                03
              </div>
              <h3 className="BlockTextList_text BlockTextList_text-title">
                Powered by community
              </h3>
              <p className="BlockTextList_text BlockTextList_text-description">
                We limit member numbers to preserve Atera's focused studio environment. Feel motivated - but never overwhelmed - by our dedicated and discerning fitness community.
              </p>
            </li>
          </ul>
        </section>
        <section className="BlockEvents" data-layout-theme="light" data-background="--color-white">
          <div className="TextCenter TextCenter-light">
            <div className="TextCenter_wrapper TextCenter_wrapper-small TextCenter_wrapper-spacing-none">
              <p className="TextCenter_text TextCenter_text-surtitle">
                Calendar
              </p>
              <h2 className="TextCenter_text TextCenter_text-title">
                Atera Classes
              </h2>
              <div className="TextCenter_text TextCenter_text-description">
                <p>
                  Our studio classes are led by expert instructors in supportive, small-group settings. Sessions are results-driven with a focus on holistic, longer-term wellbeing. From high-energy circuits in our classic gym to Pilates in the studio, experience a training session made for you today.
                </p>
              </div>
              <a className="ButtonPrimary TextCenter_button" href="https://aterabathhouseandspa.try.be" target="_blank" rel="noreferrer noopener">
                <div className="ButtonPrimary_wrapper">
                  <div className="ButtonPrimary_label">
                    <span>
                      See all classes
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
                    <img className="Image" src="/images/Atera_web-50.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1568} height={2000} draggable={false} alt="Lift 45" />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      Lift 45
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        A 45-minute full-body strength workout combining free weights and fixed resistance machines. Each session targets all major muscle groups through controlled, progressive exercises. Expect a focused, energising workout designed to build strength, improve technique and boost confidence. Suitable for all fitness levels, with exercises adapted to individual ability.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://aterabathhouseandspa.try.be/items/6a842b7e9eeb0f8de20e1e7e/lift-45" target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            See class schedule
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
                    <img className="Image" src="/images/Atera_web-58.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1602} height={2000} draggable={false} alt="Ashtanga Yoga" />
                  </figure>
                  <div className="EventItem_content EventItem_content-odd">
                    <h3 className="EventItem_text EventItem_text-title">
                      Ashtanga Yoga
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        A dynamic and structured practice combining breath, movement and traditional yoga postures. Classes follow a flowing sequence designed to build strength, flexibility, balance and stamina. Expect a focused, energising practice that challenges both body and mind. Suitable for those looking to develop a consistent and progressive yoga practice.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://aterabathhouseandspa.try.be/items/6a842c6ba8128544290d277d/ashtanga-yoga" target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            See class schedule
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
                    <img className="Image" src="/images/Atera_web-57.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1689} height={2000} draggable={false} alt="Hatha yoga" />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      Hatha yoga
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        A balanced practice combining mindful movement, breathwork and traditional yoga postures. Classes focus on strength, flexibility and body awareness through controlled, purposeful movement. Expect a slower-paced practice that encourages focus and a deeper connection between body and breath. Suitable for all levels.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://aterabathhouseandspa.try.be/items/6a8428e301d662b46e08d12a/hatha-yoga" target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            See class schedule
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
                    <img className="Image" src="/images/Atera_web-55.webp" sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" decoding="async" width={1585} height={2000} draggable={false} alt="Mobility Flow" />
                  </figure>
                  <div className="EventItem_content EventItem_content-odd">
                    <h3 className="EventItem_text EventItem_text-title">
                      Mobility Flow
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        A fluid, full-body class designed to improve flexibility, joint mobility and ease of movement. Each session combines controlled movement, stretching and mindful breathing to release tension and improve range of motion. Expect a gentle yet purposeful flow that leaves you feeling more open, balanced and mobile. Suitable for all levels.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://aterabathhouseandspa.try.be/items/6a8429df50c73aa640004f5c/mobility-flow" target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            See class schedule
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
                    <img className="Image" src="/images/Atera_web-5.webp" sizes="(min-width: 768px) 58.4vw, 143.6vw" loading="lazy" decoding="async" width={2000} height={1429} draggable={false} alt="Reformer Pilates" />
                  </figure>
                  <div className="EventItem_content EventItem_content-even">
                    <h3 className="EventItem_text EventItem_text-title">
                      Reformer Pilates
                    </h3>
                    <div className="EventItem_text EventItem_text-description">
                      <p>
                        A dynamic, low-impact workout designed to build strength, improve mobility and enhance body awareness through controlled movement. Using the Reformer machine and adjustable resistance, each session focuses on core strength, stability, posture and flexibility. Suitable for all abilities. Expect focused movement, mindful breathing and a stronger connection between body and mind.
                      </p>
                    </div>
                    <a className="ButtonPrimary EventItem_button" href="https://aterabathhouseandspa.try.be/items/6a84212ee5c49cd89c0cbfc7/reformer-pilates" target="_blank" rel="noreferrer noopener">
                      <div className="ButtonPrimary_wrapper">
                        <div className="ButtonPrimary_label">
                          <span>
                            See class schedule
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
              Become a member
            </h2>
            <div className="BlockTextTrail_text BlockTextTrail_text-description">
              <p>
                With an Atera membership, enjoy exceptional facilities and become part of an elite wellness community. Unleash your inner glow today.
              </p>
            </div>
            <div className="BlockTextTrail_text BlockTextTrail_text-more-description">
              <p>
                full access to the fitness studio
                <br />
                diagnostic onboarding
                <br />
                expert coaching
              </p>
            </div>
            <a className="ButtonPrimary BlockTextTrail_button" href="/memberships/">
              <div className="ButtonPrimary_wrapper">
                <div className="ButtonPrimary_label">
                  <span>
                    Explore memberships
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
              Gym FAQ
            </h2>
            <ul className="FaqList">
              <li className="FaqList_item">
                <article className="FaqItem">
                  <h3 className="FaqItem_title">
                    <button className="FaqItem_button" id="faq-1782633938" aria-controls="faq-section-1782633938" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          What fitness facilities does Atera have?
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
                        Atera Fitness has three zones:
                      </p>
                      <ul>
                        <li dir="ltr">
                          Performance Gym with Technogym Artis cardio and resistance equipment,
                        </li>
                        <li dir="ltr">
                          Functional Performance Space for classes and small-group PT, and
                        </li>
                        <li dir="ltr">
                          Pilates Reformer and Movement Studio.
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
                          What classes are available?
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
                        Classes include Ashtanga Yoga, Hatha Yoga, Lift 45, Mobility Flow and Reformer Pilates. The full class timetable is available to view and book
                        <a href="https://aterabathhouseandspa.try.be" target="_blank" rel="noopener">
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
                    <button className="FaqItem_button" id="faq-2051192159" aria-controls="faq-section-2051192159" aria-expanded="false">
                      <span className="FaqItem_label">
                        <span>
                          Do I need a membership to use the gym or attend a class?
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
                                                  Yes. Fitness access and classes are available to members and hotel guests only.
                                                </p>
                                                <p dir="ltr">
                                                  Day visitors and non-members are welcome to book thermal experiences, spa days and treatments.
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
                          What is the Technogym diagnostic assessment?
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
                        All members receive a comprehensive performance assessment using Technogym Checkup technology, covering mobility, balance, strength, body composition and functional capacity. Results generate a personalised training programme tailored to your goals.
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
                          Can I work with a personal trainer at Atera?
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
                        Yes. Atera offers 1:1 personal training, small-group coached sessions and structured programming. Coaching is built around your diagnostic results and personal goals.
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
                          What is the difference between the three fitness zones?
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
                                                  The Performance Gym focuses on cardio, resistance and data-driven training.
                                                </p>
                                                <p dir="ltr">
                                                  The Functional Performance Space is where high-energy classes and small-group PT sessions take place.
                                                </p>
                                                <p dir="ltr">
                                                  The Pilates Reformer and Movement Studio is a calmer space for mindful movement, flexibility and core strength.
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
