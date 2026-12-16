import type { Metadata } from 'next';
import ChromeTop, { ChromeBottom } from '../components/Chrome';
import Animations from '../components/Animations';
import './globals.css';

export const metadata: Metadata = {
  title: 'atera | Luxury Spa & Bathhouse in Glasgow City Centre',
  description:
    'Discover atera, a luxury spa and bathhouse in Glasgow, offering thermal experiences, restorative treatments and rituals, plus fitness and wellness. Book now',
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <div className="App">
          <ChromeTop />
          <main className="App_content" id="main-content">
            {children}
          </main>
          <ChromeBottom />
        </div>
        <Animations />
      </body>
    </html>
  );
}
