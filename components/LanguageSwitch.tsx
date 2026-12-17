'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { getPathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

const languages = {
  en: { label: 'ENG', name: 'English' },
  ne: { label: 'NEP', name: 'नेपाली' },
};

export default function LanguageSwitch() {
  const locale = useLocale();
  const t = useTranslations('common');
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLanguage(nextLocale: Locale) {
    if (nextLocale === locale || isPending) return;

    const url = new URL(window.location.href);
    const unprefixedPath = url.pathname.replace(/^\/ne(?=\/|$)/, '') || '/';
    url.pathname = getPathname({ locale: nextLocale, href: unprefixedPath });
    startTransition(() => {
      router.replace(url.pathname + url.search + url.hash, { scroll: false });
    });
  }

  return (
    <div className="LanguageSwitch" role="group" aria-label={t('language')} aria-busy={isPending}>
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
