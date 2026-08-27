// src/screens/Chat.tsx
import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Plus,
  Users,
  Zap,
  Soup,
  Calendar,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Copy,
  RotateCcw,
  Mic,
  Check,
  ShoppingCart,
  Send,
  Paperclip,
  AlertTriangle,
  Truck,
  Gauge,
  LayoutGrid,
  Archive,
  UtensilsCrossed,
  CircleCheck,
  ShoppingBasket,
  Target,
} from "lucide-react";
import { CHAT_SEED, PANTRY_ITEMS } from "../data";
import type { ChatMessage } from "../types";
import { motion, AnimatePresence } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Shared flat / professional styling — matches the redesigned Home    */
/* ------------------------------------------------------------------ */
const FLAT_CARD: React.CSSProperties = {
  background: "#FFFFFF",
  border: "1px solid #E7E7E0",
  borderRadius: 14,
  boxShadow: "none",
};

function MonoLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`uppercase tracking-widest text-[10.5px] font-semibold ${className}`}
      style={{ color: "#8A9188", fontFamily: "monospace", letterSpacing: "0.08em" }}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Local display type — adds a timestamp for rendering only, without   */
/* touching the shared ChatMessage type or any backend/data contracts. */
/* ------------------------------------------------------------------ */
interface DisplayMessage extends ChatMessage {
  time: string;
}

const SEED_WITH_TIME: DisplayMessage[] = CHAT_SEED.map((m, i) => ({
  ...m,
  time: i === 0 ? "2:14 PM" : "2:15 PM",
}));

