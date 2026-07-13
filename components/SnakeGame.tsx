"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type Point = { x: number; y: number };
type Status = "idle" | "playing" | "won" | "lost";

const COLS = 12;
const ROWS = 17;
const TOTAL_FOOD = 10;
const TICK_MS = 130;

export default function SnakeGame({ onWin }: { onWin: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cellRef = useRef(1);
  const snakeRef = useRef<Point[]>([]);
  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const foodRef = useRef<Point>({ x: 0, y: 0 });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [eaten, setEaten] = useState(0);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * (window.devicePixelRatio || 1);
    canvas.height = rect.height * (window.devicePixelRatio || 1);
    cellRef.current = canvas.width / COLS;
  }, []);

  const placeFood = useCallback(() => {
    let pos: Point;
    do {
      pos = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    } while (snakeRef.current.some((s) => s.x === pos.x && s.y === pos.y));
    foodRef.current = pos;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const cell = cellRef.current;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0d0906";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // food
    const food = foodRef.current;
    ctx.fillStyle = "#f0a44c";
    ctx.beginPath();
    ctx.arc((food.x + 0.5) * cell, (food.y + 0.5) * cell, cell * 0.32, 0, Math.PI * 2);
    ctx.shadowColor = "#f0a44c";
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.shadowBlur = 0;

    // snake
    const snake = snakeRef.current;
    ctx.strokeStyle = "#ffc46b";
    ctx.lineWidth = cell * 0.55;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.shadowColor = "#f0a44c";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    snake.forEach((s, i) => {
      const px = (s.x + 0.5) * cell;
      const py = (s.y + 0.5) * cell;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    // head
    ctx.fillStyle = "#fff3dd";
    ctx.beginPath();
    ctx.arc((snake[0].x + 0.5) * cell, (snake[0].y + 0.5) * cell, cell * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const resetGame = useCallback(() => {
    snakeRef.current = [{ x: 6, y: 9 }, { x: 5, y: 9 }, { x: 4, y: 9 }];
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    setEaten(0);
    placeFood();
  }, [placeFood]);

  const step = useCallback(() => {
    dirRef.current = nextDirRef.current;
    const head = {
      x: snakeRef.current[0].x + dirRef.current.x,
      y: snakeRef.current[0].y + dirRef.current.y,
    };
    const hitWall = head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS;
    const hitSelf = snakeRef.current.some((s) => s.x === head.x && s.y === head.y);

    if (hitWall || hitSelf) {
      if (timerRef.current) clearInterval(timerRef.current);
      setStatus("lost");
      return;
    }

    snakeRef.current = [head, ...snakeRef.current];
    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      setEaten((prev) => {
        const next = prev + 1;
        if (next >= TOTAL_FOOD) {
          if (timerRef.current) clearInterval(timerRef.current);
          setStatus("won");
        } else {
          placeFood();
        }
        return next;
      });
    } else {
      snakeRef.current.pop();
    }
    draw();
  }, [draw, placeFood]);

  const startGame = useCallback(() => {
    resizeCanvas();
    resetGame();
    setStatus("playing");
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(step, TICK_MS);
  }, [resizeCanvas, resetGame, step]);

  // keep the interval referencing latest `step`
  useEffect(() => {
    if (status === "playing" && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(step, TICK_MS);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  useEffect(() => {
    resizeCanvas();
    resetGame();
    draw();
    const onResize = () => {
      resizeCanvas();
      draw();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setDir = useCallback((nx: number, ny: number) => {
    if (status !== "playing") return;
    const d = dirRef.current;
    if (d.x === -nx && d.y === -ny) return;
    nextDirRef.current = { x: nx, y: ny };
  }, [status]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp": setDir(0, -1); e.preventDefault(); break;
        case "ArrowDown": setDir(0, 1); e.preventDefault(); break;
        case "ArrowLeft": setDir(-1, 0); e.preventDefault(); break;
        case "ArrowRight": setDir(1, 0); e.preventDefault(); break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDir]);

  const handleStatusAction = () => {
    if (status === "won") onWin();
    startGame();
  };

  return (
    <div className="w-full max-w-[480px] rounded-[22px] p-6 flex gap-5 relative shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65)]"
      style={{ background: "linear-gradient(160deg, #4a2e12, #1a1109 75%)" }}>
      <div className="relative flex-[1.3] rounded-xl overflow-hidden flex items-center justify-center bg-[#0d0906]"
        style={{ aspectRatio: "3 / 4.2", boxShadow: "inset 0 0 40px rgba(240,164,76,0.08)" }}>
        <canvas ref={canvasRef} width={300} height={420} className="w-full h-full block" />

        {status === "idle" && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0d0906]/30">
            <button
              onClick={startGame}
              className="bg-amber text-[#1a1206] font-bold text-sm px-6 py-3 rounded hover:brightness-110"
            >
              start-game
            </button>
          </div>
        )}

        {(status === "won" || status === "lost") && (
          <div className="absolute left-0 right-0 bottom-0 bg-[#0d0906]/90 border-t border-amber/10 text-center py-4 px-3 flex flex-col gap-2">
            <h3 className="text-lg tracking-wide text-amberBright [text-shadow:0_0_10px_rgba(255,196,107,0.5)] m-0">
              {status === "won" ? "WELL DONE!" : "GAME OVER!"}
            </h3>
            <button onClick={handleStatusAction} className="text-textMid text-sm underline hover:text-text">
              {status === "won" ? "play-again" : "start-again"}
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-[#0d0906]/55 rounded-lg p-3.5 text-xs text-textMid leading-relaxed">
          // use keyboard<br />// arrows to play
          <div className="grid grid-cols-3 grid-rows-2 gap-1.5 mt-2.5 w-fit mx-auto">
            <button onClick={() => setDir(0, -1)} className="col-start-2 row-start-1 w-8 h-8 bg-[#0d0906] border border-[#3a2f22] text-text rounded flex items-center justify-center hover:border-amber">▲</button>
            <button onClick={() => setDir(-1, 0)} className="col-start-1 row-start-2 w-8 h-8 bg-[#0d0906] border border-[#3a2f22] text-text rounded flex items-center justify-center hover:border-amber">◀</button>
            <button onClick={() => setDir(0, 1)} className="col-start-2 row-start-2 w-8 h-8 bg-[#0d0906] border border-[#3a2f22] text-text rounded flex items-center justify-center hover:border-amber">▼</button>
            <button onClick={() => setDir(1, 0)} className="col-start-3 row-start-2 w-8 h-8 bg-[#0d0906] border border-[#3a2f22] text-text rounded flex items-center justify-center hover:border-amber">▶</button>
          </div>
        </div>

        <div className="bg-[#0d0906]/55 rounded-lg p-3.5 text-xs text-textMid leading-relaxed">
          // food left
          <div className="grid grid-cols-5 gap-2 mt-2.5">
            {Array.from({ length: TOTAL_FOOD }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full bg-amber transition-opacity ${
                  i < eaten ? "opacity-30" : "opacity-100 shadow-[0_0_8px_rgba(240,164,76,0.8)]"
                }`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={onWin}
          className="mt-auto self-end bg-[#0d0906]/60 border border-[#3a2f22] text-textMid text-xs px-4 py-2 rounded hover:border-amber hover:text-text"
        >
          skip
        </button>
      </div>
    </div>
  );
}
