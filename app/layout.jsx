import { Schibsted_Grotesk } from 'next/font/google';
import './globals.css';

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans' });

const title = 'Shubham Kumar Pal, full stack developer';
const description =
  'Shubham Kumar Pal builds ERP systems, SaaS products and animated websites with Python, Odoo, FastAPI, React and Next.js.';

export const metadata = {
  metadataBase: new URL('https://portfolio-qoi.pages.dev'),
  title,
  description,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description, url: '/', type: 'website', images: ['/mine.jpeg'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
