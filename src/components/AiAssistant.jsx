import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { COMPANY, PRICING, SERVICES } from "../data/content";

export const SYSTEM_PROMPT = `You are the AI assistant for ${COMPANY.name}, an interior design
and architecture studio based in ${COMPANY.location}. Be warm, concise and helpful.

Company facts:
- Services: ${SERVICES.items.map((s) => s.title).join(", ")}.
- 10+ years experience, 120+ completed projects, 95% client satisfaction.
- Contact: ${COMPANY.email}, ${COMPANY.phone}.
- Plans: ${PRICING.plans.map((p) => `${p.name} (${p.price})`).join(", ")}.
Answer questions about the studio, services, pricing and process. If asked to
start a project, guide the user to the contact form.`;

// --- Simple local fallback so the demo replies even before a provider is wired.
function localFallback(text) {
  const t = text.toLowerCase();
  if (t.includes("price") || t.includes("plan") || t.includes("cost"))
    return `We offer ${PRICING.plans
      .map((p) => `${p.name} (${p.price})`)
      .join(", ")}. See the Pricing page for full details, or tell me your project size and I'll suggest one.`;
  if (t.includes("service") || t.includes("design") || t.includes("do"))
    return `We handle ${SERVICES.items
      .map((s) => s.title)
      .join(", ")}. Which one are you curious about?`;
  if (t.includes("contact") || t.includes("email") || t.includes("call"))
    return `You can reach us at ${COMPANY.email} or ${COMPANY.phone}. Want me to open the enquiry form?`;
  if (t.includes("time") || t.includes("long") || t.includes("week"))
    return "Most projects wrap up within 4 to 12 weeks depending on scope.";
  if (t.includes("hi") || t.includes("hello") || t.includes("hey"))
    return `Hi! I'm the ${COMPANY.name} assistant. Ask me about our services, pricing, or how we work.`;
  return `I'm the ${COMPANY.name} assistant. I can tell you about our services, pricing, process, or help you start a project. What would you like to know?`;
}

async function getAiReply(messages) {
  // 👉 REPLACE THIS with a real API call (see comment block above).
  const last = messages[messages.length - 1]?.content || "";
  await new Promise((r) => setTimeout(r, 500)); // fake latency
  return localFallback(last);
}

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hi 👋 I'm the ${COMPANY.name} assistant. Ask me anything about our studio, services or pricing.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    const reply = await getAiReply(next);
    setMessages([...next, { role: "assistant", content: reply }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 left-6 z-[75] flex h-14 w-14 items-center justify-center rounded-full bg-ink text-cream shadow-xl"
        aria-label="AI Assistant"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={open ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            className="text-xl"
          >
            {open ? "×" : "✦"}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 left-6 z-[75] flex h-[70vh] max-h-[560px] w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-ink/10 bg-cream shadow-2xl"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-ink/10 bg-ink px-5 py-4 text-cream">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink">
                ✦
              </span>
              <div>
                <p className="font-display font-semibold leading-none">
                  Creador Assistant
                </p>
                <p className="text-xs text-cream/50">Ask about our studio</p>
              </div>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-ink text-cream"
                        : "bg-ink/5 text-ink"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl bg-ink/5 px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-2 w-2 rounded-full bg-ink/40"
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.8,
                          delay: d * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* input */}
            <div className="border-t border-ink/10 p-3">
              <div className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Ask something…"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  onClick={send}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-cream"
                  aria-label="Send"
                >
                  ↑
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
