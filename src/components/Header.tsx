import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Instagram, Mail, Menu, Phone, X } from 'lucide-react';

import { site } from '../config/site';

const navItems = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contato', label: 'Contato' },
] as const;

const menuId = 'mobile-navigation';

export default function Header() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 10);
      let current = '';
      for (const { id } of navItems) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 120) {
          current = id;
        }
      }
      setActiveSection((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    menuRef.current?.querySelector<HTMLElement>('a[href]')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!menuRef.current?.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const ariaCurrent = (id: string) => (activeSection === id ? 'location' : undefined);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <div className="logo">
          <svg width="540" height="186" viewBox="0 0 540 186" version="1.1" id="svg24" xmlns="http://www.w3.org/2000/svg">
<title id="title2">RDVEX — Digital &amp; Tech Solutions</title>
<g transform="matrix(0.67,0,0,0.67,37,7)" id="g8">
<path fill="#6bff35" fillRule="evenodd" d="M 43,181 V 91 L 59,75 h 111 l 39,33 v 40 l -39,33 H 115 L 85,146 H 66 v 35 z m 83,-21 h 35 l 25,-22 V 118 L 161,96 h -39 l 10,10 v 17 l -20,21 z M 66,96 v 29 h 32 l 11,-11 v -7 L 98,96 Z" id="path6" />
</g>
<g transform="translate(231,53)" fill="#f3f7fa" fillRule="evenodd" id="g20">
<path d="M 0,44 V 0 h 33 l 10,10 v 14 l -8,8 10,12 H 32 L 21,32 H 11 V 44 Z M 11,10 v 12 h 19 l 2,-2 v -8 l -2,-2 z" id="path10" />
<path transform="translate(55)" d="M 0,0 H 32 L 44,12 V 32 L 32,44 H 0 Z m 11,10 v 24 h 17 l 5,-5 V 15 l -5,-5 z" id="path12" />
<path transform="translate(108)" d="M 0,0 H 12 L 24,29 36,0 H 48 L 29,44 H 19 Z" id="path14" />
<path transform="translate(165)" d="M 0,0 H 42 V 10 H 11 v 7 H 35 V 27 H 11 v 7 H 42 V 44 H 0 Z" id="path16" />
<path transform="translate(216)" d="M 0,0 H 14 L 24,14 34,0 H 48 L 31,22 48,44 H 34 L 24,30 14,44 H 0 L 17,22 Z" id="path18" />
</g>
<g aria-label="DIGITAL &amp; TECH SOLUTIONS" id="text22" fontWeight={'bold'} fontSize={'13.6px'} fontFamily={"'DejaVu Sans'"} letterSpacing={'2.1'} fill={'#f3f7fa'}>
<path d="m 234.80508,119.01797 v 6.04961 h 0.9164 q 1.56719,0 2.39063,-0.77696 0.83008,-0.77695 0.83008,-2.25781 0,-1.47422 -0.82344,-2.24453 -0.82344,-0.77031 -2.39727,-0.77031 z m -2.55664,-1.93242 h 2.69609 q 2.25781,0 3.36016,0.32539 1.10898,0.31875 1.89922,1.08906 0.69726,0.6707 1.03593,1.54727 0.33868,0.87656 0.33868,1.98554 0,1.12227 -0.33868,2.00547 -0.33867,0.87656 -1.03593,1.54727 -0.79688,0.77031 -1.9125,1.0957 Q 237.17578,127 234.94453,127 h -2.69609 z" id="path30" />
<path d="m 245.6375,117.08555 h 2.55664 V 127 h -2.55664 z" id="path32" />
<path d="m 261.70938,126.26289 q -0.95625,0.46484 -1.98555,0.69727 -1.0293,0.23242 -2.125,0.23242 -2.47695,0 -3.92461,-1.38125 -1.44766,-1.38789 -1.44766,-3.7586 0,-2.39726 1.47422,-3.77187 1.47422,-1.37461 4.0375,-1.37461 0.98945,0 1.89258,0.18594 0.90977,0.18593 1.71328,0.55117 v 2.05195 q -0.83008,-0.47148 -1.65351,-0.7039 -0.8168,-0.23243 -1.64024,-0.23243 -1.52734,0 -2.35742,0.85664 -0.82344,0.85 -0.82344,2.43711 0,1.57383 0.79688,2.43047 0.79687,0.85664 2.26445,0.85664 0.39844,0 0.73711,-0.0465 0.34531,-0.0531 0.61758,-0.15938 V 123.2082 H 257.725 v -1.71328 h 3.98438 z" id="path34" />
<path d="m 266.06055,117.08555 h 2.55664 V 127 h -2.55664 z" id="path36" />
<path d="m 272.03867,117.08555 h 9.1375 v 1.93242 h -3.28711 V 127 h -2.55664 v -7.98203 h -3.29375 z" id="path38" />
<path d="m 289.55821,125.19375 h -3.99766 L 284.92969,127 h -2.56992 l 3.67226,-9.91445 h 3.04805 L 292.75235,127 h -2.56993 z m -3.36016,-1.83945 h 2.71601 l -1.35468,-3.94453 z" id="path40" />
<path d="m 296.16719,117.08555 h 2.55664 v 7.98203 h 4.48906 V 127 h -7.0457 z" id="path42" />
<path d="m 317.82539,120.41914 2.71602,2.98828 q 0.35195,-0.46484 0.53125,-1.04258 0.18593,-0.57773 0.21914,-1.3082 h 2.06523 q -0.0996,1.20859 -0.47148,2.15156 -0.36524,0.94297 -1.02266,1.65352 L 323.80859,127 h -2.81562 l -0.65078,-0.72383 q -0.69727,0.46485 -1.46758,0.69063 -0.77031,0.22578 -1.63359,0.22578 -1.74649,0 -2.82891,-0.91641 -1.07578,-0.92305 -1.07578,-2.37734 0,-0.96953 0.47148,-1.71328 0.47813,-0.75039 1.55391,-1.4543 -0.27891,-0.35195 -0.41172,-0.70391 -0.13281,-0.35195 -0.13281,-0.73711 0,-1.08242 0.84336,-1.7332 0.84336,-0.65078 2.24453,-0.65078 0.6043,0 1.25508,0.0996 0.65742,0.093 1.36797,0.28555 v 1.84609 q -0.62422,-0.31875 -1.18204,-0.47148 -0.55781,-0.15274 -1.08906,-0.15274 -0.51133,0 -0.79687,0.19922 -0.27891,0.19258 -0.27891,0.55117 0,0.22578 0.15938,0.51797 0.16601,0.28555 0.48476,0.6375 z m -1.32148,1.64688 q -0.43164,0.3121 -0.65078,0.71054 -0.21915,0.3918 -0.21915,0.86328 0,0.76368 0.56446,1.30157 0.56445,0.53789 1.35469,0.53789 0.44492,0 0.83007,-0.13282 0.38516,-0.13945 0.71719,-0.41171 z" id="path44" />
<path d="m 333.38086,117.08555 h 9.1375 v 1.93242 h -3.28711 V 127 h -2.55664 v -7.98203 h -3.29375 z" id="path46" />
<path d="m 345.93984,117.08555 h 6.89961 v 1.93242 h -4.34297 v 1.84609 h 4.08399 v 1.93242 h -4.08399 v 2.2711 h 4.48907 V 127 h -7.04571 z" id="path48" />
<path d="m 365.19258,126.45547 q -0.70391,0.36523 -1.46758,0.55117 -0.76367,0.18594 -1.59375,0.18594 -2.47695,0 -3.92461,-1.38125 -1.44765,-1.38789 -1.44765,-3.7586 0,-2.37734 1.44765,-3.75859 1.44766,-1.38789 3.92461,-1.38789 0.83008,0 1.59375,0.18594 0.76367,0.18593 1.46758,0.55117 v 2.05195 q -0.71055,-0.48476 -1.40117,-0.71054 -0.69063,-0.22579 -1.4543,-0.22579 -1.36797,0 -2.15156,0.87657 -0.7836,0.87656 -0.7836,2.41718 0,1.53399 0.7836,2.41055 0.78359,0.87656 2.15156,0.87656 0.76367,0 1.4543,-0.22578 0.69062,-0.22578 1.40117,-0.71054 z" id="path50" />
<path d="m 369.41094,117.08555 h 2.55664 v 3.77851 h 3.77188 v -3.77851 h 2.55664 V 127 h -2.55664 v -4.20352 h -3.77188 V 127 h -2.55664 z" id="path52" />
<path d="m 396.62734,117.39766 v 2.09843 q -0.8168,-0.36523 -1.59375,-0.55117 -0.77695,-0.18594 -1.46758,-0.18594 -0.9164,0 -1.35468,0.25235 -0.43829,0.25234 -0.43829,0.78359 0,0.39844 0.29219,0.62422 0.29883,0.21914 1.07578,0.37852 l 1.08907,0.21914 q 1.65351,0.33203 2.35078,1.00937 0.69726,0.67735 0.69726,1.92578 0,1.64024 -0.97617,2.44375 -0.96953,0.79688 -2.96836,0.79688 -0.94297,0 -1.89258,-0.1793 -0.94961,-0.1793 -1.89922,-0.53125 v -2.1582 q 0.94961,0.50469 1.83282,0.76367 0.88984,0.25234 1.71328,0.25234 0.83672,0 1.28164,-0.2789 0.44492,-0.27891 0.44492,-0.79688 0,-0.46484 -0.30547,-0.71719 -0.29883,-0.25234 -1.20195,-0.45156 l -0.98945,-0.21914 q -1.4875,-0.31875 -2.17813,-1.01601 -0.68398,-0.69727 -0.68398,-1.8793 0,-1.48086 0.95625,-2.27774 0.95625,-0.79687 2.74921,-0.79687 0.8168,0 1.68008,0.12617 0.86328,0.11953 1.78633,0.36524 z" id="path54" />
<path d="m 406.15157,118.75898 q -1.16875,0 -1.81289,0.86329 -0.64415,0.86328 -0.64415,2.43046 0,1.56055 0.64415,2.42383 0.64414,0.86328 1.81289,0.86328 1.17539,0 1.81953,-0.86328 0.64414,-0.86328 0.64414,-2.42383 0,-1.56718 -0.64414,-2.43046 -0.64414,-0.86329 -1.81953,-0.86329 z m 0,-1.85273 q 2.39062,0 3.74531,1.36797 1.35469,1.36797 1.35469,3.77851 0,2.40391 -1.35469,3.77188 -1.35469,1.36797 -3.74531,1.36797 -2.38399,0 -3.74532,-1.36797 -1.35468,-1.36797 -1.35468,-3.77188 0,-2.41054 1.35468,-3.77851 1.36133,-1.36797 3.74532,-1.36797 z" id="path56" />
<path d="m 415.28399,117.08555 h 2.55664 v 7.98203 h 4.48906 V 127 h -7.0457 z" id="path58" />
<path d="m 425.56524,117.08555 h 2.55664 v 5.94336 q 0,1.22851 0.39844,1.75976 0.40508,0.52461 1.31484,0.52461 0.91641,0 1.31485,-0.52461 0.40507,-0.53125 0.40507,-1.75976 v -5.94336 h 2.55665 v 5.94336 q 0,2.10507 -1.05586,3.13437 -1.05586,1.0293 -3.22071,1.0293 -2.1582,0 -3.21406,-1.0293 -1.05586,-1.0293 -1.05586,-3.13437 z" id="path60" />
<path d="m 437.52657,117.08555 h 9.1375 v 1.93242 h -3.28711 V 127 h -2.55664 v -7.98203 h -3.29375 z" id="path62" />
<path d="m 450.08555,117.08555 h 2.55664 V 127 h -2.55664 z" id="path64" />
<path d="m 461.77461,118.75898 q -1.16875,0 -1.81289,0.86329 -0.64414,0.86328 -0.64414,2.43046 0,1.56055 0.64414,2.42383 0.64414,0.86328 1.81289,0.86328 1.17539,0 1.81953,-0.86328 0.64414,-0.86328 0.64414,-2.42383 0,-1.56718 -0.64414,-2.43046 -0.64414,-0.86329 -1.81953,-0.86329 z m 0,-1.85273 q 2.39063,0 3.74532,1.36797 1.35468,1.36797 1.35468,3.77851 0,2.40391 -1.35468,3.77188 -1.35469,1.36797 -3.74532,1.36797 -2.38398,0 -3.74531,-1.36797 -1.35469,-1.36797 -1.35469,-3.77188 0,-2.41054 1.35469,-3.77851 1.36133,-1.36797 3.74531,-1.36797 z" id="path66" />
<path d="m 470.90704,117.08555 h 2.85547 l 3.60586,6.8 v -6.8 h 2.42382 V 127 h -2.85546 l -3.60586,-6.8 v 6.8 h -2.42383 z" id="path68" />
<path d="m 491.28867,117.39766 v 2.09843 q -0.81679,-0.36523 -1.59375,-0.55117 -0.77695,-0.18594 -1.46758,-0.18594 -0.9164,0 -1.35468,0.25235 -0.43828,0.25234 -0.43828,0.78359 0,0.39844 0.29218,0.62422 0.29883,0.21914 1.07578,0.37852 l 1.08907,0.21914 q 1.65351,0.33203 2.35078,1.00937 0.69726,0.67735 0.69726,1.92578 0,1.64024 -0.97617,2.44375 -0.96953,0.79688 -2.96836,0.79688 -0.94297,0 -1.89258,-0.1793 -0.94961,-0.1793 -1.89921,-0.53125 v -2.1582 q 0.9496,0.50469 1.83281,0.76367 0.88984,0.25234 1.71328,0.25234 0.83672,0 1.28164,-0.2789 0.44492,-0.27891 0.44492,-0.79688 0,-0.46484 -0.30547,-0.71719 -0.29883,-0.25234 -1.20195,-0.45156 l -0.98945,-0.21914 q -1.4875,-0.31875 -2.17813,-1.01601 -0.68398,-0.69727 -0.68398,-1.8793 0,-1.48086 0.95625,-2.27774 0.95625,-0.79687 2.74922,-0.79687 0.81679,0 1.68007,0.12617 0.86329,0.11953 1.78633,0.36524 z" id="path70" />
</g>
</svg>
        </div>
        <nav className="nav-links" aria-label="Navegação principal">
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={ariaCurrent(id)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn-primary btn-whatsapp"
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fale com a RDVEX no WhatsApp"
        >
          <Phone size={16} aria-hidden="true" />
          WhatsApp
          <span className="status-dot online" aria-hidden="true"></span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? menuId : undefined}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            ref={menuRef}
            id={menuId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="mobile-menu"
          >
            <nav className="mobile-nav" aria-label="Navegação móvel">
              {navItems.map(({ id, label }) => (
                <a key={id} href={`#${id}`} aria-current={ariaCurrent(id)} onClick={closeMenu}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="mobile-actions" role="group" aria-label="Contatos da RDVEX">
              <a
                className="icon-link"
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da RDVEX"
              >
                <Phone size={20} aria-hidden="true" />
              </a>
              <a
                className="icon-link"
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da RDVEX"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a className="icon-link" href={`mailto:${site.email}`} aria-label={`E-mail: ${site.email}`}>
                <Mail size={20} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
