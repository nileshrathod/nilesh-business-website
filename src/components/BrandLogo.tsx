import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  className?: string;
  surface?: 'auto' | 'light' | 'dark';
  size?: 'header' | 'footer';
}

const sizeClasses: Record<NonNullable<BrandLogoProps['size']>, string> = {
  header: 'h-12 sm:h-14',
  footer: 'h-16 sm:h-[72px]',
};

export function BrandLogo({
  className = '',
  surface = 'auto',
  size = 'header',
}: BrandLogoProps) {
  const frameClass = `relative inline-block aspect-[1368/900] overflow-hidden shrink-0 select-none ${sizeClasses[size]} ${className}`;
  const imgClass =
    'pointer-events-none absolute left-1/2 top-1/2 h-[227.6%] w-[149.7%] max-w-none -translate-x-1/2 -translate-y-1/2';

  if (surface === 'light') {
    return (
      <span className={frameClass}>
        <img
          src={siteConfig.brand.logoLightPath}
          alt={siteConfig.brand.companyName}
          className={imgClass}
          decoding="async"
        />
      </span>
    );
  }

  if (surface === 'dark') {
    return (
      <span className={`inline-flex items-center rounded-lg bg-[#1F282F] px-1.5 py-0.5 ${className}`}>
        <span className={`relative inline-block aspect-[1368/900] overflow-hidden shrink-0 select-none ${sizeClasses[size]}`}>
          <img
            src={siteConfig.brand.logoDarkPath}
            alt={siteConfig.brand.companyName}
            className={imgClass}
            decoding="async"
          />
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center dark:rounded-lg dark:bg-[#1F282F] dark:px-1.5 dark:py-0.5">
      <span className={frameClass}>
        <img
          src={siteConfig.brand.logoLightPath}
          alt={siteConfig.brand.companyName}
          className={`${imgClass} block dark:hidden`}
          decoding="async"
        />
        <img
          src={siteConfig.brand.logoDarkPath}
          alt={siteConfig.brand.companyName}
          className={`${imgClass} hidden dark:block`}
          decoding="async"
        />
      </span>
    </span>
  );
}
