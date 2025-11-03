"use client";

import { useState, useRef, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";

export default function ChatPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleAsk() {
    if (!question.trim()) return;
    setLoading(true);

    const userMsg = { role: "user", content: question };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");

    try {
      const res = await fetch("http://127.0.0.1:8000/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: question }),
      });

      const data = await res.json();
      const botMsg = { role: "assistant", content: data.answer || "No answer returned." };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Error:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Failed to fetch response from server." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col h-screen bg-neutral-950 text-neutral-100">
      {/* Header */}
      <header className="p-4 border-b border-neutral-800 text-center text-lg font-semibold bg-neutral-950/80 backdrop-blur">
        Legal Ease - Chat
      </header>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 scrollbar-thin scrollbar-thumb-neutral-800">
        {messages.map((msg, i) => (
          <div key={i} className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-neutral-800 border border-neutral-700 text-neutral-100 rounded-bl-none"
              }`}
            >
              {msg.role === "assistant" ? (
                <div className="prose prose-invert max-w-none prose-p:mb-2 prose-li:my-0">
                  <ReactMarkdown
                    components={{
                      strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                      code: ({ children }) => (
                        <code className="bg-neutral-900 px-1.5 py-0.5 rounded text-blue-400 text-sm">
                          {children}
                        </code>
                      ),
                      li: ({ children }) => <li className="ml-4 list-disc">{children}</li>,
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                </div>
              ) : (
                msg.content
              )}
            </div>
          </div>
        ))}
        {loading && <div className="text-neutral-400 text-sm animate-pulse">Thinking...</div>}
        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      <footer className="border-t border-neutral-800 bg-neutral-950/80 backdrop-blur p-4">
        <div className="max-w-3xl mx-auto flex items-end gap-3">
          <Textarea
            placeholder="Ask a question about DPDP or IT Act..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleAsk();
              }
            }}
            className="flex-grow resize-none bg-neutral-900 text-neutral-100 border-neutral-700 focus-visible:ring-neutral-600 rounded-xl min-h-[44px] max-h-[200px] overflow-y-auto"
          />
          <Button
            onClick={handleAsk}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-all disabled:opacity-50"
          >
            Send
          </Button>
        </div>
        <p className="text-center text-xs text-neutral-500 mt-2">
          LegalEase may not be 100% accurate. Verify legal advice from official sources.
        </p>
      </footer>
    </main>
  );
}