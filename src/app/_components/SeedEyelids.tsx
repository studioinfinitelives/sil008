/**
 * Eyelids for the Team EvL Online card art (`cardArt.teamevlOnline`), after the
 * blink in `../sil011/shaders/seed_orb.frag`: two dark lids close over the
 * white slit only, meeting on its centre line.
 *
 * In the art's own unrotated 0–100 space, where the slit stands upright,
 * measured from `site_card_teamevl_online.png`: new art means new numbers.
 */
const CX = 50;
const CY = 50;
const HALF_WIDTH = 10.8;
const HALF_LENGTH = 28.8;

/** A parabola through both tips is a quadratic curve with its control at twice the half-width. */
const SLIT = `M${CX} ${CY - HALF_LENGTH} Q${CX + 2 * HALF_WIDTH} ${CY} ${CX} ${CY + HALF_LENGTH} Q${CX - 2 * HALF_WIDTH} ${CY} ${CX} ${CY - HALF_LENGTH}Z`;

export function SeedEyelids() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      <defs>
        <clipPath id="seed-slit">
          <path d={SLIT} />
        </clipPath>
      </defs>
      <g clipPath="url(#seed-slit)" fill="#0b0a0d">
        <rect
          className="seed-lid seed-lid-left"
          x={CX - HALF_WIDTH}
          y={CY - HALF_LENGTH}
          width={HALF_WIDTH}
          height={2 * HALF_LENGTH}
        />
        <rect
          className="seed-lid seed-lid-right"
          x={CX}
          y={CY - HALF_LENGTH}
          width={HALF_WIDTH}
          height={2 * HALF_LENGTH}
        />
      </g>
    </svg>
  );
}
