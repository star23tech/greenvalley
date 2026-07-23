import { NavLink } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

export default function MobileNavigation({ open, onClose }) {
  return (
    <nav id="mobile-menu" className={`mobile-nav ${open ? 'is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!open}>
      {siteConfig.primaryNavigation.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={onClose}>{item.label}</NavLink>
      ))}
      <a className="mobile-call" href={siteConfig.phoneHref} onClick={onClose}>Call {siteConfig.phoneDisplay}</a>
    </nav>
  );
}
