"use client";

import { FormEvent, useState } from "react";
import "./page.css";

type Message = { role: "agent" | "user"; text: string };

const replies: Record<string, string> = {
  support: "I can build an AI support agent that answers FAQs, qualifies leads, and brings in your team when a person needs to step in.",
  app: "I build fast, accessible websites and custom applications around clear business goals — from first wireframe to launch.",
  automation: "I connect your CRM, inbox, spreadsheets, forms, and internal tools so repetitive work happens automatically.",
  integrate: "I connect the tools you already use with APIs and reliable workflow systems, keeping your data consistent across teams.",
};

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "agent", text: "Hi — I’m Maira, Marquis Enterprise’s AI concierge. How can I help you today?" },
  ]);

  async function sendMessage(text: string) {
    const message = text.trim();
    if (!message || chatLoading) return;
    setMessages((current) => [...current, { role: "user", text: message }]);
    setInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: messages }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Maira could not respond.");
      setMessages((current) => [...current, { role: "agent", text: data.reply }]);
    } catch {
      const value = message.toLowerCase();
      let reply = "That’s a strong place to start. I can help with strategy, development, AI agents, integrations, or business automation.";
      if (value.includes("support") || value.includes("customer")) reply = replies.support;
      else if (value.includes("app") || value.includes("website") || value.includes("build")) reply = replies.app;
      else if (value.includes("automat") || value.includes("workflow")) reply = replies.automation;
      else if (value.includes("integrat") || value.includes("crm") || value.includes("api")) reply = replies.integrate;
      setMessages((current) => [
        ...current,
        { role: "agent", text: reply },
      ]);
    } finally {
      setChatLoading(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <main>
      <div className="top-note">Practical AI. Built for real businesses. <a href="#contact">Let’s talk <span>→</span></a></div>

      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Marquis Enterprise home">
          <span className="brand-mark">M</span>
          <span>Marquis Enterprise<span>.</span></span>
        </a>
        <div className="nav-links">
          <a href="#services">What I do</a>
          <a href="#work">How it works</a>
          <a href="#about">About</a>
        </div>
        <button className="nav-assistant" type="button" onClick={() => setChatOpen(true)} aria-label="Open Maira assistant">
          Ask Maira <span>✦</span>
        </button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Developer + AI automation architect</p>
            <h1>Less busywork.<br />More <em>momentum.</em></h1>
            <p className="hero-lead">
              I’m Marquis. I build digital systems, intelligent customer support, and practical automations
              that help businesses work smarter.
            </p>
          </div>

          <div className="hero-art" aria-label="Abstract portrait of a connected AI system">
            <div className="art-ring ring-one" />
            <div className="art-ring ring-two" />
            <div className="art-card">
              <span className="art-kicker">MARQUIS ENTERPRISE</span>
              <div className="art-orb">M<span>✦</span></div>
              <div className="art-status"><i /> 24/7 working for you</div>
            </div>
          </div>
        </div>
        <div className="hero-help">
          <h2>How can I help?</h2>
          <a href="#services"><span className="help-icon coral">↗</span><strong>I need to automate my business.</strong><b>→</b></a>
          <button type="button" onClick={() => setChatOpen(true)}><span className="help-icon yellow">✦</span><strong>I want an AI customer agent.</strong><b>→</b></button>
          <a href="#contact"><span className="help-icon blue">⌁</span><strong>I need a website or app.</strong><b>→</b></a>
          <a href="#work"><span className="help-icon mint">◎</span><strong>I want to connect my tools.</strong><b>→</b></a>
        </div>
      </section>

      <section className="intro" id="services">
        <div className="section-shell">
          <p className="eyebrow navy">What I do</p>
          <h2>Technology that makes<br />the work <em>feel lighter.</em></h2>
          <div className="service-grid">
            <article className="service-card sky-card">
              <span className="card-number">01</span>
              <div className="card-symbol">✦</div>
              <h3>AI automation</h3>
              <p>Put repeatable work on autopilot across leads, operations, reports, and customer communication.</p>
              <a href="#contact">Explore automation <span>→</span></a>
            </article>
            <article className="service-card cream-card">
              <span className="card-number">02</span>
              <div className="card-symbol">◎</div>
              <h3>Customer AI</h3>
              <p>Give people fast, accurate support with an AI agent trained on your brand and knowledge.</p>
              <button type="button" onClick={() => setChatOpen(true)}>Meet Maira <span>→</span></button>
            </article>
            <article className="service-card yellow-card">
              <span className="card-number">03</span>
              <div className="card-symbol">⌁</div>
              <h3>Web & app systems</h3>
              <p>Create accessible, polished digital experiences that are easy to use and built to grow.</p>
              <a href="#contact">Start a project <span>→</span></a>
            </article>
          </div>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-shell work-grid">
          <div className="work-copy">
            <p className="eyebrow light">How it works</p>
            <h2>A clear path from<br /><em>problem to progress.</em></h2>
            <p>I listen closely, remove complexity, and build the smallest useful system that creates the biggest real-world impact.</p>
          </div>
          <div className="process">
            <div><span>01</span><h3>Understand</h3><p>We find the bottleneck and define what better looks like.</p></div>
            <div><span>02</span><h3>Build</h3><p>I design, develop, and connect the right system.</p></div>
            <div><span>03</span><h3>Improve</h3><p>We test the outcome and refine it as your business grows.</p></div>
          </div>
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="about-visual">
          <div className="portrait-pattern" />
          <div className="portrait-letter">M</div>
          <div className="portrait-note"><i /> Independent AI developer</div>
        </div>
        <div className="about-copy">
          <p className="eyebrow navy">About Marquis Enterprise</p>
          <h2>Human direction.<br /><em>Digital capability.</em></h2>
          <p>I bring clarity to technical problems. Whether the answer is a simple workflow or a complete AI platform, I focus on tools that are understandable, useful, and built around people.</p>
          <div className="capabilities">
            <div><strong>AI</strong><span>Agents & workflows</span></div>
            <div><strong>WEB</strong><span>Apps & websites</span></div>
            <div><strong>API</strong><span>Tools & integrations</span></div>
          </div>
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div>
          <p className="eyebrow navy">Start a project</p>
          <h2>What could you<br /><em>do with more time?</em></h2>
        </div>
        <a href="mailto:johnonuoha70@gmail.com">johnonuoha70@gmail.com <span>→</span></a>
      </section>

      <footer className="footer section-shell">
        <a className="brand" href="#top" aria-label="Marquis Enterprise home"><span className="brand-mark">M</span><span>Marquis Enterprise<span>.</span></span></a>
        <p>Marquis Enterprise · AI systems built with purpose.</p>
        <span>© 2026 MARQUIS ENTERPRISE</span>
      </footer>

      {chatOpen && (
        <div className="chat-panel" role="dialog" aria-label="Maira AI customer care">
          <div className="chat-header">
            <div className="chat-avatar">M<span>✦</span></div>
            <div><strong>Maira</strong><small><i /> AI customer care</small></div>
            <button type="button" onClick={() => setChatOpen(false)} aria-label="Close chat">×</button>
          </div>
          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div className={`message ${message.role}`} key={`${message.role}-${index}`}>
                {message.role === "agent" && <span className="message-mark">M</span>}
                <p>{message.text}</p>
              </div>
            ))}
          </div>
          {messages.length === 1 && (
            <div className="quick-replies">
              <button type="button" onClick={() => sendMessage("Automate my customer support")}>Customer support</button>
              <button type="button" onClick={() => sendMessage("Build me a website")}>Build a website</button>
            </div>
          )}
          <form className="chat-form" onSubmit={submit}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask Maira anything…" aria-label="Message" />
            <button type="submit" aria-label="Send message">↑</button>
          </form>
        </div>
      )}
      {!chatOpen && (
        <button className="chat-launcher" type="button" onClick={() => setChatOpen(true)} aria-label="Open Maira AI chat">
          <span>✦</span><b>Maira</b>
        </button>
      )}
    </main>
  );
}
