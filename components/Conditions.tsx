import './Conditions.css';

// The red highlight changes at these frames in the 24 fps clip.
const conditions = [
  {
    title: 'Headaches & Migraines',
    description: 'We check for neck strain and dizziness that can accompany tension headaches and migraines.',
    start: 0,
    peak: 18,
  },
  {
    title: 'Neck Pain',
    description: 'We look at how your posture and daily activities contribute to neck stiffness, shoulder pain and upper back tension.',
    start: 29,
    peak: 37,
  },
  {
    title: 'Arm Injuries',
    description: 'After a sports injury, we help you ease arm pain, regain movement and rebuild muscle strength.',
    start: 44,
    peak: 50,
  },
  {
    title: 'Back Pain & Sciatica',
    description: 'We assess lower back stiffness and the nerve irritation that can send pain down your leg.',
    start: 58,
    peak: 66,
  },
  {
    title: 'Knee Pain',
    description: 'If knee or leg pain makes stairs difficult, we help you strengthen weak muscles and practise each step with control.',
    start: 73,
    peak: 80,
  },
  {
    title: 'Feet & Ankle Pain',
    description: 'When foot pain or an ankle strain affects your stride, we work on balance and comfort while walking.',
    start: 90,
    peak: 95,
  },
];

export default function Conditions() {
  return (
    <section className="BlockServices" data-layout-theme="light" aria-labelledby="conditions-title">
      <div className="BlockServices_stage">
        <div className="BlockServices_media">
          <video
            src="/condition-poses.mp4"
            width={1280}
            height={720}
            preload="none"
            muted
            playsInline
            disablePictureInPicture
            aria-hidden="true"
          />
        </div>
        <h2 className="BlockServices_label" id="conditions-title">Conditions we treat</h2>
        {conditions.map(({ title, description, start, peak }, index) => (
          <article className="BlockServices_item" key={title} data-start={start} data-peak={peak}>
            <div className="BlockServices_media">
              <img
                src={`/condition-pose-${index + 1}.webp`}
                width={1280}
                height={720}
                loading="lazy"
                alt=""
              />
            </div>
            <div className="BlockServices_copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
        <a href="/conditions/" className="BlockServices_link u-link">
          View all conditions
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
            <path d="M0 6h17m-5-5 5 5-5 5" stroke="currentColor" />
          </svg>
        </a>
        <div className="BlockServices_steps" role="group" aria-label="Jump to a condition">
          <span aria-hidden="true">01</span>
          {conditions.map(({ title }) => (
            <button key={title} type="button" aria-label={title} title={title} />
          ))}
          <span aria-hidden="true">{String(conditions.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  );
}
