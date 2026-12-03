import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <Link href="/" className={`inline-flex items-center group ${className}`} aria-label="Kamera Fehérvár főoldal">
      <Image
        src="/kamerafehervar_logo_new_new.png"
        alt="Kamera Fehérvár"
        width={220}
        height={55}
        className="h-8 sm:h-9 w-auto object-contain transition-transform duration-150 group-hover:scale-[1.02]"
        priority
      />
    </Link>
  );
}
