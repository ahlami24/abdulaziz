import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { getHealth, sendChat } from "../api";
import { chatWelcome, suggestedQuestions } from "../data/content";

function nextId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function ChatWidget({ open, onOpenChange }) {
  const titleId = useId();
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const threadRef = useRef(null);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [lastQuestion, setLastQuestion] = useState("");
  const [availability, setAvailability] = useState("unknown");

  const unavailable = availability === "offline" || availability === "unconfigured";
  const hasConversation = messages.length > 0;

  function refreshAvailability(isCancelled = () => false) {
    getHealth()
      .then((health) => {
        if (isCancelled()) {
          return;
        }
        setAvailability(health.assistant_configured ? "ready" : "unconfigured");
      })
      .catch(() => {
        if (!isCancelled()) {
          setAvailability("offline");
        }
      });
  }

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    function onKeyDown(event) {
      if (event.key === "Escape") {
        onOpenChange(false);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }
      const focusable = [
        ...panelRef.current.querySelectorAll(
          "button:not([disabled]), textarea:not([disabled]), a[href]",
        ),
      ];
      if (focusable.length === 0) {
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    let cancelled = false;
    refreshAvailability(() => cancelled);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open || !threadRef.current) {
      return;
    }
    threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [open, messages, sending, error]);

  async function submit(text) {
    const question = text.trim();
    if (!question || sending || unavailable) {
      return;
    }

    const history = messages
      .filter((item) => item.role === "user" || item.role === "assistant")
      .slice(-6)
      .map(({ role, content }) => ({ role, content }));

    setMessages((current) => [
      ...current,
      { id: nextId(), role: "user", content: question },
    ]);
    setDraft("");
    setError("");
    setLastQuestion(question);
    setSending(true);

    try {
      const reply = await sendChat(question, history);
      setMessages((current) => [
        ...current,
        { id: nextId(), role: "assistant", content: reply },
      ]);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "The assistant could not answer that. Please try again.",
      );
    } finally {
      setSending(false);
    }
  }

  function onInputKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit(draft);
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          className="chat-toggle"
          onClick={() => onOpenChange(true)}
        >
          <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
          Ask Abdulaziz
        </button>
      )}

      {open && (
        <div className="chat-layer">
          <button
            type="button"
            className="chat-backdrop"
            tabIndex={-1}
            aria-label="Close Ask Abdulaziz"
            onClick={() => onOpenChange(false)}
          />
          <section
            ref={panelRef}
            className="chat-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <header className="chat-header">
              <div>
                <p className="eyebrow">Portfolio assistant</p>
                <h2 id={titleId}>Ask Abdulaziz</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => onOpenChange(false)}
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </header>

            <div className="chat-thread" ref={threadRef} aria-live="polite">
              <p className="chat-welcome">{chatWelcome}</p>

              {availability === "unconfigured" && (
                <p className="chat-banner" role="status">
                  The assistant is not configured on this server yet. You can still
                  reach Abdulaziz from the{" "}
                  <a href="#contact" onClick={() => onOpenChange(false)}>
                    contact section
                  </a>
                  .
                </p>
              )}
              {availability === "offline" && (
                <div className="chat-banner" role="status">
                  <p>
                    The assistant service could not be reached. Start the backend
                    and try again.
                  </p>
                  <button type="button" onClick={() => refreshAvailability()}>
                    Check again
                  </button>
                </div>
              )}

              {!hasConversation && !unavailable && (
                <div className="suggestion-list">
                  <p>Suggested questions</p>
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => submit(question)}
                      disabled={sending || unavailable}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((message) => (
                <article
                  key={message.id}
                  className={`chat-message is-${message.role}`}
                >
                  <p className="chat-role">
                    {message.role === "user" ? "You" : "Ask Abdulaziz"}
                  </p>
                  <p>{message.content}</p>
                </article>
              ))}

              {sending && (
                <p className="chat-message is-assistant chat-pending">
                  <span className="sr-only">Waiting for a response</span>
                  <span aria-hidden="true">Thinking…</span>
                </p>
              )}

              {error && (
                <div className="chat-error" role="alert">
                  <p>{error}</p>
                  {lastQuestion && (
                    <button type="button" onClick={() => submit(lastQuestion)}>
                      Try again
                    </button>
                  )}
                </div>
              )}
            </div>

            <form
              className="chat-form"
              onSubmit={(event) => {
                event.preventDefault();
                submit(draft);
              }}
            >
              <label className="sr-only" htmlFor="chat-input">
                Your question
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={2}
                maxLength={1000}
                autoComplete="off"
                placeholder="Ask about his work, projects, or how to get in touch"
                value={draft}
                disabled={sending || unavailable}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={onInputKeyDown}
              />
              <div className="chat-form-row">
                <p>
                  {draft.length > 800
                    ? `${1000 - draft.length} characters left`
                    : "Answers use verified portfolio information only."}
                </p>
                <button
                  type="submit"
                  className="button button-primary"
                  disabled={sending || unavailable || !draft.trim()}
                >
                  <Send size={16} strokeWidth={1.75} aria-hidden="true" />
                  Send
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
