// src/App.tsx
import { useEffect, useRef, useState } from "react";
import { Settings } from "lucide-react";
import Sidebar from "./components/Sidebar";
import BottomNav from "./components/BottomNav";
import TopBar from "./components/TopBar";
import Home from "./screens/Home";
import Chat from "./screens/Chat";
import Meals from "./screens/Meals";
import Pantry from "./screens/Pantry";
import Grocery from "./screens/Grocery";
import Progress from "./screens/Progress";
import Nutrition from "./screens/Nutrition";
import RecipeGenerator from "./screens/Recipegenerator";
import Recommendations from "./screens/Recommendations";
import History from "./screens/History";
import Placeholder from "./screens/Placeholder";
import type { ScreenId } from "./types";
import { useViewportScale } from "./hooks/useViewportScale";

const USER_NAME = "Victoria";
const DESIGN_WIDTH = 1512; // matches useViewportScale's DESIGN_WIDTH
const MOBILE_BREAKPOINT = 768; // matches Tailwind's `md`

/**
 * Wraps the desktop shell in a fixed width box and scales it with
 * transform so it always fits the actual window, instead of letting
 * fixed width rows (like the stat card strip in Home.tsx) run past
 * the edge on narrower screens. A ResizeObserver keeps the outer
 * wrapper's height in sync with the scaled content so nothing
 * overlaps or leaves blank space below.
 */
function ScaledDesktopShell({ children }: { children: React.ReactNode }) {
  const scale = useViewportScale();
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    if (!innerRef.current) return;
    const el = innerRef.current;
    const ro = new ResizeObserver((entries) => {
      setHeight(entries[0].contentRect.height * scale);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [scale]);

  return (
    <div style={{ width: "100%", overflow: "hidden", height }}>
      <div
        ref={innerRef}
        style={{
          width: DESIGN_WIDTH,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState<ScreenId>("home");
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= MOBILE_BREAKPOINT : true
  );
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${MOBILE_BREAKPOINT}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Jump back to the top whenever the active screen changes, instead
  // of keeping whatever scroll position the previous screen was at.
  // The chat screen scrolls its own outer wrapper (h-dvh overflow-y-auto),
  // every other screen scrolls the window/document, so reset both.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (outerRef.current) outerRef.current.scrollTop = 0;
  }, [active]);

  const screens: Record<ScreenId, React.ReactNode> = {
    home: <Home name={USER_NAME} go={setActive} />,
    chat: <Chat name={USER_NAME} />,
    meals: <Meals go={setActive} />,
    recipes: <RecipeGenerator />,
    pantry: <Pantry />,
    recommendations: <Recommendations />,
    nutrition: <Nutrition />,
    grocery: <Grocery />,
    history: <History />,
    progress: <Progress />,
    settings: (
      <Placeholder
        icon={Settings}
        title="Settings"
        description="Manage your household, preferences, and account — coming soon."
      />
    ),
  };

  const isChat = active === "chat";

  const shell = (
    <div className={`flex bg-[#F8F9F6] ${isChat ? "min-h-full" : "min-h-dvh"}`}>
      <Sidebar active={active} setActive={setActive} />
      <div className={`flex-1 flex flex-col min-w-0 ${isChat ? "min-h-0" : ""}`}>
        <div
          className={`flex flex-col flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-5 md:py-6 ${
            isChat ? "min-h-0" : "pb-28 md:pb-8"
          }`}
        >
          <TopBar active={active} />
          <div className={isChat ? "flex-1 min-h-0" : ""}>{screens[active]}</div>
        </div>
      </div>
      <BottomNav active={active} setActive={setActive} />
    </div>
  );

  const outerClass = isChat ? "h-dvh overflow-y-auto" : "min-h-dvh";

  // Mobile keeps the existing, already-responsive layout untouched.
  if (!isDesktop) {
    return (
      <div ref={outerRef} className={outerClass}>
        {shell}
      </div>
    );
  }

  // Desktop gets scaled to fit the real window width, so it looks
  // the same (same proportions, nothing cut off) on any screen size.
  return (
    <div ref={outerRef} className={outerClass}>
      <ScaledDesktopShell>{shell}</ScaledDesktopShell>
    </div>
  );
}