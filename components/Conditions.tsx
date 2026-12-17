import { getLocale, getTranslations } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import './Conditions.css';

// The red highlight changes at these frames in the 24 fps clip.
const conditions = [
  {
    id: 'headaches',
    start: 0,
    peak: 18,
  },
  {
    id: 'neck',
    start: 29,
    peak: 37,
  },
  {
    id: 'arm',
    start: 44,
    peak: 50,
  },
  {
    id: 'back',
    start: 58,
    peak: 66,
  },
  {
    id: 'knee',
    start: 73,
    peak: 80,
  },
  {
    id: 'feet',
    start: 90,
    peak: 95,
  },
];

export default async function Conditions() {
  const locale = await getLocale();
  const t = await getTranslations('conditionsPreview');
  const descriptions = conditions.map(({ id, ...condition }) => ({
    ...condition,
    title: t(id + '_title'),
    description: t(id + '_description'),
  }));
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
        <h2 className="BlockServices_label" id="conditions-title">{t("conditions_we_treat")}</h2>
        {descriptions.map(({ title, description, start, peak }, index) => (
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
        <a href={getPathname({ locale, href: "/conditions/" })} className="BlockServices_link u-link">
          {t("view_all_conditions")}
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
            <path d="M0 6h17m-5-5 5 5-5 5" stroke="currentColor" />
          </svg>
        </a>
        <div className="BlockServices_steps" role="group" aria-label={t("jump_to_a_condition")}>
          <span aria-hidden="true">01</span>
          {descriptions.map(({ title }) => (
            <button key={title} type="button" aria-label={title} title={title} />
          ))}
          <span aria-hidden="true">{String(conditions.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  );
}
