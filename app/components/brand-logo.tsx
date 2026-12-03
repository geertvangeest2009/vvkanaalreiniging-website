type BrandLogoProps = {
  className?: string;
  href?: string;
};

export default function BrandLogo({ className = "", href = "/" }: BrandLogoProps) {
  return (
    <a className={`brand ${className}`.trim()} href={href} aria-label="VVkanaalreiniging, naar home">
      <span className="brand-image">
        {/* The supplied logo has generous white space above and below the artwork. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/vv-kanaalreiniging-logo.webp" alt="VVkanaalreiniging" width="2048" height="683" />
      </span>
    </a>
  );
}
