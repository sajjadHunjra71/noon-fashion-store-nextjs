// The mark is the Arabic letter ن (noon), drawn from the Amiri typeface (SIL Open Font License).
const NOON = "M456 458Q531 306 509 120Q506 97 498.5 75Q491 53 477 33Q413 -64 273 -79Q176 -89 119 -35Q63 19 64 107Q66 199 122 281Q134 298 142 290Q152 280 142 264Q88 169 124 109Q159 51 266 52Q399 54 474 133Q470 220 390 354Q378 374 384 385L421 469Q435 501 456 458ZM247 614Q253 622 264 619Q284 612 302.5 601Q321 590 337 576Q345 568 340 558L292 482Q285 472 274 480Q264 488 202 525Q191 532 198 542Z";

export function NoonMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="14 -660 550 760" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
      <path d={NOON} transform="scale(1,-1)" />
    </svg>
  );
}
export function NoonLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`} aria-label="Noon">
      <NoonMark size={30} />
      <span className="logo__word">NOON</span>
    </span>
  );
}
