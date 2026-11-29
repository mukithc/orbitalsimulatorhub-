/**
 * AstroBot AGI Chat — Production-ready chat UI with actions dispatch
 */

import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { planOracleMission } from "../../../../lib/astrobot/oracleAgent";

interface Message {
  role: "user" | "astrobot";
  text: string;
  actionStatus?: string;
  actions?: Array<{ type: string; payload: Record<string, unknown> }>;
  references?: Array<{ title: string; url: string; source?: string }>;
}

const WELCOME_QUESTIONS = [
  "Explain orbital mechanics.",
  "How do black holes work?",
  "Teach me the mathematics of spaceflight.",
  "Explain quantum navigation.",
  "Help me plan an orbital mission.",
];

const LEARNING_TOPICS = [
  { href: "/learn/orbital-mechanics", label: "Orbital mechanics" },
  { href: "/calculators", label: "Calculators" },
  { href: "/simulators/habitable-zone", label: "Habitable zone" },
];

const RESEARCH_LINKS = [
  { href: "/research/space-agi-lab", label: "Space-AGI lab" },
  { href: "/research/math-history", label: "Math history" },
  { href: "/exoplanets", label: "Exoplanets" },
];

interface AstroBotChatProps {
  userId?: string;
  pageContext?: string;
  onAction?: (action: { type: string; payload: Record<string, unknown> }) => void;
  onEngine?: (engine: "grok" | "local") => void;
  className?: string;
  layout?: "bench" | "workspace";
}

