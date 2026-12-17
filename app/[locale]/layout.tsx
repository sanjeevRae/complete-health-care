import type { Metadata } from 'next';
import ChromeTop, { ChromeBottom } from '@/components/Chrome';
import AppointmentDialog from '@/components/AppointmentDialog';
import Animations from '@/components/Animations';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { resolveLocale, type LocalizedRoute } from '@/i18n/locale';
import { routing } from '@/i18n/routing';
import '@fontsource-variable/noto-sans-devanagari';
import '../globals.css';

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    images: [{ url: '/share_image.jpg', width: 1200, height: 675 }],
  },
};

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export default async function RootLayout({ children, params }: LocalizedRoute & { children: React.ReactNode }) {
  const locale = await resolveLocale(params);
  const { common, appointment } = await getMessages({ locale });
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={{ common, appointment }}>
          <div className="App">
            <ChromeTop />
            <main className="App_content" id="main-content">
              {children}
            </main>
            <ChromeBottom />
          </div>
          <AppointmentDialog />
          <Animations />
        </NextIntlClientProvider>
        <script
          src="https://chitra-ai-backend-p6ex.onrender.com/widget.js?org=02d926ed-059c-4871-a36d-da2d0339acac"
          defer
        />
      </body>
    </html>
  );
}
