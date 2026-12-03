export function AirflowBackground({
  variant = 'dark',
}: {
  variant?: 'dark' | 'light' | 'teal';
}) {
  const strokeColor =
    variant === 'light'
      ? 'rgba(13, 164, 191, 0.22)'
      : 'rgba(130, 212, 229, 0.26)';
  const secondaryStroke =
    variant === 'light'
      ? 'rgba(16, 30, 64, 0.08)'
      : 'rgba(13, 164, 191, 0.30)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle organic airflow curves */}
      <svg
        className="absolute -right-24 -top-20 w-[640px] h-[520px] opacity-90 animate-airflow"
        viewBox="0 0 640 520"
        fill="none"
      >
        <path
          d="M40 120C160 60 280 200 410 150C510 112 560 40 620 20"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M10 210C150 130 290 290 440 220C545 170 595 95 640 75"
          stroke={secondaryStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M70 310C210 230 330 370 490 300C570 265 610 210 640 190"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Ambient glow */}
      <div
        className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full blur-3xl opacity-35"
        style={{
          background:
            variant === 'light'
              ? 'radial-gradient(circle, rgba(130,212,229,0.55) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(13,164,191,0.55) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
