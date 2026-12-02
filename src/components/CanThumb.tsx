import { LINEUP_SRC, type RangeFlavor } from '../data/content';

/* The lineup photo is 669×373 with five cans in ~117px columns starting at x≈55. */
const PHOTO_W = 669;
const COL_W = 117;
const COL_X0 = 55;

export const slotLeftPct = (slot: number) => ((COL_X0 + COL_W * slot) / PHOTO_W) * 100;
export const SLOT_WIDTH_PCT = (COL_W / PHOTO_W) * 100;

interface CanThumbProps {
  flavor: RangeFlavor;
  className?: string;
  decorative?: boolean;
}

/** One can from the range: its own photo, or its column cropped out of the lineup photo. */
export function CanThumb({ flavor, className = '', decorative = false }: CanThumbProps) {
  const label = decorative ? undefined : `${flavor.name} energy drink can`;

  if (flavor.slot === null && flavor.src) {
    // Same 117:373 frame as a lineup column, with the photo scaled so the can
    // matches the lineup cans' height and baseline.
    return (
      <div
        role={decorative ? undefined : 'img'}
        aria-label={label}
        aria-hidden={decorative || undefined}
        className={`relative aspect-[117/373] ${className}`}
      >
        <img
          src={flavor.src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute left-1/2 top-[2.6%] h-[87%] w-auto max-w-none -translate-x-1/2"
        />
      </div>
    );
  }

  const x = ((COL_X0 + COL_W * (flavor.slot ?? 0)) / (PHOTO_W - COL_W)) * 100;
  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-label={label}
      aria-hidden={decorative || undefined}
      className={`aspect-[117/373] bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${LINEUP_SRC})`,
        backgroundSize: `${(PHOTO_W / COL_W) * 100}% 100%`,
        backgroundPosition: `${x}% 0`,
      }}
    />
  );
}
