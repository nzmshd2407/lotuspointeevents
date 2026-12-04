import { useState, useRef, useEffect } from "react";
import { X, Send, Loader2, Paperclip, MessageSquare, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import chatbotAvatar from "@/assets/chatbot-avatar.png";
import { supabase } from "@/integrations/supabase/client";

type Attachment = { name: string; url: string; type: string };
type Msg = { role: "user" | "assistant"; content: string; attachments?: Attachment[] };

const QUICK_QUESTIONS = [
  "What is the venue capacity?",
  "How do I book a tour?",
  "What amenities are included?",
  "What types of events do you host?",
];

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! 👋 Welcome to Lotus Pointe. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [usedQuestions, setUsedQuestions] = useState<Set<string>>(new Set());
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const clickSound = useRef(new Audio("/sounds/chat-open.mp3"));

  // Agent connect state
  const [showAgentForm, setShowAgentForm] = useState(false);
  const [agentName, setAgentName] = useState("");
  const [agentEmail, setAgentEmail] = useState("");
  const [agentSending, setAgentSending] = useState(false);
  const [agentSent, setAgentSent] = useState(false);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      setAttachments((prev) => [...prev, { name: file.name, url, type: file.type }]);
    });
    e.target.value = "";
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const send = async (overrideText?: string) => {
    const text = (overrideText || input).trim();
    if ((!text && attachments.length === 0) || isLoading) return;
    setInput("");

    const currentAttachments = [...attachments];
    setAttachments([]);

    const displayContent = currentAttachments.length > 0 && !text
      ? `📎 Sent ${currentAttachments.length} file(s)`
      : text;

    const userMsg: Msg = { role: "user", content: displayContent, attachments: currentAttachments };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    if (overrideText) {
      setUsedQuestions((prev) => new Set([...prev, overrideText]));
    }

    let assistantSoFar = "";
    const upsertAssistant = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant" && prev.length > 1 && prev[prev.length - 2]?.role === "user") {
          return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    const aiContent = currentAttachments.length > 0
      ? `${text || ""}\n\n[User attached ${currentAttachments.length} file(s): ${currentAttachments.map(a => a.name).join(", ")}]`
      : text;

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [...messages.map(m => ({ role: m.role, content: m.content })), { role: "user", content: aiContent }],
        }),
      });

      if (!resp.ok || !resp.body) throw new Error("Failed to connect");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") { streamDone = true; break; }
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) upsertAssistant(content);
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I'm having trouble connecting. Please try again or call us directly!" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const connectToAgent = async () => {
    if (!agentName.trim() || !agentEmail.trim()) return;
    setAgentSending(true);

    try {
      // Build full conversation summary
      const conversationSummary = messages
        .map(m => `[${m.role === "user" ? "Client" : "Bot"}]: ${m.content}`)
        .join("\n\n");

      const fullContent = `🔗 Live Agent Request\n\nName: ${agentName}\nEmail: ${agentEmail}\n\n--- Chat History ---\n${conversationSummary}`;

      const { error } = await supabase.functions.invoke("send-inquiry", {
        body: { formType: "chat", name: agentName.trim(), email: agentEmail.trim(), notes: fullContent.slice(0, 5000) },
      });

      if (error) throw error;

      setAgentSent(true);
      setShowAgentForm(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Thank you, ${agentName}! ✨ Your conversation has been sent to our team. We'll reach out to you at **${agentEmail}** as soon as possible. In the meantime, feel free to keep asking questions here!`,
        },
      ]);
    } catch (e) {
      console.error("Failed to connect to agent:", e);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, we couldn't connect you right now. Please try again or call us directly!" },
      ]);
    } finally {
      setAgentSending(false);
    }
  };

  const remainingQuestions = QUICK_QUESTIONS.filter((q) => !usedQuestions.has(q));
  const showSuggestions = remainingQuestions.length > 0 && !isLoading;

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => {
            clickSound.current.currentTime = 0;
            clickSound.current.play();
            setOpen(true);
          }}
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full gold-gradient shadow-lg flex items-center justify-center hover:scale-105 transition-transform duration-300"
          aria-label="Open chat"
        >
          <MessageSquare size={24} className="text-primary-foreground" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-4rem)] rounded-2xl border border-border bg-background shadow-2xl flex flex-col overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="gold-gradient px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={chatbotAvatar} alt="Assistant" className="w-9 h-9 rounded-full object-cover ring-2 ring-white/30" />
              <div>
                <p className="font-semibold text-primary-foreground text-sm">Lotus Pointe Assistant</p>
                <p className="text-primary-foreground/70 text-xs">Ask us anything</p>
              </div>
            </div>
            <button aria-label="Close chat" onClick={() => setOpen(false)} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
                {m.role === "assistant" && (
                  <img src={chatbotAvatar} alt="" className="w-7 h-7 rounded-full object-cover shrink-0 mt-1" />
                )}
                <div className="max-w-[75%]">
                  {m.role === "user" && m.attachments && m.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-1.5 justify-end">
                      {m.attachments.map((att, ai) => (
                        att.type.startsWith("image/") ? (
                          <img key={ai} src={att.url} alt={att.name} className="w-20 h-20 rounded-lg object-cover border border-primary/20" />
                        ) : (
                          <div key={ai} className="flex items-center gap-1.5 bg-primary/10 rounded-lg px-2.5 py-1.5 text-xs text-primary">
                            <Paperclip size={12} />
                            <span className="truncate max-w-[100px]">{att.name}</span>
                          </div>
                        )
                      ))}
                    </div>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "gold-gradient text-primary-foreground rounded-br-md"
                        : "bg-muted text-foreground rounded-bl-md"
                    }`}
                  >
                    {m.role === "assistant" ? (
                      <div className="prose prose-sm max-w-none [&>p]:m-0">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    ) : (
                      m.content
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Quick question suggestions */}
            {showSuggestions && (
              <div className="flex flex-wrap gap-2 mt-2">
                {remainingQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="text-xs border border-primary/30 text-primary rounded-full px-3 py-1.5 hover:bg-primary/10 transition-colors duration-200"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start gap-2">
                <img src={chatbotAvatar} alt="" className="w-7 h-7 rounded-full object-cover shrink-0" />
                <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                  <Loader2 size={16} className="animate-spin text-muted-foreground" />
                </div>
              </div>
            )}

            {/* Agent connect form */}
            {showAgentForm && !agentSent && (
              <div className="bg-muted/50 border border-primary/20 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <UserCircle size={18} className="text-primary" />
                  <p className="text-sm font-medium">Connect with an Agent</p>
                </div>
                <p className="text-xs text-muted-foreground">Enter your details and we'll get back to you with a real person.</p>
                <input
                  aria-label="Your name"
                  autoComplete="name"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-background border border-border rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                />
                <input
                  aria-label="Your email"
                  autoComplete="email"
                  value={agentEmail}
                  onChange={(e) => setAgentEmail(e.target.value)}
                  placeholder="Your email"
                  type="email"
                  className="w-full bg-background border border-border rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                />
                <div className="flex gap-2">
                  <Button
                    onClick={connectToAgent}
                    disabled={!agentName.trim() || !agentEmail.trim() || agentSending}
                    size="sm"
                    className="flex-1 gold-gradient text-primary-foreground rounded-xl text-xs h-9"
                  >
                    {agentSending ? <Loader2 size={14} className="animate-spin" /> : "Send to Agent"}
                  </Button>
                  <Button
                    onClick={() => setShowAgentForm(false)}
                    variant="outline"
                    size="sm"
                    className="rounded-xl text-xs h-9"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Talk to agent button */}
          {!showAgentForm && !agentSent && messages.length > 2 && (
            <div className="px-3 pb-1">
              <button
                onClick={() => setShowAgentForm(true)}
                className="w-full text-xs text-primary hover:text-primary/80 font-medium py-1.5 flex items-center justify-center gap-1.5 transition-colors"
              >
                <UserCircle size={14} />
                Talk to a real agent
              </button>
            </div>
          )}

          {/* Attachment preview */}
          {attachments.length > 0 && (
            <div className="px-3 pt-2 flex gap-2 flex-wrap">
              {attachments.map((att, i) => (
                <div key={i} className="relative group">
                  {att.type.startsWith("image/") ? (
                    <img src={att.url} alt={att.name} className="w-14 h-14 rounded-lg object-cover border border-primary/20" />
                  ) : (
                    <div className="flex items-center gap-1 bg-muted rounded-lg px-2 py-1.5 text-xs text-foreground">
                      <Paperclip size={12} />
                      <span className="truncate max-w-[60px]">{att.name}</span>
                    </div>
                  )}
                  <button
                    aria-label={`Remove ${att.name}`}
                    onClick={() => removeAttachment(i)}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-border p-3 flex gap-2 items-end">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              multiple
              accept="image/*,.pdf,.doc,.docx,.txt,.xlsx,.pptx"
              className="hidden"
            />
            <div className="flex-1 flex items-center bg-muted rounded-full px-4 py-2.5 focus-within:ring-2 focus-within:ring-primary/30">
              <input
                aria-label="Chat message"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
                placeholder="Type a message"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                disabled={isLoading}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="shrink-0 text-muted-foreground hover:text-primary transition-colors ml-2"
                title="Attach files or photos"
                aria-label="Attach files or photos"
              >
                <Paperclip size={16} />
              </button>
            </div>
            <Button
              aria-label="Send message"
              onClick={() => send()}
              disabled={(!input.trim() && attachments.length === 0) || isLoading}
              size="icon"
              className="rounded-full gold-gradient h-10 w-10 shrink-0"
            >
              <Send size={16} />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}