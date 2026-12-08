import Image from "next/image";
import logoOnDark from "@/assets/images/logo/OneDott logo on transparent background-5.png";
import logoOnLight from "@/assets/images/logo/OneDott transparent wordmark cutout-1.png";
import logoMark from "@/assets/images/logo/OneDott Transparent Logo Mark-2.png";
import logoMono from "@/assets/images/logo/Monochrome OneDott Logo Cutout-6.png";
import logoMonoMark from "@/assets/images/logo/Monochrome OneDott Logo Cutout-3.png";

const LOGO_VARIANTS = {
  "on-dark": { src: logoOnDark, sizeClass: "h-8 w-auto sm:h-9" },
  "on-light": { src: logoOnLight, sizeClass: "h-8 w-auto sm:h-9" },
  mark: { src: logoMark, sizeClass: "h-8 w-8" },
  mono: { src: logoMono, sizeClass: "h-8 w-auto sm:h-9" },
  "mono-mark": { src: logoMonoMark, sizeClass: "h-8 w-8" },
};

export function OneDottLogo({
  variant = "on-dark",
  priority = false,
  alt = "OneDott",
  className = "",
}) {
  const asset = LOGO_VARIANTS[variant] || LOGO_VARIANTS["on-dark"];

  return (
    <Image
      src={asset.src}
      alt={alt}
      priority={priority}
      className={`${asset.sizeClass} select-none ${className}`.trim()}
    />
  );
}
