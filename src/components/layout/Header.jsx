import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';
import ButtonLink from '../ui/ButtonLink';
import DesktopNavigation from '../navigation/DesktopNavigation';
import MobileNavigation from '../navigation/MobileNavigation';
import { siteConfig } from '../../config/siteConfig';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    const handleScroll = () => setScrolled(scrollY > 8);
    addEventListener('scroll', handleScroll, { passive: true });
    return () => removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Smith's Plumbing home"><Logo /></Link>
        <DesktopNavigation />
        <ButtonLink href={siteConfig.phoneHref} className="header-call">Call now</ButtonLink>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
      <MobileNavigation open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