export function AstroBotChat({ userId = "anonymous", pageContext, onAction, onEngine, className = "", layout = "bench" }: AstroBotChatProps) {
  const sending = useRef(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [status, setStatus] = useState<"ready" | "grok" | "local">("ready");
  const scrollRef = useRef<HTMLDivElement>(null);
  const workspace = layout === "workspace";

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    if (topic) setInput(topic.slice(0, 600));
  }, []);

  const showPlan = (reply: string, actions: Array<{ type: string; payload: Record<string, unknown> }>, engine: "grok" | "local", references?: Message["references"]) => {
    onEngine?.(engine);
    setStatus(engine);
    setErrorText("");
    let applied = 0;
    for (const action of actions) {
      try { dispatchAction(action); applied++; } catch { break; }
    }
    const actionStatus = actions.length ? (applied === actions.length
      ? `Applied ${applied} simulator action(s).`
      : `Applied ${applied} of ${actions.length} actions. Open mission control and retry the remaining requests.`) : undefined;
    setMessages((m) => [...m, { role: "astrobot", text: reply, actions, actionStatus, references }]);
  };

  const dispatchAction = (action: { type: string; payload: Record<string, unknown> }) => {
    if (onAction) {
      onAction(action);
    } else {
      throw new Error("Open mission control to apply simulator actions.");
    }
  };

  const sendMessage = async (preset?: string) => {
    const text = (preset ?? input).trim();
    if (!text || sending.current) return;
    sending.current = true;

    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setLoading(true);

    try {
      const base = typeof window !== "undefined" ? "" : "";
      const res = await fetch(`${base}/api/astrobot/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          userId,
          pageContext,
          history: messages.slice(-10).map((m) => ({ role: m.role, content: m.text })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const err = data.error || "Something went wrong. Please try again.";
        setErrorText(err);
        setMessages((m) => [
          ...m,
          { role: "astrobot", text: err },
        ]);
        return;
      }

      const reply = data.reply || "I'm here to help with orbital mechanics and space!";
      const actions = Array.isArray(data.actions) ? data.actions : [];
      const references = Array.isArray(data.references) ? data.references.filter((r: { title?: string; url?: string }) => r && r.title && r.url) : undefined;
      showPlan(reply, actions, data.engine === "grok" ? "grok" : "local", references);
    } catch {
      const plan = planOracleMission(text);
      if (plan) {
        showPlan(plan.reply, plan.actions, "local");
      } else {
        setMessages((m) => [
          ...m,
          {
            role: "astrobot",
            text: "The tutor service is not running, so I can only prepare orbit commands here. Try: deploy an ISS-like satellite and a GPS orbit.",
          },
        ]);
      }
    } finally {
      sending.current = false;
      setLoading(false);
    }
  };

  const formatReply = (text: string) => {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          a: ({ href, children }) => {
            const external = href?.startsWith("http://") || href?.startsWith("https://");
            return (
              <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="text-[var(--accent-cyan)] hover:underline">
                {children}
              </a>
            );
          },
          p: ({ children }) => <p className="mt-2 first:mt-0">{children}</p>,
          code: ({ className, children }) => {
            const raw = String(children).replace(/\n$/, "");
            if (!className) return <code className="astro-inline-code">{children}</code>;
            return (
              <span className="astro-code">
                <button type="button" onClick={() => navigator.clipboard?.writeText(raw)}>Copy</button>
                <code className={className}>{raw}</code>
              </span>
            );
          },
        }}
      >
        {text}
      </ReactMarkdown>
    );
  };

  const statusLabel = loading ? "Answering" : status === "grok" ? "Grok" : status === "local" ? "Local tutor" : "Ready";
  const userTurns = messages.filter((m) => m.role === "user");

  const thread = (
    <>
      <div className={workspace ? "astro-thread" : "flex-1 overflow-y-auto p-4 space-y-4 min-h-[200px] max-h-[400px]"} ref={scrollRef}>
        {messages.length === 0 && workspace && (
          <div className="astro-welcome">
            <p className="astro-kicker">AstroBot</p>
            <h2>Your Intelligent Guide to the Universe</h2>
            <p>Ask a space question. Orbit numbers still come from the local engine. Open-ended answers need the tutor service.</p>
            <div className="astro-suggestions">
              {WELCOME_QUESTIONS.map((q) => (
                <button key={q} type="button" onClick={() => sendMessage(q)}>{q}</button>
              ))}
            </div>
          </div>
        )}
        {messages.length === 0 && !workspace && <div className="flex flex-wrap gap-2">
          {["Deploy an ISS-like satellite and a GPS orbit so I can compare them", "How fast would I orbit at 1,000 km altitude?", "Why do geostationary satellites never move in the sky?", "Plan a demo: one LEO, one MEO and one GEO satellite, playing at 8x speed"].map(prompt =>
            <button key={prompt} type="button" onClick={() => setInput(prompt)} className="rounded border border-cyan-500/30 p-2 text-left text-xs text-cyan-300">{prompt}</button>)}
        </div>}
        {messages.length === 0 && !workspace && (
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Grok is on this page. Ask it to deploy a LEO, MEO, or GEO orbit, or ask why that orbit is used.
          </p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-4 py-2 text-sm ${
                m.role === "user"
                  ? "rounded-br-none"
                  : "rounded-bl-none"
              }`}
              style={{
                background: m.role === "user" ? "var(--accent-cyan)" : "var(--bg-surface)",
                color: m.role === "user" ? "#0f172a" : "var(--text-primary)",
              }}
            >
              <div className="astro-md">{m.role === "astrobot" ? formatReply(m.text) : m.text}</div>
              {m.references && m.references.length > 0 && (
                <ul className="astro-refs">
                  {m.references.map((ref) => (
                    <li key={ref.url}><a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.title}{ref.source ? ` (${ref.source})` : ""}</a></li>
                  ))}
                </ul>
              )}
              {m.actions && m.actions.length > 0 && (
                <p className="text-xs mt-2 opacity-80">{m.actionStatus}</p>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-lg px-4 py-2 text-sm" style={{ background: "var(--bg-surface)", color: "var(--text-secondary)" }}>
              <span className="animate-pulse">Planning, calculating, checking. The reply arrives as one answer.</span>
            </div>
          </div>
        )}
        {errorText && !loading && (
          <p className="text-sm" style={{ color: "#f0a8a8" }} role="alert">{errorText}</p>
        )}
      </div>

      {workspace && messages.length > 0 && (
        <div className="astro-followups">
          {WELCOME_QUESTIONS.filter((q) => q !== userTurns.at(-1)?.text).slice(0, 3).map((q) => (
            <button key={q} type="button" onClick={() => setInput(q)}>{q}</button>
          ))}
        </div>
      )}

      <form className={workspace ? "astro-composer" : "p-4 border-t flex gap-2"} style={workspace ? undefined : { borderColor: "var(--border-color)" }} onSubmit={(e) => { e.preventDefault(); sendMessage(); }}>
        {workspace ? (
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Ask about an orbit, a mission, or a formula"
            rows={2}
          />
        ) : (
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder="Transmit a mission or ask about an orbit..."
            className="flex-1 rounded-lg px-4 py-2 text-sm border-2"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border-color)", color: "var(--text-primary)" }}
          />
        )}
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className={workspace ? "astro-send" : "px-4 py-2 rounded-lg font-bold text-sm disabled:opacity-50"}
          style={workspace ? undefined : { background: "var(--accent-cyan)", color: "#0f172a" }}
        >
          {workspace ? "Send" : "TRANSMIT"}
        </button>
      </form>
    </>
  );

  if (!workspace) {
    return (
      <div className={`flex flex-col rounded-xl border-2 overflow-hidden ${className}`} style={{ borderColor: "var(--border-color)", background: "var(--bg-card)" }}>
        <div className="p-4 border-b" style={{ borderColor: "var(--border-color)" }}>
          <h3 className="font-bold" style={{ color: "var(--text-primary)" }}>Grok</h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>Flies this simulator. Orbit numbers stay on the local engine.</p>
        </div>
        {thread}
      </div>
    );
  }

  return (
    <section className={`astro-workspace ${className}`}>
      <header className="astro-head">
        <div>
          <p className="astro-kicker">AstroBot</p>
          <h1>Space AI Tutor</h1>
        </div>
        <p className="astro-status" data-status={statusLabel}>{statusLabel}</p>
        <button type="button" className="astro-new" onClick={() => { setMessages([]); setInput(""); setErrorText(""); setStatus("ready"); }}>New conversation</button>
      </header>
      <aside className="astro-side">
        <p className="astro-kicker">This session</p>
        {userTurns.length === 0 ? <p className="astro-note">No earlier questions in this visit. Conversations are not saved on the server.</p> : (
          <ul>
            {userTurns.map((m, i) => <li key={`${i}-${m.text.slice(0, 24)}`}>{m.text}</li>)}
          </ul>
        )}
        <button type="button" className="astro-new" onClick={() => { setMessages([]); setInput(""); setErrorText(""); setStatus("ready"); }}>New chat</button>
        <p className="astro-kicker">Learning topics</p>
        {LEARNING_TOPICS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        <p className="astro-kicker">Research</p>
        {RESEARCH_LINKS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </aside>
      <div className="astro-main">{thread}</div>
    </section>
  );
}
