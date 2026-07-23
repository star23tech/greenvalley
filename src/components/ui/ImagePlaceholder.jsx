import { useEffect, useRef } from 'react';

function resolveImageSrc(label) {
  const lower = label.toLowerCase();
  if (lower.includes('logo')) return '/images/smiths-plumbing-logo.svg';
  if (lower.includes('owner') || lower.includes('founder') || lower.includes('lead technician')) return '/images/smiths-owner.png';
  if (lower.includes('crew') && lower.includes('truck') && !lower.includes('emergency')) return '/images/smiths-team-hero.png';
  if (lower.includes('sewer')) return '/images/smiths-sewer-line.png';
  if (lower.includes('water') || lower.includes('heater') || lower.includes('tank')) return '/images/smiths-water-heater.png';
  if (lower.includes('bathroom') || lower.includes('toilet') || lower.includes('fixture')) return '/images/smiths-bathroom.png';
  if (lower.includes('drain') || lower.includes('kitchen')) return '/images/smiths-drain-cleaning.png';
  if (lower.includes('leak') || lower.includes('sink') || lower.includes('repair')) return '/images/smiths-leak-repair.png';
  if (lower.includes('emergency') || lower.includes('truck') || lower.includes('van') || lower.includes('service area') || lower.includes('neighborhood')) return '/images/smiths-service-truck.png';
  if (lower.includes('crew') || lower.includes('team') || lower.includes('employee') || lower.includes('plumbing')) return '/images/smiths-team-hero.png';
  return '/images/smiths-team-hero.png';
}

export default function ImagePlaceholder({ className = '', aspectRatio = '4 / 3', label = 'Image placeholder', entrance = 'down', delay = 0 }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    element.classList.add('image-entrance--ready');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: .14, rootMargin: '0px 0px -5%' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`image-placeholder image-entrance image-entrance--${entrance} ${className}`} style={{ aspectRatio, '--entrance-delay': `${delay}ms` }} role="img" aria-label={label}>
      <img src={resolveImageSrc(label)} alt={label} loading="lazy" decoding="async" />
    </div>
  );
}
