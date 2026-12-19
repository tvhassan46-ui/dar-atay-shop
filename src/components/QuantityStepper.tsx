"use client";

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  label,
}: Props) {
  const btn =
    "flex h-9 w-9 items-center justify-center text-lg leading-none text-green transition hover:bg-green/5 disabled:cursor-not-allowed disabled:text-ink/25";

  return (
    <div
      className="inline-flex items-center rounded-full border border-green/25 bg-white/60"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={`${btn} rounded-l-full`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        &minus;
      </button>
      <span
        className="w-9 text-center text-sm font-semibold tabular-nums text-ink"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={`${btn} rounded-r-full`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
