import {
  Home,
  MessageCircle,
  CalendarDays,
  UtensilsCrossed,
  Package,
  MapPin,
  Activity,
  ShoppingCart,
  History,
  LineChart,
  Settings,
  ChevronRight,
  Crown,
} from "lucide-react";
import { NAV } from "../data";
import type { ScreenId } from "../types";
import logo from "../assets/nexley-logo.png";

const ICONS: Record<string, typeof Home> = {
  home: Home,
  chat: MessageCircle,
  calendar: CalendarDays,
  recipe: UtensilsCrossed,
  pantry: Package,
  pin: MapPin,
  activity: Activity,
  cart: ShoppingCart,
  history: History,
  trend: LineChart,
  settings: Settings,
};

interface Props {
  active: ScreenId;
  setActive: (id: ScreenId) => void;
}

export default function Sidebar({ active, setActive }: Props) {
  return (
    <div className="hidden md:flex flex-col w-[280px] flex-shrink-0 min-h-dvh bg-white border-r border-line px-5 py-6">
      <div className="px-2 mb-10">
        <img src={logo} alt="NEXLEY — Powered by NYVO" className="h-14.5 w-auto object-contain" />
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {NAV.map((n) => {
          const Icon = ICONS[n.icon];
          const isActive = active === n.id;
          return (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-[13.5px] font-medium leading-tight transition-colors duration-200 ${
                isActive
                  ? "bg-[#EEF7EA] text-[#1F5F2C]"
                  : "text-[#111827] hover:bg-[#F5F7F4]"
              }`}
            >
              <Icon size={18} strokeWidth={2} className={`flex-shrink-0 ${isActive ? "text-[#1F5F2C]" : "text-[#111827]"}`} />
              <span className="whitespace-nowrap">{n.label}</span>
            </button>
          );
        })}
      </nav>

      <button className="mt-4 w-full flex items-center gap-3 rounded-[20px] border border-[#ECECEC] bg-white px-4 py-4 transition-shadow duration-200 hover:shadow-[0_4px_16px_rgba(20,26,18,0.08)]">
        <div className="w-10 h-10 rounded-full bg-[#1F5F2C] text-white flex items-center justify-center font-bold text-[13px] flex-shrink-0">
          VU
        </div>
        <div className="flex-1 text-left min-w-0">
          <div className="text-[16px] font-semibold text-[#111827] truncate">Victoria U.</div>
          <div className="text-[13.5px] text-[#6B7280] flex items-center gap-1">
            <Crown size={12} className="text-amber-400 fill-amber-400" />
            Premium Plan
          </div>
        </div>
        <ChevronRight size={18} className="text-[#6B7280] flex-shrink-0" />
      </button>
    </div>
  );
}