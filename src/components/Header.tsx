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

const logo = `${import.meta.env.BASE_URL}logo-rdvex.svg`;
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
          <img
            src={logo}
            alt="RDVEX — tecnologia para pessoas e empresas"
            height={36}
            style={{ width: 'auto', maxWidth: '100%' }}
          />
        </div>
        <nav className="nav-links" aria-label="Navegação principal">
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={ariaCurrent(id)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn-primary"
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fale com a RDVEX no WhatsApp"
        >
          <Phone size={18} aria-hidden="true" />
          WhatsApp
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
      <style>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(11,15,20,0.8);
          backdrop-filter: blur(12px) saturate(140%);
          -webkit-backdrop-filter: blur(12px) saturate(140%);
          border-bottom: 1px solid var(--color-border);
          transition: background var(--transition-fast);
        }
        .nav.scrolled {
          background: rgba(11,15,20,0.95);
          box-shadow: var(--shadow-sm);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4);
          gap: var(--space-6);
        }
        .logo {
          display: flex;
          align-items: center;
          min-width: 0;
        }
        /* Logo oficial: viewBox 540x186 (proporção ~2,9:1) */
        .logo img {
          display: block;
          height: 36px;
          width: auto;
          max-width: 100%;
        }
        .nav-links {
          display: none;
          align-items: center;
          gap: var(--space-6);
        }
        .nav-links a {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-medium);
          font-size: var(--font-size-sm);
          text-decoration: none;
          cursor: pointer;
          transition: color var(--transition-fast), opacity var(--transition-fast);
        }
        .nav-links a:hover,
        .nav-links a[aria-current] {
          color: var(--color-text-primary);
          text-decoration: none;
        }
        .nav-links a:not([aria-current]):hover {
          opacity: 0.75;
        }
        .nav .btn {
          min-height: 44px;
          cursor: pointer;
        }
        /* Sem transform no hover: feedback por cor/opacidade */
        .nav .btn:hover {
          transform: none;
          opacity: 0.85;
        }
        .menu-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
          background: transparent;
          border: none;
          color: var(--color-text-primary);
          cursor: pointer;
          padding: var(--space-2);
          border-radius: var(--radius-sm);
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }
        .menu-btn:hover {
          background: var(--color-bg-elevated);
          color: var(--color-accent-green);
        }
        .mobile-menu {
          overflow: hidden;
          border-top: 1px solid var(--color-border);
          background: var(--color-bg-surface);
        }
        .mobile-nav {
          display: flex;
          flex-direction: column;
          padding: var(--space-4);
          gap: var(--space-3);
        }
        .mobile-nav a {
          display: flex;
          align-items: center;
          min-height: 44px;
          padding: var(--space-3) 0;
          border-bottom: 1px solid var(--color-border);
          color: var(--color-text-primary);
          text-decoration: none;
          cursor: pointer;
          transition: color var(--transition-fast), opacity var(--transition-fast);
        }
        .mobile-nav a:not([aria-current]):hover {
          color: var(--color-accent-green);
        }
        .mobile-actions {
          display: flex;
          gap: var(--space-2);
          padding: 0 var(--space-4) var(--space-4);
        }
        .icon-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          text-decoration: none;
          cursor: pointer;
          transition: color var(--transition-fast), border-color var(--transition-fast),
                      background-color var(--transition-fast);
        }
        .icon-link:hover {
          color: var(--color-accent-green);
          border-color: var(--color-border-strong);
          background: var(--color-bg-elevated);
        }
        .menu-btn:focus-visible,
        .nav-links a:focus-visible,
        .nav .btn:focus-visible,
        .mobile-nav a:focus-visible,
        .icon-link:focus-visible {
          outline: 2px solid var(--color-accent-blue);
          outline-offset: 2px;
        }
        @media (max-width: 480px) {
          .nav-inner { gap: var(--space-3); }
          .logo img { height: 28px; }
          .nav .btn {
            padding: var(--space-2) var(--space-3);
            font-size: var(--font-size-sm);
          }
        }
        @media (min-width: 1024px) {
          .nav-links { display: flex; }
          .menu-btn { display: none; }
          .mobile-menu { display: none; }
        }
      `}</style>
    </header>
  );
}
