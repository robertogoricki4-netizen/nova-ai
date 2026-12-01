
"use client";

import { useState } from "react";
import {
  Sparkles,
  MessageSquare,
  Image as ImageIcon,
  Film,
  Users,
  FolderOpen,
  Settings,
  Send,
  WandSparkles,
  ShieldCheck
} from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [section, setSection] = useState("Overview");
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendChat() {
    if (!chatInput.trim() || busy) return;

    const next = [
      ...messages,
      { role: "user" as const, content: chatInput.trim() }
    ];

    setMessages(next);
    setChatInput("");
    setBusy(true);
    setError("");

    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next })
      });

      const d = await r.json();

      if (!r.ok) throw new Error(d.error || "Greška");

      setMessages([
        ...next,
        { role: "assistant", content: d.reply }
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Greška");
    } finally {
      setBusy(false);
    }
  }

  async function makeImage() {
    if (!prompt.trim() || busy) return;

    setBusy(true);
    setError("");
    setImage("");

    try {
      const r = await fetch("/api/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });

      const d = await r.json();

      if (!r.ok) throw new Error(d.error || "Greška");

      setImage(d.image);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Greška");
    } finally {
      setBusy(false);
    }
  }

  const nav = [
    { name: "Overview", icon: Sparkles },
    { name: "NOVA Chat", icon: MessageSquare },
    { name: "Image Studio", icon: ImageIcon },
    { name: "Motion Studio", icon: Film },
    { name: "Characters", icon: Users },
    { name: "Gallery", icon: FolderOpen },
    { name: "Settings", icon: Settings }
  ];

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={19} />
          </div>
          <span>NOVA AI</span>
        </div>

        <div>
          <p className="nav-label">WORKSPACE</p>

          {nav.map((item) => (
            <button
              key={item.name}
              onClick={() => setSection(item.name)}
              className={`nav-item ${
                section === item.name ? "active" : ""
              }`}
            >
              <item.icon size={17} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="side-note">
          <ShieldCheck size={17} />
          <p>
            Private creative workspace. API keys stay on
            the server and are never sent to the browser.
          </p>
        </div>
      </aside>

      <main className="main">
        <div className="topline">
          <div className="eyebrow">
            PERSONAL AI WORKSPACE / 01
          </div>
          <div className="status">● NOVA CORE</div>
        </div>

        {section === "Overview" && (
          <>
            <div className="eyebrow">
              WELCOME TO YOUR STUDIO
            </div>

            <h1>
              Make ideas <span className="gradient">happen.</span>
            </h1>

            <p className="muted">
              One workspace for thinking, creating and building with AI.
            </p>

            <div className="grid">
              <button
                className="tool-card"
                onClick={() => setSection("NOVA Chat")}
              >
                <div className="card-icon">
                  <MessageSquare />
                </div>
                <h3>NOVA Chat</h3>
                <p>
                  Your AI assistant for ideas, research,
                  planning and everyday tasks.
                </p>
              </button>

              <button
                className="tool-card"
                onClick={() => setSection("Image Studio")}
              >
                <div className="card-icon">
                  <ImageIcon />
                </div>
                <h3>Image Studio</h3>
                <p>
                  Turn text prompts into original visual
                  concepts and artwork.
                </p>
              </button>

              <button
                className="tool-card"
                onClick={() => setSection("Motion Studio")}
              >
                <div className="card-icon">
                  <Film />
                </div>
                <h3>Motion Studio</h3>
                <p>
                  Video workspace foundation. Connect a
                  supported video provider to enable generation.
                </p>
              </button>

              <button
                className="tool-card"
                onClick={() => setSection("Characters")}
              >
                <div className="card-icon">
                  <Users />
                </div>
                <h3>Characters</h3>
                <p>
                  Keep character concepts, descriptions
                  and creative references together.
                </p>
              </button>
            </div>

            <div className="panel">
              <h2>
                <WandSparkles
                  size={17}
                  style={{ display: "inline", marginRight: 8 }}
                />
                Your studio is ready to configure
              </h2>

              <p className="small">
                Add your OpenAI API key to activate NOVA Chat
                and Image Studio. See README.md for setup.
              </p>
            </div>
          </>
        )}

        {section === "NOVA Chat" && (
          <>
            <div className="eyebrow">NOVA CORE</div>

            <h1>
              Talk to <span className="gradient">NOVA.</span>
            </h1>

            <p className="muted">
              Ask questions, develop ideas and get things done.
            </p>

            <div className="panel">
              <div style={{ minHeight: 180 }}>
                {messages.length === 0 ? (
                  <p className="muted">
                    Your conversation will appear here.
                  </p>
                ) : (
                  messages.map((m, i) => (
                    <div key={i} className="output">
                      <b
                        style={{
                          color:
                            m.role === "user" ? "#c4b5fd" : "#67e8f9"
                        }}
                      >
                        {m.role === "user" ? "YOU" : "NOVA"}
                      </b>
                      <p>{m.content}</p>
                    </div>
                  ))
                )}
              </div>

              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Write a message to NOVA..."
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void sendChat();
                  }
                }}
              />

              <div className="row">
                <span className="small">
                  Enter to send · Shift + Enter for new line
                </span>

                <button
                  className="primary"
                  onClick={() => void sendChat()}
                  disabled={busy || !chatInput.trim()}
                >
                  {busy ? "Working..." : "Send"}
                  <Send
                    size={13}
                    style={{ display: "inline", marginLeft: 5 }}
                  />
                </button>
              </div>
            </div>
          </>
        )}

        {section === "Image Studio" && (
          <>
            <div className="eyebrow">NOVA CREATE</div>

            <h1>
              Image <span className="gradient">Studio.</span>
            </h1>

            <p className="muted">
              Describe a visual and let NOVA create it.
            </p>

            <div className="panel">
              <h2>Image prompt</h2>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the image you want to create..."
              />

              <div className="row">
                <span className="small">
                  Use a clear description of your image.
                </span>

                <button
                  className="primary"
                  onClick={() => void makeImage()}
                  disabled={busy || !prompt.trim()}
                >
                  {busy ? "Creating..." : "Generate image"}
                  <WandSparkles
                    size={13}
                    style={{ display: "inline", marginLeft: 5 }}
                  />
                </button>
              </div>

              {image && (
                <div className="gallery">
                  <img src={image} alt="NOVA generated artwork" />
                  <a
                    className="small"
                    href={image}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open image
                  </a>
                </div>
              )}
            </div>
          </>
        )}

        {section === "Motion Studio" && (
          <>
            <div className="eyebrow">NOVA MOTION</div>

            <h1>
              Motion <span className="gradient">Studio.</span>
            </h1>

            <div className="panel">
              <Film size={25} />
              <h2>Video generation integration</h2>
              <p className="small">
                The workspace is prepared for a video-generation
                provider. A provider account, API key and supported
                model are required before video generation can be enabled.
              </p>
            </div>
          </>
        )}

        {section === "Characters" && (
          <>
            <div className="eyebrow">NOVA CHARACTERS</div>

            <h1>
              Character <span className="gradient">Lab.</span>
            </h1>

            <div className="panel">
              <Users size={25} />
              <h2>Character workspace</h2>
              <p className="small">
                Use NOVA Chat to develop character profiles
                and creative descriptions. Persistent character
                storage will require a database connection.
              </p>
            </div>
          </>
        )}

        {section === "Gallery" && (
          <>
            <div className="eyebrow">YOUR LIBRARY</div>

            <h1>
              Creative <span className="gradient">Gallery.</span>
            </h1>

            <div className="panel">
              <FolderOpen size={25} />
              <h2>Your gallery is ready for storage</h2>

              <p className="small">
                Generated images are currently displayed in
                the active session. Connect database and object
                storage to save projects across devices.
              </p>

              {image && (
                <div className="gallery">
                  <img src={image} alt="Latest generated image" />
                </div>
              )}
            </div>
          </>
        )}

        {section === "Settings" && (
          <>
            <div className="eyebrow">CONFIGURATION</div>

            <h1>
              Studio <span className="gradient">Settings.</span>
            </h1>

            <div className="panel">
              <h2>Provider setup</h2>

              <p className="small">
                Set OPENAI_API_KEY, OPENAI_CHAT_MODEL and
                OPENAI_IMAGE_MODEL in your hosting environment.
                Never paste secret keys into this page or commit
                them to GitHub.
              </p>

              <p className="small">
                Authentication, billing, persistent gallery
                and admin roles are not enabled in this starter
                build and must be configured before public launch.
              </p>
            </div>
          </>
        )}

        {error && (
          <div
            className="panel"
            style={{ borderColor: "#9f4545", color: "#ffb4b4" }}
          >
            {error}
          </div>
        )}

        <p className="small" style={{ marginTop: 38 }}>
          NOVA AI · Built for creativity · Secure server-side API configuration
        </p>
      </main>
    </div>
  );
}
