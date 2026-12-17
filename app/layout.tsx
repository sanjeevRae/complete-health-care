import type { Metadata } from 'next';
import ChromeTop, { ChromeBottom } from '../components/Chrome';
import AppointmentDialog from '../components/AppointmentDialog';
import Animations from '../components/Animations';
import './globals.css';

export const metadata: Metadata = {
  title: 'Complete Healthcare | Physiotherapy & Rehabilitation in Kathmandu',
  description:
    'Complete Healthcare and Rehabilitation Center in Kathmandu-16, Bypass. Physiotherapy, pain relief, home treatment, acupuncture, cupping, OPD consultation and lab support.',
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
    <html lang="en">
      <body>
        <div className="App">
          <ChromeTop />
          <main className="App_content" id="main-content">
            {children}
          </main>
          <ChromeBottom />
        </div>
        <AppointmentDialog />
        <Animations />
        <script
          src="https://chitra-ai-backend-p6ex.onrender.com/widget.js?org=02d926ed-059c-4871-a36d-da2d0339acac"
          defer
        />
      </body>
    </html>
  );
}
