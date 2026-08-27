import { useEffect, useRef, useState } from "react";
import { Bell, TrendingUp, History, User, UtensilsCrossed, Package, Settings } from "lucide-react";
import logo from "../assets/nexley-logo.png";
import type { ScreenId } from "../types";

interface Props {
  name: string;
  avatarUrl?: string;
  go?: (id: ScreenId) => void;
}

const MENU_ITEMS: { id: ScreenId; label: string; icon: typeof User }[] = [
  { id: "progress", label: "Progress", icon: TrendingUp },
  { id: "history", label: "History", icon: History },
  { id: "settings", label: "Profile", icon: User },
  { id: "recipes", label: "Recipe Generator", icon: UtensilsCrossed },
  { id: "pantry", label: "Pantry", icon: Package },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function MobileHeader({ name, avatarUrl, go }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [menuOpen]);

  return (
    <div className="md:hidden pt-1">
      <div className="flex items-center justify-between">
        <div>
          <img src={logo} alt="NEXLEY" className="h-12 w-auto object-contain" />
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            aria-label="Notifications"
            className="w-10 h-10 rounded-full bg-white border border-line flex items-center justify-center relative flex-shrink-0"
          >
            <Bell size={18} className="text-ink" strokeWidth={1.75} />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-green-600 ring-2 ring-white" />
          </button>

          {/* Profile avatar + dropdown */}
          <div className="relative" ref={wrapRef}>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className={`w-11 h-11 rounded-full overflow-hidden flex-shrink-0 ring-2 shadow-[0_2px_8px_-2px_rgba(20,26,18,0.18)] bg-green-700 flex items-center justify-center transition-all duration-150 ${
                menuOpen ? "ring-green-300" : "ring-white"
              }`}
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
              ) : (
                <span className="font-bold text-[14px] text-white">{initials}</span>
              )}
            </button>

            {menuOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 rounded-2xl bg-white border border-line shadow-[0_20px_50px_-16px_rgba(20,26,18,0.35)] overflow-hidden z-50 animate-[fadeIn_0.18s_ease]">
                {MENU_ITEMS.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label + i}
                      onClick={() => {
                        go?.(item.id);
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-paper transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full bg-green-50 text-green-700 flex items-center justify-center flex-shrink-0">
                        <Icon size={15} />
                      </div>
                      <span className="text-[13.5px] font-semibold text-ink">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <h1 className="font-display text-[18px] font-extrabold leading-tight mt-5 tracking-tight">
        Good morning, {name}! 👋
      </h1>
      <p className="text-ink-soft text-[10px] mt-1.5 leading-snug">
        Let's make healthy eating simple and enjoyable.
      </p>
    </div>
  );
}