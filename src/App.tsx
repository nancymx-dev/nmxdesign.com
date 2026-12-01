import { animated, useTransition } from '@react-spring/web';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useOutlet } from 'react-router-dom';
import { NavLink } from './components/Navlink.tsx';
import { FiChevronDown } from 'react-icons/fi';

function App() {
  const sections = ['case-studies', 'ai-lab', 'resume', 'aboutme'];
  const location = useLocation();
  const isHomepageRoute = location.pathname === '/';
  const mobilePageLabel = isHomepageRoute ? 'Home'
    : location.pathname === '/case-studies' || location.pathname.startsWith('/case-studies/') ? 'Case Studies'
    : location.pathname === '/ai-lab' || location.pathname.startsWith('/ai-lab/') ? 'AI Lab'
    : location.pathname === '/resume' ? 'Resume'
    : location.pathname === '/aboutme' ? 'About me'
    : 'Menu';
  const isAiLabRoute = location.pathname === '/ai-lab' || location.pathname.startsWith('/ai-lab/');
  const isApexDeckRoute =
    location.pathname === '/case-studies/modc' ||
    location.pathname === '/case-studies/uplinked' ||
    location.pathname === '/case-studies/jiraplaybook' ||
    location.pathname === '/case-studies/apex-wrapped' ||
    location.pathname === '/case-studies/apexwrapped' ||
    location.pathname === '/case-study/apex-wrapped' ||
    location.pathname === '/case-study/apexwrapped';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentOutlet = useOutlet();
  const shellRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const transitions = useTransition(currentOutlet, {
    from: { opacity: 0, transform: 'translateY(20px)' },
    enter: { opacity: 1, transform: 'translateY(0px)' },
    leave: {
      opacity: 0,
      transform: 'translateY(-10px)',
      position: 'absolute',
      width: '100%',
    },
    key: location.pathname,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsMenuOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useLayoutEffect(() => {
    if (!shellRef.current || !navRef.current) return;

    const updateNavHeight = () => {
      const navHeight = navRef.current?.getBoundingClientRect().height ?? 0;
      shellRef.current?.style.setProperty('--shell-nav-height', `${Math.round(navHeight)}px`);
    };

    updateNavHeight();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateNavHeight);

      return () => {
        window.removeEventListener('resize', updateNavHeight);
      };
    }

    const resizeObserver = new ResizeObserver(() => {
      updateNavHeight();
    });

    resizeObserver.observe(navRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={shellRef}
      className="site-shell w-full min-w-0 max-w-full min-h-screen flex flex-col relative"
      style={{
        backgroundColor: '#FFF6ED',
      }}
    >
      {isAiLabRoute ? null : <div className={`grid-background${location.pathname.startsWith('/case-studies/') ? ' grid-background-case-study' : ''}`} aria-hidden="true" />}
      <div className="relative z-10 min-w-0 w-full max-w-full">
        <nav
          ref={navRef}
          className={`site-navigation w-full min-w-0 max-w-full box-border flex items-center justify-between p-4 pr-8 bg-[#FFF6ED] sticky top-0 z-20 font-pfMarlet ${isApexDeckRoute ? '' : 'backdrop-blur-sm'}`}
        >
          <Link to={'/'} className="z-30" aria-label="NMX Design home">
            <img src="/favicon.svg" alt="" className="mobile-brand-icon block sm:hidden" />
            <span className="hidden font-pfMarletItalic text-[#AAAADD] sm:block">NMX DESIGN</span>
          </Link>
          <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" className="mobile-nav-toggle sm:hidden">
            <span>{mobilePageLabel}</span><FiChevronDown aria-hidden="true" className="mobile-nav-chevron" />
          </button>

          <div className="hidden sm:flex sm:flex-row sm:items-center sm:space-x-6 gap-4">
            {sections.map((label) => (
              <NavLink key={label} label={label} isActive={location.pathname.includes(label)} />
            ))}
          </div>
        </nav>
        {isMenuOpen && <div id="mobile-navigation" className="mobile-nav-dropdown sm:hidden">
          <NavLink label="home" isActive={isHomepageRoute} onClick={() => setIsMenuOpen(false)} />
          {sections.map(label => <NavLink key={label} label={label} isActive={location.pathname.includes(label)} onClick={() => setIsMenuOpen(false)} />)}
        </div>}

        <main
          className={`relative w-full min-w-0 max-w-full flex-grow ${isApexDeckRoute ? 'overflow-visible' : 'overflow-hidden'} ${isHomepageRoute ? 'pb-0' : 'pb-12'}`}
        >
          {isApexDeckRoute ? (
            <div className="min-h-full bg-transparent">{currentOutlet}</div>
          ) : (
            transitions((style, outlet) => (
              <animated.div
                style={style}
                className="bg-transparent"
              >
                {outlet}
              </animated.div>
            ))
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
