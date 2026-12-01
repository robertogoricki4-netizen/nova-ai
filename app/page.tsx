export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10 sm:px-10">
      <header className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <a href="/" className="text-xl font-semibold tracking-[0.2em] text-white">
          NOVA<span className="text-violet-400">AI</span>
        </a>
        <span className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
          Personal assistant
        </span>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center py-20 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-300">
          Your ideas, amplified
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          What can I help you with today?
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400">
          NOVA AI is ready to take shape. Connect an AI provider to power chat and image generation.
        </p>
        <div className="mt-10 w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900/70 p-3 shadow-2xl shadow-violet-950/20">
          <label htmlFor="prompt" className="sr-only">Enter a message</label>
          <div className="flex gap-3">
            <input
              id="prompt"
              type="text"
              placeholder="Ask NOVA anything..."
              className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-white outline-none placeholder:text-zinc-500"
              disabled
            />
            <button
              type="button"
              disabled
              className="rounded-xl bg-violet-500 px-5 py-3 font-medium text-white opacity-70"
            >
              Send
            </button>
          </div>
        </div>
        <p className="mt-4 text-xs text-zinc-500">Chat UI is a starter placeholder.</p>
      </section>

      <footer className="border-t border-zinc-800 pt-5 text-center text-xs text-zinc-500">
        Built for curious minds.
      </footer>
    </main>
  );
}
