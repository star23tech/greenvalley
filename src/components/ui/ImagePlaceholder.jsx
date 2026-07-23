import { useEffect, useRef } from 'react';

function resolveImageSrc(label) {
  const lower = label.toLowerCase();
  let file = 'smiths-team-hero.png';
  if (lower.includes('logo')) file = 'smiths-plumbing-logo.svg';
  else if (lower.includes('owner') || lower.includes('founder') || lower.includes('lead technician')) file = 'smiths-owner.png';
  else if (lower.includes('crew') && lower.includes('truck') && !lower.includes('emergency')) file = 'smiths-team-hero.png';
  else if (lower.includes('sewer')) file = 'smiths-sewer-line.png';
  else if (lower.includes('water') || lower.includes('heater') || lower.includes('tank')) file = 'smiths-water-heater.png';
  else if (lower.includes('bathroom') || lower.includes('toilet') || lower.includes('fixture')) file = 'smiths-bathroom.png';
  else if (lower.includes('drain') || lower.includes('kitchen')) file = 'smiths-drain-cleaning.png';
  else if (lower.includes('leak') || lower.includes('sink') || lower.includes('repair')) file = 'smiths-leak-repair.png';
  else if (lower.includes('emergency') || lower.includes('truck') || lower.includes('van') || lower.includes('service area') || lower.includes('neighborhood')) file = 'smiths-service-truck.png';
  return `${import.meta.env.BASE_URL}images/${file}`;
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
