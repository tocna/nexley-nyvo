import { Home, CalendarDays, ChefHat, ShoppingCart } from "lucide-react";
import type { ScreenId } from "../types";

const ITEMS: { id: ScreenId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "recommendations", label: "For You", icon: ChefHat },
  { id: "chat", label: "NYVO", icon: Home }, // icon won't actually be used
  { id: "meals", label: "Meal Plan", icon: CalendarDays },
  { id: "grocery", label: "Grocery", icon: ShoppingCart },
];

interface Props {
  active: ScreenId;
  setActive: (id: ScreenId) => void;
}

export default function BottomNav({ active, setActive }: Props) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 supports-[backdrop-filter]:backdrop-blur-xl">
      <div className="border-t border-black/[0.08] px-3 pt-2 pb-[calc(env(safe-area-inset-bottom)+10px)] flex items-center justify-between">
        {ITEMS.map((n) => {
          const Icon = n.icon;
          const isActive = active === n.id;
          const isCenter = n.id === "chat";

          if (isCenter) {
            return (
              <button
                key={n.id}
                onClick={() => setActive(n.id)}
                className="relative flex items-center justify-center w-14 h-12"
                aria-label={n.label}
              >
                <div
                  className={`w-[27px] h-[27px] rounded-full overflow-hidden transition-transform duration-200 ${isActive ? "scale-110 ring-2 ring-[#111827] ring-offset-2" : ""
                    }`}
                >
                  <img
                    src="/nyvo-avatar.png"
                    alt="NYVO"
                    className="w-full h-full object-cover"
                  />
                </div>
                {isActive && <span className="absolute bottom-0 h-1 w-1 rounded-full bg-[#111827]" />}
              </button>
            );
          }

          return (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              className="relative flex items-center justify-center w-14 h-12"
              aria-label={n.label}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "text-[#111827]" : "text-[#6B7280]"} />
              {isActive && <span className="absolute bottom-0 h-1 w-1 rounded-full bg-[#111827]" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
