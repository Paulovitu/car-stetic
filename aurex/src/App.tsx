import { lazy, Suspense, useEffect } from 'react';
import { usePath } from './lib/router';
import { ConsentProvider } from './components/cookies/ConsentProvider';
import { CookieBanner } from './components/cookies/CookieBanner';
import { CookiePreferences } from './components/cookies/CookiePreferences';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';

const Privacy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/TermsOfService'));
const Cookies = lazy(() => import('./pages/CookiePolicy'));

function NotFound() {
  return (
    <main className="container-x pb-24 pt-40 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-3xl font-bold uppercase">Page not found</h1>
      <a href="/" className="mt-6 inline-block text-gold underline">Back to home</a>
    </main>
  );
}

export default function App() {
  const path = usePath().replace(/\/+$/, '') || '/';

  // Honor a hash on first load (e.g. /#contact)
  useEffect(() => {
    if (window.location.hash) {
      requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView());
    }
  }, []);

  let page;
  switch (path) {
    case '/':
      page = <main id="main"><Home /></main>;
      break;
    case '/privacy-policy':
      page = <Privacy />;
      break;
    case '/terms-of-service':
      page = <Terms />;
      break;
    case '/cookie-policy':
      page = <Cookies />;
      break;
    default:
      page = <NotFound />;
  }

  return (
    <ConsentProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header />
      <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>{page}</Suspense>
      <Footer />
      <CookieBanner />
      <CookiePreferences />
    </ConsentProvider>
  );
}
