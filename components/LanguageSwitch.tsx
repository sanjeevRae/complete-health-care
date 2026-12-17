'use client';

import { useLocale, useTranslations } from 'next-intl';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

const languages = {
  en: { label: 'ENG', name: 'English' },
  ne: { label: 'NEP', name: 'नेपाली' },
};

export default function LanguageSwitch() {
  const locale = useLocale();
  const t = useTranslations('common');

  function switchLanguage(nextLocale: Locale) {
    if (nextLocale === locale) return;

    const url = new URL(window.location.href);
    const unprefixedPath = url.pathname.replace(/^\/ne(?=\/|$)/, '') || '/';
    url.pathname = getPathname({ locale: nextLocale, href: unprefixedPath });
    window.location.assign(url.toString());
  }

  return (
    <div className="LanguageSwitch" role="group" aria-label={t('language')}>
      {routing.locales.map((item, index) => (
        <button
          key={item}
          className={index ? 'LanguageSwitch_option LanguageSwitch_option-separated' : 'LanguageSwitch_option'}
          type="button"
          lang={item}
          aria-label={languages[item].name}
          aria-pressed={locale === item}
          onClick={() => switchLanguage(item)}
        >
          {languages[item].label}
        </button>
      ))}
    </div>
  );
}
