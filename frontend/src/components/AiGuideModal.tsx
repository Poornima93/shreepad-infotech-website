"use client";

import { Bot, Send, Sparkles, X } from "lucide-react";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type ChatMessage = { role: "assistant" | "user"; content: string };

type AiGuideModalProps = {
  open: boolean;
  initialPrompt?: string;
  onClose: () => void;
};

const starterPrompts = [
  "How should we start a practical AI automation pilot?",
  "Modernize a legacy system to cloud with zero downtime",
  "Security posture review for our web platform",
];

const initialMessages: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Hi, I’m Julia, Shreepad Infotech’s AI assistant. Tell me about a business challenge or technology goal, and I’ll help you find a practical place to start.",
  },
];

function localFallbackReply(message: string): string {
  const text = message.toLowerCase();
  if (/(ai|automation|llm|data|analytics)/.test(text)) {
    return "Start by identifying one repetitive, insight-heavy workflow and auditing data readiness and access permissions. A 4-week discovery and proof-of-concept with human-in-the-loop checkpoints lets you validate ROI safely before scaling.";
  }
  if (/(cloud|migrate|devops|infrastructure|legacy)/.test(text)) {
    return "Begin with an architecture and workload dependency review, then adopt a phased strangler-pattern migration backed by Infrastructure as Code and automated CI/CD to minimize cutover risk.";
  }
  if (/(security|cyber|zero.?trust|compliance|risk|audit)/.test(text)) {
    return "A practical starting point is a Zero-Trust security review across identity, APIs, cloud configurations, and software dependencies. Julia can help you shape that into a prioritized remediation roadmap tied to your compliance goals.";
  }
  if (/(website|web site|mobile|app|application|product|portal|digital)/.test(text)) {
    return "Let’s align on your target users, core workflows, and integration needs. A focused product discovery sprint can turn that into a clear UX plan, dependable architecture, and a practical first release.";
  }
  if (/(support|helpdesk|operations|uptime|quality|testing|qa)/.test(text)) {
    return "A practical first step is to map the support or quality bottlenecks, then prioritize monitoring, automated regression checks, and clear service targets so your team can improve reliability without slowing delivery.";
  }
  return "A great first step is clarifying the business outcome you want, the people and workflows involved, and your current technical constraints. Shreepad Infotech can shape that into an actionable plan across Digital Engineering, AI & Data, Cloud, or Cybersecurity.";
}

export default function AiGuideModal({ open, initialPrompt = "", onClose }: AiGuideModalProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [loading, setLoading] = useState(false);
  const autoSubmittedPrompt = useRef("");

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const submitQuestion = useCallback(async (questionText: string) => {
    const question = questionText.trim();
    if (!question || loading) return;

    setMessages((current) => [...current, { role: "user", content: question }]);
    setPrompt("");
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error("Using Julia’s built-in recommendations");
      const response = await fetch(`${apiUrl}/api/consultation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      if (!response.ok) throw new Error("API unavailable");
      const data = (await response.json()) as { reply: string };
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: localFallbackReply(question) },
      ]);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  useEffect(() => {
    if (!open) {
      autoSubmittedPrompt.current = "";
      return;
    }
    const question = initialPrompt.trim();
    if (!question || autoSubmittedPrompt.current === question) return;
    autoSubmittedPrompt.current = question;
    setPrompt(question);
    void submitQuestion(question);
  }, [open, initialPrompt, submitQuestion]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitQuestion(prompt);
  }

  if (!open) return null;

  return (
    <div
      className="chat-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Chat with Julia, Shreepad Infotech AI assistant"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="chat-panel">
        <div className="chat-header">
          <div className="chat-avatar" aria-hidden="true">
            <Bot size={20} />
          </div>
          <div className="chat-identity">
            <strong>Julia</strong>
            <span className="julia-status"><span className="julia-status-dot" /> AI ASSISTANT · HERE TO HELP</span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close Julia assistant">
            <X size={20} />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`chat-message ${message.role}`}>
              {message.content}
            </div>
          ))}
          {loading && (
            <div className="chat-message assistant typing">
              Julia is preparing a response<span className="julia-thinking" aria-hidden="true"> •••</span>
            </div>
          )}
        </div>

        <div className="chat-starters">
          {starterPrompts.map((item) => (
            <button
              key={item}
              type="button"
              className="chat-starter-chip"
              onClick={() => void submitQuestion(item)}
              disabled={loading}
            >
              <Sparkles size={12} />
              <span>{item}</span>
            </button>
          ))}
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <input
            aria-label="Your project idea"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Ask Julia about your initiative or challenge..."
          />
          <button type="submit" aria-label="Send message to Julia" disabled={loading || !prompt.trim()}>
            <Send size={17} />
          </button>
        </form>
        <span className="chat-disclaimer">
          Initial architecture suggestions only. Contact our team for a formal engagement assessment.
        </span>
      </div>
    </div>
  );
}
