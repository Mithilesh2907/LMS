// LibraryAssistantTailwind.jsx
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { X } from "lucide-react";
import { useChat } from "../context/ChatContext";

const TypingIndicator = () => (
  <div className="flex gap-1 text-2xl">
    <span className="animate-pulse">.</span>
    <span className="animate-pulse delay-150">.</span>
    <span className="animate-pulse delay-300">.</span>
  </div>
);

function parseBookReply(text) {
  if (!text || /not available|no books/i.test(text)) return null;
  const blocks = text
    .split(/\n(?=\d+\.\s+Title:)/)
    .map((b) => b.trim())
    .filter(Boolean);

  const items = [];
  for (const block of blocks) {
    const title = block.match(/Title:\s*(.*)/i)?.[1]?.trim();
    const author = block.match(/Author:\s*(.*)/i)?.[1]?.trim();
    const copies = block.match(/Copies:\s*(.*)/i)?.[1]?.trim();
    const location = block.match(/Location:\s*(.*)/i)?.[1]?.trim();
    const maxPages = block.match(/Max Pages:\s*(.*)/i)?.[1]?.trim();

    if (title) items.push({ title, author, copies, location, maxPages });
  }
  return items.length ? items : null;
}

export default function LibraryAssistantTailwind() {
  const { isOpen, closeChat } = useChat();
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const apiBase = "https://library-ai-backend.onrender.com";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendQuery() {
    if (!query.trim() || loading) return;
    setMessages((m) => [...m, { role: "user", text: query }]);
    setQuery("");
    setLoading(true);

    try {
      const res = await axios.post(`${apiBase}/ask-ai`, { query });
      setMessages((m) => [
        ...m,
        { role: "ai", text: res.data.reply || "No response" },
      ]);
    } catch {
      setMessages((m) => [...m, { role: "ai", text: "Network error" }]);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendQuery();
    }
  }

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-slate-950 text-slate-200 font-sans shadow-2xl border-l border-slate-800 flex flex-col z-[60] transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"
        }`}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 grid place-items-center rounded-xl bg-blue-600 font-bold text-white">
            AI
          </div>
          <div>
            <h1 className="text-lg font-semibold">Library AI</h1>
            <p className="text-xs text-slate-400 font-medium">
              Powered by IBM watsonx
            </p>
          </div>
        </div>
        <button
          onClick={closeChat}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
        >
          <X size={20} />
        </button>
      </header>

      {/* Chat */}
      <main className="flex-1 overflow-y-auto px-6 py-6 scrollbar-none">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 mt-12 opacity-60">
            <div className="text-4xl mb-4">📚</div>
            <p className="text-sm">
              Ask about books, availability,<br />or academic topics
            </p>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex mb-4 ${m.role === "user" ? "justify-end" : "justify-start"
              }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed break-words ${m.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-900 border border-slate-800 shadow-sm"
                }`}
            >
              {m.role === "ai" ? (
                (() => {
                  const books = parseBookReply(m.text);
                  if (books) {
                    return (
                      <div className="grid gap-3">
                        {books.map((b, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-3"
                          >
                            <div className="font-bold mb-1 text-white">{b.title}</div>
                            {b.author && (
                              <div className="text-sm text-slate-300">
                                <span className="text-blue-400 font-semibold">
                                  Author:
                                </span>{" "}
                                {b.author}
                              </div>
                            )}
                            {b.copies && (
                              <div className="text-sm text-slate-300">
                                <span className="text-blue-400 font-semibold">
                                  Copies:
                                </span>{" "}
                                {b.copies}
                              </div>
                            )}
                            {b.location && (
                              <div className="text-sm text-slate-300">
                                <span className="text-blue-400 font-semibold">
                                  Location:
                                </span>{" "}
                                {b.location}
                              </div>
                            )}
                            {b.maxPages && (
                              <div className="text-sm text-slate-300">
                                <span className="text-blue-400 font-semibold">
                                  Max Pages:
                                </span>{" "}
                                {b.maxPages}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    );
                  }
                  return (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      className="prose prose-invert prose-sm max-w-none text-slate-200"
                    >
                      {m.text}
                    </ReactMarkdown>
                  );
                })()
              ) : (
                m.text
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex mb-4 justify-start">
            <div className="rounded-2xl px-4 py-3 bg-slate-900 border border-slate-800">
              <TypingIndicator />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </main>

      {/* Input */}
      <footer className="p-4 border-t border-slate-800 bg-slate-900">
        <div className="flex gap-2">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask Library AI..."
            className="flex-1 resize-none rounded-xl border border-slate-800 bg-slate-950 text-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition-shadow h-20"
          />
          <button
            onClick={sendQuery}
            className="px-4 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-lg active:scale-95 flex items-center justify-center"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}

