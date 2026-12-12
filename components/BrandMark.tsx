import type { SimpleIcon } from 'simple-icons';

// A real brand logo (path from Simple Icons, CC0; the marks belong to their owners) in its own
// colour, for the product moments. Very dark brand colours fall back to the text colour so the
// mark stays visible in dark mode.
export function BrandMark({ icon, className = 'h-3.5 w-3.5' }: { icon: SimpleIcon; className?: string }) {
  const dark = parseInt(icon.hex.slice(0, 2), 16) + parseInt(icon.hex.slice(2, 4), 16) + parseInt(icon.hex.slice(4, 6), 16) < 150;
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={icon.title} className={`shrink-0 ${className} ${dark ? 'fill-[#182848] dark:fill-white' : ''}`} style={dark ? undefined : { fill: `#${icon.hex}` }}>
      <path d={icon.path} />
    </svg>
  );
}
