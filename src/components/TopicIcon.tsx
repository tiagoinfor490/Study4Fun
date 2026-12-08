import { Apple, Cpu, GraduationCap, Hash, Palette, Sun, Users, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
	school: GraduationCap,
	technology: Cpu,
	family: Users,
	food: Apple,
	colors: Palette,
	numbers: Hash,
	'daily-life': Sun,
};

export function TopicIcon({ topicId, className = '' }: { topicId: string; className?: string }) {
	const Icon = ICONS[topicId] ?? GraduationCap;
	return <Icon className={className} aria-hidden="true" />;
}