function nowTime() {
  return new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

const SUGGESTION_CHIPS = [
  { icon: LayoutGrid, text: "Optimize for Budget" },
  { icon: Archive, text: "Check Pantry" },
  { icon: UtensilsCrossed, text: "Suggest a Recipe" },
];

const GREETING_SUGGESTIONS = [
  { icon: Users, text: "Feed my family of 5 tonight" },
  { icon: Zap, text: "High protein meals under 30 mins" },
  { icon: Soup, text: "I only have chicken and rice" },
  { icon: Calendar, text: "Plan meals for this week" },
];

/* ------------------------------------------------------------------ */
/* Message building blocks                                            */
/* ------------------------------------------------------------------ */

function UserMessage({ text }: { text: string }) {
  return (
    <div
      className="rounded-2xl px-5 py-4 text-[15px] leading-relaxed text-ink max-w-2xl mx-auto"
      style={{ background: "#EDEDE6" }}
    >
      {text}
    </div>
  );
}

function ReasoningRow({
  icon: Icon,
  iconColor,
  label,
  text,
}: {
  icon: typeof AlertTriangle;
  iconColor: string;
  label: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={14} style={{ color: iconColor, marginTop: 2 }} className="flex-shrink-0" />
      <div className="text-[13px] leading-relaxed text-ink">
        <span className="font-bold">{label}:</span> {text}
      </div>
    </div>
  );
}

function IntelligenceCard({ card }: { card: NonNullable<ChatMessage["card"]> }) {
  const missing = card.why.find((w) => /avoid|no /i.test(w)) ?? null;
  return (
    <div className="p-6" style={FLAT_CARD}>
      <p className="text-[15px] leading-relaxed text-ink">
        I've analyzed your pantry and put together a plan.{" "}
        <span className="font-bold">{card.title}</span> balances the goal with minimal active
        prep time (about {card.time}). It uses several ingredients you currently have in stock.
      </p>

      {/* Reasoning & Optimization */}
      <div className="rounded-2xl p-5 mt-5 space-y-3.5" style={{ background: "#F1F1EC" }}>
        <div className="flex items-center gap-2 mb-1">
          <Target size={13} className="text-ink-soft" />
          <MonoLabel>Reasoning &amp; Optimization</MonoLabel>
        </div>
        {card.why.slice(0, 3).map((w, i) => {
          const meta =
            i === 0
              ? { icon: AlertTriangle, color: "#B4553E", label: "Priority" }
              : i === 1
              ? { icon: CircleCheck, color: "#1F5C2E", label: "Pantry Match" }
              : { icon: ShoppingBasket, color: "#4B564A", label: "Missing" };
          return <ReasoningRow key={i} icon={meta.icon} iconColor={meta.color} label={meta.label} text={w} />;
        })}
      </div>

      {/* Recipe stat block */}
      <div className="rounded-2xl mt-5 p-5 flex items-center justify-between gap-4 flex-wrap" style={FLAT_CARD}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-paper">
            <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-display font-extrabold text-[16px] leading-snug">{card.title}</div>
            <div className="text-[12px] text-ink-soft mt-0.5">Serves 4 &middot; {card.time} active prep</div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="rounded-xl px-3.5 py-2 text-center" style={{ background: "#F1F1EC" }}>
            <div className="text-[9.5px] font-semibold text-ink-soft" style={{ fontFamily: "monospace" }}>
              COST
            </div>
            <div className="font-display font-bold text-[14px]">{card.cost}</div>
          </div>
          <div className="rounded-xl px-3.5 py-2 text-center" style={{ background: "#F1F1EC" }}>
            <div className="text-[9.5px] font-semibold text-ink-soft" style={{ fontFamily: "monospace" }}>
              TIME
            </div>
            <div className="font-display font-bold text-[14px]">{card.time}</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 mt-5">
        <button
          className="rounded-full px-5 py-2.5 text-[13px] font-bold flex items-center gap-1.5"
          style={{ background: "#141A12", color: "#fff" }}
        >
          Start Cooking
        </button>
        <button className="btn-ghost rounded-full px-5 py-2.5 text-[13px] font-bold flex items-center gap-1.5">
          <ShoppingCart size={13} />
          Add Missing to List
        </button>
      </div>
    </div>
  );
}

function FeedbackRow() {
  return (
    <div className="flex items-center gap-3 mt-3 text-ink-soft max-w-2xl mx-auto">
      <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-paper hover:text-green-700 transition-colors">
        <ThumbsUp size={14} />
      </button>
      <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-paper hover:text-red transition-colors">
        <ThumbsDown size={14} />
      </button>
      <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-paper hover:text-ink transition-colors">
        <Copy size={14} />
      </button>
      <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-paper hover:text-ink transition-colors">
        <RotateCcw size={14} />
      </button>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex gap-1 py-1 px-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-green-600"
          style={{ animation: `bounce-dot 1.2s ${i * 0.15}s infinite` }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Right sidebar — Household Context                                  */
/* ------------------------------------------------------------------ */

function HouseholdContext() {
  const soonest = PANTRY_ITEMS.filter((p) => p.status === "urgent" || p.status === "soon").sort((a, b) =>
    a.status === "urgent" ? -1 : b.status === "urgent" ? 1 : 0
  )[0];

  const calibrationPct = 92;

  return (
    <div className="hidden lg:flex flex-col gap-5 w-[280px] flex-shrink-0 overflow-y-auto fade-scroll pb-6">
      <div>
        <div className="font-display font-extrabold text-[20px] leading-tight">Household Context</div>
        <p className="text-[12.5px] text-ink-soft mt-1">Real-time intelligence feed.</p>
      </div>

      {/* Calibration */}
      <div className="p-5" style={FLAT_CARD}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Gauge size={13} className="text-ink-soft" />
            <MonoLabel>Calibration</MonoLabel>
          </div>
          <span className="font-display font-extrabold text-[15px]" style={{ color: "#C98A2C" }}>
            {calibrationPct}%
          </span>
        </div>
        <div className="h-[6px] w-full rounded-full overflow-hidden mb-3" style={{ background: "#EFEFE9" }}>
          <div className="h-full rounded-full" style={{ width: `${calibrationPct}%`, background: "#141A12" }} />
        </div>
        <p className="text-[12px] text-ink-soft leading-relaxed">
          Pantry utilization is high. 2 items require attention.
        </p>
      </div>

      {/* Upcoming Milestones */}
      <div>
        <MonoLabel className="block mb-3">Upcoming Milestones</MonoLabel>
        <div className="space-y-3">
          {soonest && (
            <div className="flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "#FBEAE6", color: "#B4553E" }}
              >
                <AlertTriangle size={15} />
              </div>
              <div>
                <div className="text-[13px] font-bold leading-tight">Expiring: {soonest.name}</div>
                <div className="text-[11.5px] text-ink-soft mt-0.5">
                  {soonest.status === "urgent" ? "Within 24 hours" : soonest.exp}
                </div>
              </div>
            </div>
          )}
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "#EAF3EC", color: "#1F5C2E" }}
            >
              <Truck size={15} />
            </div>
            <div>
              <div className="text-[13px] font-bold leading-tight">Grocery Delivery</div>
              <div className="text-[11.5px] text-ink-soft mt-0.5">Tomorrow, 10:00 AM – 12:00 PM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Snippets */}
      <div>
        <MonoLabel className="block mb-3">Saved Snippets</MonoLabel>
        <div className="overflow-hidden" style={FLAT_CARD}>
          <div className="relative h-32 w-full">
            <img
              src="/mealplan/chickpea-rice-peach-bowl.jpg"
              alt="Mediterranean Grain Bowl"
              className="w-full h-full object-cover"
            />
            <span
              className="absolute top-2.5 right-2.5 rounded-md px-2 py-1 text-[9.5px] font-bold uppercase"
              style={{ background: "rgba(255,255,255,0.95)", color: "#141A12", fontFamily: "monospace" }}
            >
              Lunch
            </span>
          </div>
          <div className="p-3.5">
            <div className="text-[13.5px] font-bold leading-snug">Mediterranean Grain Bowl</div>
            <div className="text-[11px] text-ink-soft mt-0.5">Saved from NYVO Chat 2 days ago.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main screen                                                        */
/* ------------------------------------------------------------------ */

export default function Chat({ name = "Victoria" }: { name?: string }) {
  const [messages, setMessages] = useState<DisplayMessage[]>(SEED_WITH_TIME);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "auto" }), 100);
      return;
    }
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 300);
  }, []);

  const send = async (text: string) => {
    if (!text.trim()) return;
    setError(null);
    setMessages((m) => [...m, { role: "user", text, time: nowTime() }]);
    setInput("");
    setTyping(true);

    try {
      const history = messages.map((m) => ({ role: m.role, text: m.text }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, history }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || "Something went wrong.");
      setTyping(false);
      setMessages((m) => [...m, { role: "nyvo", text: data.reply, time: nowTime() }]);
    } catch {
      setTyping(false);
      setError("NYVO couldn't respond just now. Please try again.");
      setMessages((m) => [
        ...m,
        { role: "nyvo", text: "Sorry, I ran into a problem reaching my brain just now. Mind trying that again?", time: nowTime() },
      ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <div className="flex h-full gap-6">
      {/* ============================== CENTER ============================== */}
      <div className="flex-1 min-w-0 flex flex-col h-full relative">
        <div ref={undefined} className="flex-1 overflow-y-auto overflow-x-hidden py-4">
          <div className="max-w-3xl mx-auto px-4">
            {messages.length === 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-10">
                <div className="flex items-center justify-center gap-1.5 mb-3">
                  <Sparkles size={12} className="text-green-700" />
                  <MonoLabel>Intelligence Synced</MonoLabel>
                </div>
                <h1 className="font-display text-[34px] md:text-[40px] font-extrabold leading-[1.1] tracking-tight max-w-xl mx-auto">
                  How can I optimize your household today?
                </h1>
                <div className="flex flex-wrap justify-center gap-2 mt-8">
                  {GREETING_SUGGESTIONS.map((s) => (
                    <button
                      key={s.text}
                      onClick={() => send(s.text)}
                      className="flex items-center gap-2 bg-white border border-line rounded-full px-4 py-2.5 text-[13px] font-medium text-ink transition-all duration-150 hover:-translate-y-0.5"
                    >
                      <s.icon size={14} className="text-green-700" />
                      {s.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="space-y-6">
              {messages.map((m, i) => {
                const isLast = i === messages.length - 1;
                return m.role === "user" ? (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <UserMessage text={m.text} />
                  </motion.div>
                ) : (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="flex items-center gap-1.5 mb-2.5">
                      <Sparkles size={12} className="text-green-700" />
                      <MonoLabel>NYVO Intelligence</MonoLabel>
                    </div>
                    {m.card ? (
                      <IntelligenceCard card={m.card} />
                    ) : (
                      <div className="p-5 text-[14.5px] leading-relaxed text-ink whitespace-pre-wrap" style={FLAT_CARD}>
                        {m.text}
                      </div>
                    )}
                    {isLast && !typing && <FeedbackRow />}
                  </motion.div>
                );
              })}

              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <Sparkles size={12} className="text-green-700" />
                    <MonoLabel>NYVO Intelligence</MonoLabel>
                  </div>
                  <div className="inline-block px-4 py-3" style={FLAT_CARD}>
                    <TypingDots />
                  </div>
                </motion.div>
              )}

              <div ref={endRef} />
            </div>
          </div>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="shrink-0 px-4 pb-2">
            <div className="max-w-3xl mx-auto text-[12px] text-red bg-[#FBEAE6] rounded-xl px-3.5 py-2.5">{error}</div>
          </motion.div>
        )}

        {/* ---- Suggestion chips + input ---- */}
        <div className="shrink-0 bg-[#F8F9F6] pt-2 pb-3 md:pb-3 pb-[calc(80px+env(safe-area-inset-bottom))]">
          <div className="max-w-3xl mx-auto px-4">
            <div className="flex flex-wrap gap-2 mb-3">
              {SUGGESTION_CHIPS.map((c) => (
                <button
                  key={c.text}
                  onClick={() => send(c.text)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-ink transition-all duration-150 hover:-translate-y-0.5"
                  style={{ background: "#fff", border: "1px solid #E7E7E0" }}
                >
                  <c.icon size={13} className="text-ink-soft" />
                  {c.text}
                </button>
              ))}
            </div>

            <div
              className="flex items-end gap-2 bg-white rounded-2xl border px-3 py-2"
              style={{ borderColor: "#E7E7E0" }}
            >
              <button className="w-9 h-9 rounded-full flex items-center justify-center text-ink-soft hover:bg-paper transition-colors flex-shrink-0">
                <Plus size={18} />
              </button>
              <textarea
                ref={inputRef as any}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask NYVO to plan, optimize, or check inventory..."
                className="flex-1 outline-none text-[14px] bg-transparent resize-none py-2 min-h-[40px] max-h-[120px]"
                rows={1}
                style={{ lineHeight: "1.5" }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = "auto";
                  target.style.height = Math.min(target.scrollHeight, 120) + "px";
                }}
              />
              <button className="w-9 h-9 rounded-full flex items-center justify-center text-ink-soft hover:bg-paper transition-colors flex-shrink-0">
                <Mic size={17} />
              </button>
              <button
                onClick={() => send(input)}
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-150"
                style={{
                  background: input.trim() ? "#141A12" : "#F0F0EB",
                  color: input.trim() ? "#fff" : "#8A9188",
                }}
              >
                <Send size={17} />
              </button>
            </div>
            <p className="text-[10px] text-ink-soft text-center mt-2">
              NYVO AI can make mistakes. Consider verifying important nutritional information.
            </p>
          </div>
        </div>
      </div>

      {/* ============================== RIGHT SIDEBAR ============================== */}
      <HouseholdContext />
    </div>
  );
}