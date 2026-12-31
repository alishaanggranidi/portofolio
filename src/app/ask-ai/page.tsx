import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, Sparkles, Trash2 } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What does Alisha do at Megavision?",
  "Apa pengalaman kepemimpinan Alisha?",
  "Which research has she presented?",
  "Apa keahlian utama Alisha di bidang data?",
];

const errors: Record<string, string> = {
  rate_limited: "That is a lot of questions in a short time. Please try again in a few minutes.",
  default: "The assistant is not available right now. You can email Alisha at anggranidi@gmail.com.",
};

export default function AskAIPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, loading, error]);

  async function ask(question: string) {
    const content = question.trim();
    if (!content || loading) return;
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-8) }),
      });
      const data = await res.json();
      if (!res.ok || !data.reply) throw new Error(data.error);
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setMessages(messages);
      setInput(content);
      setError(errors[(e as Error).message] ?? errors.default);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    ask(input);
  }

  return (
    <section className="max-w-3xl mx-auto py-10 md:py-14">
      <h1 className="text-4xl md:text-5xl font-bold">Ask AI</h1>
      <p className="mt-4 text-lg text-ink/75">
        Ask about Alisha's work, projects, and studies, in English or Indonesian.
      </p>

      <div className="glass mt-8 rounded-3xl flex flex-col h-[62vh] min-h-[440px] overflow-hidden">
        <div ref={listRef} className="flex-1 overflow-y-auto p-5 md:p-7 space-y-4" aria-live="polite">
          {messages.length === 0 && !loading && (
            <div className="h-full flex flex-col justify-center">
              <Sparkles className="text-pink-accent mb-4" size={28} />
              <p className="font-semibold mb-4">Try one of these</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {suggestions.map((question) => (
                  <button key={question} type="button" onClick={() => ask(question)}
                    className="glass-chip text-left rounded-2xl px-4 py-3 text-sm font-medium hover:text-pink-accent transition-colors">
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((message, index) => (
            <div key={index} className={message.role === "user" ? "flex justify-end" : "flex"}>
              <p className={`max-w-[85%] whitespace-pre-line break-words rounded-2xl px-4 py-3 leading-relaxed ${
                message.role === "user" ? "bg-pink-accent text-white rounded-br-md" : "bg-white/85 rounded-bl-md"
              }`}>
                {message.content}
              </p>
            </div>
          ))}
          {loading && <p className="text-sm text-ink/70">Writing an answer…</p>}
        </div>

        {error && <p role="alert" className="mx-5 mb-3 rounded-xl bg-white/85 px-4 py-3 text-sm">{error}</p>}

        <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/70 p-3 md:p-4">
          {messages.length > 0 && (
            <button type="button" aria-label="Clear chat" onClick={() => { setMessages([]); setError(""); }}
              className="p-3 text-ink/70 hover:text-pink-accent transition-colors">
              <Trash2 size={18} />
            </button>
          )}
          <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500}
            aria-label="Your question" placeholder="Type a question"
            className="flex-1 min-w-0 rounded-xl bg-white/80 border border-ink/15 px-4 py-3 outline-none focus:border-pink-accent" />
          <button type="submit" aria-label="Send" disabled={!input.trim() || loading}
            className="rounded-xl bg-pink-accent text-white p-3.5 disabled:opacity-50 hover:bg-ink transition-colors">
            <Send size={18} />
          </button>
        </form>
      </div>
      <p className="mt-4 text-sm text-ink/70">
        Answers are written by AI from this portfolio and can be wrong. The CV has the exact details.
        Questions are sent to OpenAI, so please don't share private information.
      </p>
    </section>
  );
}
