import { Mode } from "../lib/types";

const p = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
export function ModeIcon({ mode }: { mode: Mode }) {
  if (mode === 'walk') return <svg {...p}><circle cx="13" cy="4" r="1.6" /><path d="M7 21l3-7 3 2v5M10 14l1-5 4 2 2 3M11 9L8 11" /></svg>;
  if (mode === 'cycle') return <svg {...p}><circle cx="6" cy="17" r="3.5" /><circle cx="18" cy="17" r="3.5" /><path d="M6 17l4-8h5l3 8M10 9L8 6H6M12 13h4" /></svg>;
  return <svg {...p}><path d="M5 16V12l2-5h10l2 5v4M3 16h18v2H3zM7 12h10" /><circle cx="7.5" cy="16" r=".6" /><circle cx="16.5" cy="16" r=".6" /></svg>;
}
export const HeartIcon = ({ on }: { on: boolean }) => (
  <svg {...p} fill={on ? 'currentColor' : 'none'}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z" /></svg>
);
export const PinIcon = () => <svg {...p}><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.500" /></svg>;
export const SearchIcon = () => <svg {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>;
export const CalIcon = () => <svg {...p}><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>;
export const ChevronIcon = () => <svg {...p}><path d="M6 9l6 6 6-6" /></svg>;
export const UserIcon = () => <svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>;
