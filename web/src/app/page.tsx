import { voiceOverScript } from "@/content/script";

export default function Home() {
  return (
    <div className="min-h-screen bg-black font-sans text-zinc-100">
      <main className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-16 sm:px-10 lg:px-16">
        <header className="space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-zinc-400">
            Voice Over Script
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Operation Redwing Echo: The One-Week Revenge Saga
          </h1>
          <p className="text-lg text-zinc-300 sm:text-xl">
            A 30,000-character narrative crafted to hook Reddit, captivate your
            YouTube audience, and keep viewers locked in from the first frame to
            the closing beat.
          </p>
        </header>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur">
          <pre className="whitespace-pre-wrap text-base leading-[1.9] text-zinc-100 sm:text-lg">
            {voiceOverScript.trim()}
          </pre>
        </article>
      </main>
    </div>
  );
}
