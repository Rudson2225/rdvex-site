import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navItems = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contato', label: 'Contato' },
] as const;

const logo = `${import.meta.env.BASE_URL}logo-neo.png`;
const menuId = 'mobile-navigation';
const whatsapp = '5521987837387';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      let current = '';
      for (const { id } of navItems) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 120) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const ariaCurrent = (id: string) => (activeSection === id ? 'page' : undefined);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <div className="logo">
          <img src={logo} alt="RDVEX" height={60} style={{ width: 'auto' }} />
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
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noreferrer"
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
          aria-controls={menuId}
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
            transition={{ duration: 0.2 }}
            className="mobile-menu"
          >
            <nav className="mobile-nav" aria-label="Navegação móvel">
              {navItems.map(({ id, label }) => (
                <a key={id} href={`#${id}`} aria-current={ariaCurrent(id)} onClick={closeMenu}>
                  {label}
                </a>
              ))}
            </nav>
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
          font-weight: var(--font-weight-bold);
          font-size: var(--font-size-xl);
          letter-spacing: -0.02em;
        }
        .logo-gradient {
          background: var(--color-accent-gradient);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .nav-links {
          display: none;
          align-items: center;
          gap: var(--space-6);
        }
        .nav-links a {
          color: var(--color-text-secondary);
          font-weight: var(--font-weight-medium);
          font-size: var(--font-size-sm);
          transition: color var(--transition-fast);
        }
        .nav-links a:hover,
        .nav-links a[aria-current] {
          color: var(--color-text-primary);
          text-decoration: none;
        }
        .menu-btn {
          display: inline-flex;
          background: transparent;
          border: none;
          color: var(--color-text-primary);
          cursor: pointer;
          padding: var(--space-2);
          border-radius: var(--radius-sm);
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
          color: var(--color-text-primary);
          padding: var(--space-3) 0;
          border-bottom: 1px solid var(--color-border);
        }
        .menu-btn:focus-visible,
        .nav-links a:focus-visible,
        .mobile-nav a:focus-visible {
          outline: 2px solid var(--color-accent);
          outline-offset: 2px;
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
