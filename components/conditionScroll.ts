import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

const fps = 24;
const lastFrame = 95;

export function setupConditionScroll(section: HTMLElement, lenis: Lenis) {
  const video = section.querySelector('video')!;
  const steps = section.querySelector('.BlockServices_steps')!;
  const counter = steps.querySelector('span')!;
  const buttons = steps.querySelectorAll('button');
  const chapters = Array.from(section.querySelectorAll<HTMLElement>('.BlockServices_item'), item => ({
    item,
    start: Number(item.dataset.start),
    peak: Number(item.dataset.peak),
  }));

  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference) and (min-height: 340px) and ((min-width: 560px) or (min-height: 500px))', () => {
    const controller = new AbortController();
    const { signal } = controller;
    section.classList.add('is-scrubbing');
    let active = -1;
    let target = 0;
    let requested = -1;

    // Keep just the newest scroll position while the browser decodes a frame.
    function seek() {
      if (video.error || video.seeking || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      if (requested === target) {
        section.classList.add('has-video');
        return;
      }
      requested = target;
      video.currentTime = (target + 0.5) / fps;
    }

    function update({ progress }: ScrollTrigger) {
      const position = progress * chapters.length;
      const index = Math.min(Math.floor(position), chapters.length - 1);
      const { start, peak } = chapters[index];
      const end = (chapters[index + 1]?.start ?? lastFrame + 1) - 1;

      // Give every caption equal scroll space, centring it on the strongest pose.
      const phase = (position - index) * 2;
      const frame = phase < 1 ? start + (peak - start) * phase : peak + (end - peak) * (phase - 1);
      target = Math.round(frame);
      seek();

      if (index === active) return;
      active = index;
      counter.textContent = String(index + 1).padStart(2, '0');
      chapters.forEach(({ item }, i) => {
        item.classList.toggle('is-active', i === index);
        if (i === index) buttons[i].setAttribute('aria-current', 'step');
        else buttons[i].removeAttribute('aria-current');
      });
    }

    video.addEventListener('loadeddata', seek, { signal });
    video.addEventListener('seeked', seek, { signal });
    video.addEventListener('error', () => section.classList.remove('has-video'), { signal });
    ScrollTrigger.create({
      trigger: section,
      start: 'top 200%',
      once: true,
      onEnter: () => {
        if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
          video.preload = 'auto';
          video.load();
        }
      },
    });

    const scrub = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: update,
      onRefresh: update,
    });
    update(scrub);
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        const progress = (index + 0.5) / chapters.length;
        lenis.scrollTo(scrub.start + progress * (scrub.end - scrub.start), { duration: 0.85 });
      }, { signal });
    });

    return () => {
      controller.abort();
      section.classList.remove('is-scrubbing', 'has-video');
    };
  });
  return () => media.revert();
}
