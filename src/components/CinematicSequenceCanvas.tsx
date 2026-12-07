import {useEffect, useRef} from 'react';

interface CinematicSequenceCanvasProps {
  progress: number; // 0..1 driven by GSAP ScrollTrigger
}

const FRAME_COUNT = 48;
const SEQ_W = 640;
const SEQ_H = 360;

function generateCinematicSequence(): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];

  // Pre-seed deterministic particles (golden oil bokeh, steam ribbons, truffle petals)
  const bokeh = Array.from({length: 18}, (_, i) => ({
    x: ((i * 137.5) % 100) / 100,
    y: ((i * 73.1) % 100) / 100,
    r: 14 + (i % 5) * 14,
    speed: 0.12 + (i % 4) * 0.05,
    alpha: 0.04 + (i % 3) * 0.03,
  }));

  const truffleFlakes = Array.from({length: 12}, (_, i) => ({
    x: 0.1 + ((i * 83) % 80) / 100,
    baseY: ((i * 41) % 90) / 100,
    size: 10 + (i % 4) * 5,
    rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.8 + (i % 3) * 0.4),
  }));

  for (let f = 0; f < FRAME_COUNT; f++) {
    const t = f / (FRAME_COUNT - 1); // 0..1 sequence progress
    const frameCanvas = document.createElement('canvas');
    frameCanvas.width = SEQ_W;
    frameCanvas.height = SEQ_H;
    const ctx = frameCanvas.getContext('2d');
    if (!ctx) continue;

    // 1. Chiaroscuro roasted umber backdrop with sweeping spotlight
    const spotX = SEQ_W * (0.28 + t * 0.34);
    const spotY = SEQ_H * (0.48 - Math.sin(t * Math.PI) * 0.12);
    const bgGrad = ctx.createRadialGradient(
      spotX,
      spotY,
      20,
      spotX,
      spotY,
      SEQ_W * 0.72,
    );
    bgGrad.addColorStop(0, '#3a2b20');
    bgGrad.addColorStop(0.45, '#231b16');
    bgGrad.addColorStop(1, '#14100d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, SEQ_W, SEQ_H);

    // 2. Warm rising aroma steam plumes
    for (let s = 0; s < 5; s++) {
      const sx = SEQ_W * (0.2 + s * 0.14) + Math.sin(t * Math.PI * 2 + s) * 24;
      const sy = SEQ_H * (0.85 - t * 0.55) - s * 18;
      const steamGrad = ctx.createRadialGradient(sx, sy, 4, sx, sy, 110);
      steamGrad.addColorStop(0, 'rgba(244, 232, 212, 0.075)');
      steamGrad.addColorStop(1, 'rgba(244, 232, 212, 0)');
      ctx.fillStyle = steamGrad;
      ctx.beginPath();
      ctx.arc(sx, sy, 110, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Golden cultured-butter & olive-oil bokeh
    for (const b of bokeh) {
      const bx = b.x * SEQ_W + Math.cos(t * Math.PI * 2 + b.r) * 18;
      const by = ((b.y - t * b.speed + 1) % 1) * SEQ_H;
      const g = ctx.createRadialGradient(bx, by, 1, bx, by, b.r);
      g.addColorStop(0, `rgba(218, 165, 86, ${b.alpha})`);
      g.addColorStop(1, 'rgba(218, 165, 86, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Falling Perigord black truffle shavings along scroll trajectory
    for (const tr of truffleFlakes) {
      const tx = tr.x * SEQ_W + Math.sin(t * 4 + tr.baseY * 6) * 14;
      const ty = ((tr.baseY + t * 0.45) % 1.1) * SEQ_H - 10;
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(t * Math.PI * tr.rotSpeed);
      ctx.scale(1, 0.65 + 0.35 * Math.cos(t * Math.PI * 2));
      ctx.fillStyle = 'rgba(18, 15, 13, 0.78)';
      ctx.strokeStyle = 'rgba(180, 156, 128, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, tr.size, tr.size * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    frames.push(frameCanvas);
  }

  return frames;
}

export function CinematicSequenceCanvas({
  progress,
}: CinematicSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<HTMLCanvasElement[]>([]);

  useEffect(() => {
    framesRef.current = generateCinematicSequence();
    const canvas = canvasRef.current;
    if (!canvas || framesRef.current.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(framesRef.current[0], 0, 0, canvas.width, canvas.height);
    }
    return () => {
      framesRef.current = [];
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const frames = framesRef.current;
    if (!canvas || frames.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(1, progress));
    const idx = Math.min(
      frames.length - 1,
      Math.floor(clamped * (frames.length - 1)),
    );
    ctx.drawImage(frames[idx], 0, 0, canvas.width, canvas.height);
  }, [progress]);

  return (
    <canvas
      ref={canvasRef}
      width={SEQ_W}
      height={SEQ_H}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full object-cover gpu-layer"
    />
  );
}
