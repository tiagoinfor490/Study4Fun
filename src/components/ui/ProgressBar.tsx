interface ProgressBarProps {
  value: number;
  label: string;
  tone?: 'blue' | 'yellow' | 'green';
  track?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

const FILLS = { blue: 'bg-primary', yellow: 'bg-xp', green: 'bg-success' };
const TRACKS = { light: 'bg-muted', dark: 'bg-white/15' };
const HEIGHTS = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

export function ProgressBar({ value, label, tone = 'blue', track = 'light', size = 'md' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div data-ev-id="ev_69157ea540"
    role="progressbar"
    aria-label={label}
    aria-valuenow={clamped}
    aria-valuemin={0}
    aria-valuemax={100}
    className={`w-full overflow-hidden rounded-full ${TRACKS[track]} ${HEIGHTS[size]}`}>
      
			<div data-ev-id="ev_6d40a0a5be"
      className={`h-full rounded-full ${FILLS[tone]} transition-[width] duration-700 ease-out`}
      style={{ width: `${clamped}%` }} />
      
		</div>);

}