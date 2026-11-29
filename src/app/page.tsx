import { preload } from 'react-dom';
import ClientPage from './ClientPage';
import { HOME_HTML } from './home-markup';

export default function HomePage() {
  // Start downloading the boot-critical scripts with the page itself instead
  // of after hydration; ClientPage then finds them already in cache.
  preload('/js/i18n.js', { as: 'script' });
  preload('/js/app.js', { as: 'script' });
  return (
    <ClientPage
      html={HOME_HTML}
      bodyClass={null}
      tweaks={{ accent: '#a855f7', accent2: '#00e5ff', motion: 7, density: 1, blur: 22 }}
      // app.js (boot screen, nav, reveals) loads before the ~600 kB Three.js
      // bundle so a slow connection doesn't hold the page on the boot screen;
      // the hero scene starts whenever hero3d.js arrives.
      scripts={[
        '/js/i18n.js',
        '/js/app.js',
        'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        '/js/hero3d.js',
        '/js/lab-details.js',
        '/js/ai-shim.js',
        '/js/ai.js',
      ]}
    />
  );
}
