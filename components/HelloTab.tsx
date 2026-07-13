"use client";

import SnakeGame from "@/components/SnakeGame";

export default function HelloTab({ onUnlock }: { onUnlock: () => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <p className="text-sm text-textMid mt-2 mb-1">Hi all. I am</p>
        <h1 className="text-5xl font-bold tracking-tight mb-4 leading-tight [text-shadow:0_0_18px_rgba(240,164,76,0.18)]">
          Mitu Barua
        </h1>
        <p className="text-2xl text-amberBright mb-10">
          <span className="text-rust mr-1.5">&gt;</span>
          
          React, Next.js &amp; AI Integrations (RAG, LLM Apps)
        </p>

        <p className="text-sm text-textDim my-0.5">// complete the game to continue</p>
        <p className="text-sm text-textDim my-0.5">// find my profile on Github:</p>
        <p className="text-sm mb-6">
          <span className="text-rust">const</span>{" "}
          <span className="text-amber">githubLink</span> ={" "}
          <a
            className="text-amberBright underline"
            href="https://github.com/mituBarua"
            target="_blank"
            rel="noopener"
          >
            "github.com/mituBarua"
          </a>
        </p>

        <button
          onClick={onUnlock}
          className="border border-[#3a2f22] text-textMid text-sm px-5 py-2.5 rounded hover:border-amber hover:text-text transition-colors"
        >
          skip
        </button>
      </div>

      <div className="flex items-center justify-center">
        <SnakeGame onWin={onUnlock} />
      </div>
    </div>
  );
}
