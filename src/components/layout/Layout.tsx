import type { ReactNode } from 'react';
import { Sora } from 'next/font/google';
import Nav from './Nav';
import Header from './Header';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import TopLeftImg from '../ui/TopLeftImg';
import RouteTransition from './RouteTransition';
import WebVitalsReporter from './WebVitalsReporter';

// font settings
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
});

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div
      className={`page bg-site text-white bg-cover bg-no-repeat ${sora.variable} font-sora relative`}
    >
      <TopLeftImg />
      <Nav />
      <Header />
      <CommandPalette />
      <WebVitalsReporter />
      <main id="main-content" className="h-full">
        <RouteTransition>{children}</RouteTransition>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
