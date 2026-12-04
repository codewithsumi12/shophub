"use client";

// The AI shopping assistant - a small chat widget in the
// bottom-right corner. It answers product questions using
// the /api/chat route, and the chat history is saved in
// localStorage so it stays after a refresh.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";

type ChatMessage = {
  role: string; // "user" or "assistant"
  text: string;
};

const FIRST_MESSAGE: ChatMessage = {
  role: "assistant",
  text: "Hi! I am the ShopHub assistant. Ask me things like 'I need headphones under $100' and I will find products for you."
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([FIRST_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // load the old chat from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("shophub-chat");
    if (saved) {
      try {
        const old = JSON.parse(saved);
        if (Array.isArray(old) && old.length > 0) {
          setMessages(old);
        }
      } catch (e) {
        // if the saved chat is broken, just keep the first message
      }
    }
  }, []);

  // save the chat and scroll to the bottom on new messages
  useEffect(() => {
    localStorage.setItem("shophub-chat", JSON.stringify(messages));
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  async function sendMessage() {
    const text = input.trim();
    if (text === "" || loading) return;
    const newMessages = [...messages, { role: "user", text: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      setMessages([
        ...newMessages,
        { role: "assistant", text: data.reply || "Sorry, I could not answer that." }
      ]);
    } catch (e) {
      setMessages([
        ...newMessages,
        { role: "assistant", text: "Sorry, something went wrong. Please try again." }
      ]);
    }
    setLoading(false);
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700 active:scale-95"
        aria-label="Chat with the shopping assistant"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-4 z-50 flex h-[30rem] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:right-6"
          >
            <div className="bg-slate-900 px-4 py-3 text-white">
              <p className="font-bold">Shopping Assistant</p>
              <p className="text-xs text-slate-300">
                Ask me about products, prices and categories
              </p>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-3 py-3">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={
                    msg.role === "user" ? "flex justify-end" : "flex justify-start"
                  }
                >
                  <div
                    className={
                      msg.role === "user"
                        ? "max-w-[80%] whitespace-pre-line rounded-2xl rounded-br-sm bg-blue-600 px-3.5 py-2.5 text-sm text-white"
                        : "max-w-[80%] whitespace-pre-line rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-sm text-slate-700 shadow-sm"
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <p className="text-xs text-slate-400">Assistant is typing...</p>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="flex items-center gap-2 border-t border-slate-200 px-3 py-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder="I need headphones under $100"
                className="flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
              />
              <button
                onClick={sendMessage}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
