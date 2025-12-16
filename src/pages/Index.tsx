import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, MessageSquare, Sparkles } from "lucide-react";

const Index = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<
    { id: number; author: "You" | "Visitor"; text: string }[]
  >([
    { id: 1, author: "Visitor", text: "Hi! Is this a live chat?" },
    { id: 2, author: "You", text: "Hey there! Yes, how can I help?" },
  ]);
  const [draft, setDraft] = useState("");

  const sendMessage = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { id: Date.now(), author: "Visitor", text: trimmed }]);
    setDraft("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />

        {/* Subtle code icons & shapes in background */}
        <div className="pointer-events-none select-none text-xs font-mono text-primary/10">
          {/* </> */}
          <span className="absolute top-20 left-10 rotate-[-12deg]">
            {"</>"}
          </span>

          {/* {} */}
          <span className="absolute top-40 right-12 text-[0.7rem] rotate-[15deg]">
            {"{ }"}
          </span>

          {/* [] */}
          <span className="absolute bottom-32 left-1/5 text-[0.7rem] rotate-[10deg]">
            {"[ ]"}
          </span>

          {/* Small "code window" blocks */}
          <div className="absolute bottom-20 right-6 hidden sm:block rotate-[-8deg]">
            <div className="mb-1 h-3 w-16 rounded-md border border-primary/10 bg-background/60 backdrop-blur-sm" />
            <div className="flex gap-1">
              <div className="h-2 w-6 rounded-sm bg-primary/15" />
              <div className="h-2 w-8 rounded-sm bg-primary/5" />
              <div className="h-2 w-4 rounded-sm bg-primary/10" />
            </div>
          </div>

          <div className="absolute top-1/2 left-4 -translate-y-1/2 hidden md:block rotate-[6deg]">
            <div className="mb-1 h-3 w-14 rounded-md border border-primary/10 bg-background/60 backdrop-blur-sm" />
            <div className="flex gap-1">
              <div className="h-2 w-4 rounded-sm bg-primary/10" />
              <div className="h-2 w-7 rounded-sm bg-primary/5" />
            </div>
          </div>
        </div>
      </div>

      {/* Live chat button */}
      <button
        type="button"
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/60"
        aria-label="Open chat"
      >
        <MessageSquare className="h-5 w-5" />
      </button>

      {/* Chat modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={() => setChatOpen(false)}
            aria-hidden
          />
          <div className="relative w-full max-w-md rounded-2xl border border-border bg-card/95 shadow-2xl shadow-black/20">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Live Chat</p>
                  <p className="text-xs text-muted-foreground">Chat with Zakaria</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </div>

            <div className="max-h-[50vh] overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.author === "You" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm ${
                      msg.author === "You"
                        ? "bg-muted text-foreground"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <p className="text-[11px] opacity-70">{msg.author}</p>
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message..."
                  className="h-10 flex-1 rounded-lg border border-border bg-background px-3 text-sm text-foreground shadow-inner focus:border-primary focus:outline-none"
                />
                <Button size="sm" onClick={sendMessage}>
                  Send
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
        <div className="max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm opacity-0 animate-fade-in">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
            </span>
            <span>Available for work</span>
          </div>

          {/* Name */}
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground opacity-0 animate-slide-up sm:text-6xl md:text-7xl">
            Hi, I'm{" "}
            <span className="text-gradient">Zakaria Nounou</span>
          </h1>

          {/* Subtitle */}
          <p className="mb-6 flex items-center justify-center gap-3 text-lg text-muted-foreground opacity-0 animate-slide-up animate-delay-100 sm:text-xl">
            <Code2 className="h-5 w-5 text-primary" />
            <span className="flex items-center gap-2">
              <span role="img" aria-label="laptop">💻</span>
              <span>Fullstack Developer crafting fast, polished experiences</span>
              <span role="img" aria-label="sparkles">✨</span>
            </span>
          </p>

          {/* Description */}
          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-secondary-foreground opacity-0 animate-slide-up animate-delay-200 sm:text-lg">
            <span className="mr-2" role="img" aria-label="rocket">🚀</span>
            I build fast, reliable experiences with clean code and modern stacks.
            <br />
            <span className="mr-2" role="img" aria-label="sparkles">✨</span>
            Pixel-perfect UIs, smooth interactions, and performance-first thinking.
          </p>

          {/* Stats */}
          <div className="mb-10 grid grid-cols-1 gap-4 opacity-0 animate-slide-up animate-delay-250 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card/60 px-4 py-3 backdrop-blur-sm">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Projects
              </p>
              <p className="mt-1 text-2xl font-semibold text-foreground">
                +100
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/60 px-4 py-3 backdrop-blur-sm">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Clients
              </p>
              <p className="mt-1 text-2xl font-semibold text-foreground">
                +90
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/60 px-4 py-3 backdrop-blur-sm">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Big companies
              </p>
              <p className="mt-1 text-2xl font-semibold text-foreground">
                +10
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="opacity-0 animate-slide-up animate-delay-300">
            <Button variant="hero" size="lg">
              View My Projects
              <ArrowRight className="ml-1 h-5 w-5" />
            </Button>
          </div>

          {/* Tech stack hint */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-muted-foreground opacity-0 animate-fade-in animate-delay-400">
            <span className="rounded-md border border-border bg-card/30 px-3 py-1.5">React</span>
            <span className="rounded-md border border-border bg-card/30 px-3 py-1.5">TypeScript</span>
            <span className="rounded-md border border-border bg-card/30 px-3 py-1.5">Node.js</span>
            <span className="rounded-md border border-border bg-card/30 px-3 py-1.5">Tailwind</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Index;
