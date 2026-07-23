import { siteConfig } from '../../config/siteConfig';

export default function Logo({ className = '' }) {
  return <img className={`logo ${className}`} src="/images/smiths-plumbing-logo.svg" alt={`${siteConfig.siteName} logo`} width="260" height="72" loading="eager" decoding="async" fetchPriority="high" />;
}
