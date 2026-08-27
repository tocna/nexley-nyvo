import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function Placeholder({ icon: Icon, title, description }: Props) {
  return (
    <div className="card softshadow p-6 sm:p-10 flex flex-col items-center text-center gap-3 mt-6">
      <div className="w-14 h-14 rounded-2xl bg-[#EEF7EA] text-[#1F5F2C] flex items-center justify-center">
        <Icon size={26} />
      </div>
      <div className="font-display text-[18px] font-extrabold">{title}</div>
      <p className="text-[13.5px] leading-relaxed text-ink-soft max-w-sm">{description}</p>
    </div>
  );
}