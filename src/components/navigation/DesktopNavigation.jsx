import { NavLink } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

export default function DesktopNavigation() {
  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      {siteConfig.primaryNavigation.filter((item) => item.to !== '/').map((item) => (
        <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
      ))}
    </nav>
  );
}
