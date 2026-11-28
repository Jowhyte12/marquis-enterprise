"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import "./page.css";
import "./media-backgrounds.css";
import "./contact-actions.css";

type Message = { role: "agent" | "user"; text: string };

const replies: Record<string, string> = {
  support: "I can help plan a customer-support assistant that answers common questions from organization-approved information and hands complex queries to staff.",
  app: "I can help scope an accessible website, online store, booking experience, or app around your team's needs.",
  automation: "I can help map a repeatable workflow, such as enquiries, order follow-ups, or staff handoffs, and explore what could be automated.",
  integrate: "I can help plan a connection between the tools your team already uses. The right approach depends on those systems.",
};

const demoBookingUrl = "https://calendar.app.google/eLYpscw8537dmcaD6";

export default function Home() {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "agent", text: "Hi — I’m Maira, Nexora Systems’ project concierge for schools, online businesses, and hotels. What would you like to make easier?" },
  ]);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      if (motionPreference.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {
          video.dataset.playback = "poster";
        });
      }
    };

    updatePlayback();
    motionPreference.addEventListener("change", updatePlayback);
    return () => motionPreference.removeEventListener("change", updatePlayback);
  }, []);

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
      let reply = "I can help explore workflow automation, customer-support AI, websites, apps, or integrations for schools, online businesses, and hotels. What would save your team the most time?";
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
      <div className="top-note">Practical technology for schools, online businesses, and hotels. <a href={demoBookingUrl} target="_blank" rel="noopener noreferrer">Book a demo <span>→</span></a></div>

      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Nexora Systems home">
          <span className="brand-mark">N</span>
          <span>Nexora Systems<span>.</span></span>
        </a>
        <div className="nav-links">
          <a href="#services">What we do</a>
          <a href="#work">How it works</a>
          <a href="#about">About</a>
        </div>
        <button className="nav-assistant" type="button" onClick={() => setChatOpen(true)} aria-label="Open Maira assistant">
          Ask Maira <span>✦</span>
        </button>
      </nav>

      <section className="hero" id="top">
        <video
          ref={heroVideoRef}
          className="hero-video"
          muted
          loop
          playsInline
          preload="none"
          poster="/media/hero-systems.jpg"
          aria-hidden="true"
        >
          <source src="/media/hero-systems.mp4" type="video/mp4" />
        </video>
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">AI automation + digital systems for schools, online businesses, and hotels</p>
            <h1>Less busywork.<br />More <em>momentum.</em></h1>
            <p className="hero-lead">
              We help schools, online businesses, and hotels simplify repetitive work, respond to customers faster,
              and build digital tools around how they operate.
            </p>
          </div>

          <div className="hero-art" aria-label="Abstract portrait of a connected AI system">
            <div className="art-ring ring-one" />
            <div className="art-ring ring-two" />
            <div className="art-card">
              <span className="art-kicker">NEXORA SYSTEMS</span>
              <div className="art-orb">N<span>✦</span></div>
              <div className="art-status"><i /> AI project concierge</div>
            </div>
          </div>
        </div>
        <div className="hero-help">
          <h2>What would help your team?</h2>
          <a href="#services"><span className="help-icon coral">↗</span><strong>I want to automate a task we repeat.</strong><b>→</b></a>
          <button type="button" onClick={() => setChatOpen(true)}><span className="help-icon yellow">✦</span><strong>I want customers to get answers faster.</strong><b>→</b></button>
          <a href="#contact"><span className="help-icon blue">⌁</span><strong>I need a website, store, or app.</strong><b>→</b></a>
          <a href="#work"><span className="help-icon mint">◎</span><strong>I want to connect the tools my team uses.</strong><b>→</b></a>
        </div>
      </section>

      <section className="intro" id="services">
        <div className="section-shell">
          <p className="eyebrow navy">For schools, online businesses, and hotels</p>
          <h2>Better systems for<br />work that <em>matters.</em></h2>
          <div className="service-grid">
            <article className="service-card sky-card">
              <span className="card-number">01</span>
              <div className="card-symbol">✦</div>
              <h3>Workflow automation</h3>
              <p>Reduce repetitive work across enquiries, order follow-ups, bookings, reporting, and staff handoffs.</p>
              <a href="#contact">Explore automation <span>→</span></a>
            </article>
            <article className="service-card cream-card">
              <span className="card-number">02</span>
              <div className="card-symbol">◎</div>
              <h3>Customer-support AI</h3>
              <p>Help families, shoppers, and hotel guests find answers using approved information, with a clear handoff to staff.</p>
              <button type="button" onClick={() => setChatOpen(true)}>Meet Maira <span>→</span></button>
            </article>
            <article className="service-card yellow-card">
              <span className="card-number">03</span>
              <div className="card-symbol">⌁</div>
              <h3>Websites, portals & apps</h3>
              <p>Build accessible websites, online stores, booking experiences, portals, and apps that are easy to use.</p>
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
            <p>We start with a real workflow, such as school-family enquiries, online orders, or hotel guest requests, then scope a practical tool around the people who use it.</p>
          </div>
          <div className="process">
            <div><span>01</span><h3>Understand</h3><p>We find the bottleneck and define what better looks like.</p></div>
            <div><span>02</span><h3>Build</h3><p>We design, develop, and connect the right system.</p></div>
            <div><span>03</span><h3>Improve</h3><p>We test the outcome and refine it as your business grows.</p></div>
          </div>
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="about-visual">
          <div className="portrait-pattern" />
          <div className="portrait-letter">N</div>
          <div className="portrait-note"><i /> Independent AI developer</div>
        </div>
        <div className="about-copy">
          <p className="eyebrow navy">About Nexora Systems</p>
          <h2>Human direction.<br /><em>Digital capability.</em></h2>
          <p>We bring clarity to technical problems and build practical tools around the people who use them. From school communications to online sales and hotel guest services, we focus on useful workflows, helpful AI, and digital experiences shaped around your team.</p>
          <div className="capabilities">
            <div><strong>AI</strong><span>Agents & workflows</span></div>
            <div><strong>WEB</strong><span>Stores, sites & apps</span></div>
            <div><strong>API</strong><span>Systems & integrations</span></div>
          </div>
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <div>
          <p className="eyebrow navy">Start a project</p>
          <h2>What could your team<br /><em>do with more time?</em></h2>
        </div>
        <div className="contact-actions">
          <a className="contact-demo" href={demoBookingUrl} target="_blank" rel="noopener noreferrer" aria-label="Book a demo through Google Calendar">Book a demo <span>→</span></a>
          <a className="contact-email" href="mailto:nexorasystems15@gmail.com">nexorasystems15@gmail.com</a>
        </div>
      </section>

      <footer className="footer section-shell">
        <a className="brand" href="#top" aria-label="Nexora Systems home"><span className="brand-mark">N</span><span>Nexora Systems<span>.</span></span></a>
        <p>Nexora Systems · Practical systems for education, commerce, and hospitality.</p>
        <span>© 2026 NEXORA SYSTEMS</span>
      </footer>

      {chatOpen && (
        <div className="chat-panel" role="dialog" aria-label="Maira project concierge">
          <div className="chat-header">
            <div className="chat-avatar">M<span>✦</span></div>
            <div><strong>Maira</strong><small><i /> Project concierge</small></div>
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
              <button type="button" onClick={() => sendMessage("Help me automate a repetitive workflow")}>Workflow automation</button>
              <button type="button" onClick={() => sendMessage("Plan a customer-support assistant")}>Customer support AI</button>
            </div>
          )}
          <form className="chat-form" onSubmit={submit}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask Maira about a project…" aria-label="Message" />
            <button type="submit" aria-label="Send message">↑</button>
          </form>
        </div>
      )}
      {!chatOpen && (
        <button className="chat-launcher" type="button" onClick={() => setChatOpen(true)} aria-label="Open Maira project concierge">
          <span>✦</span><b>Maira</b>
        </button>
      )}
    </main>
  );
}
