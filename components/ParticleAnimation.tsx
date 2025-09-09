"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  opacity: number;
  visible: boolean;
  appearTime: number;
  circleX: number;
  circleY: number;
  scatterX: number;
  scatterY: number;
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const [phase, setPhase] = useState<string>("Single Dot");

  // Lion face outline points (normalized 0-1)
  const lionPoints = [
    { x: 0.2, y: 0.2 },
    { x: 0.25, y: 0.15 },
    { x: 0.35, y: 0.12 },
    { x: 0.5, y: 0.1 },
    { x: 0.65, y: 0.12 },
    { x: 0.75, y: 0.15 },
    { x: 0.8, y: 0.2 },
    { x: 0.85, y: 0.3 },
    { x: 0.88, y: 0.4 },
    { x: 0.85, y: 0.5 },
    { x: 0.8, y: 0.6 },
    { x: 0.75, y: 0.7 },
    { x: 0.65, y: 0.78 },
    { x: 0.5, y: 0.8 },
    { x: 0.35, y: 0.78 },
    { x: 0.25, y: 0.7 },
    { x: 0.2, y: 0.6 },
    { x: 0.15, y: 0.5 },
    { x: 0.12, y: 0.4 },
    { x: 0.15, y: 0.3 },

    { x: 0.3, y: 0.25 },
    { x: 0.4, y: 0.22 },
    { x: 0.6, y: 0.22 },
    { x: 0.7, y: 0.25 },
    { x: 0.75, y: 0.35 },
    { x: 0.7, y: 0.45 },
    { x: 0.65, y: 0.55 },
    { x: 0.6, y: 0.65 },
    { x: 0.5, y: 0.7 },
    { x: 0.4, y: 0.65 },
    { x: 0.35, y: 0.55 },
    { x: 0.3, y: 0.45 },
    { x: 0.25, y: 0.35 },

    { x: 0.42, y: 0.35 },
    { x: 0.58, y: 0.35 },
    { x: 0.5, y: 0.45 },
    { x: 0.45, y: 0.55 },
    { x: 0.5, y: 0.58 },
    { x: 0.55, y: 0.55 },
  ];

  const colors = [
    "#000000", // Black (for lion features)
    "#3B82F6",
    "#8B5CF6",
    "#EF4444",
    "#F59E0B",
    "#10B981",
    "#EC4899",
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const initParticles = () => {
      const newParticles: Particle[] = [];
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const centerX = w * 0.5;
      const centerY = h * 0.5;

      lionPoints.forEach((point, index) => {
        const angle = (index / lionPoints.length) * Math.PI * 2;
        const circleRadius = 80;
        const circleX = centerX + Math.cos(angle) * circleRadius;
        const circleY = centerY + Math.sin(angle) * circleRadius;

        newParticles.push({
          x: centerX,
          y: centerY,
          targetX: point.x * w,
          targetY: point.y * h,
          vx: 0,
          vy: 0,
          color:
            index < 20 ? colors[0] : colors[(index % (colors.length - 1)) + 1],
          size: 4,
          opacity: 1,
          visible: false,
          appearTime: index * 40,
          circleX,
          circleY,
          scatterX: Math.random() * w,
          scatterY: Math.random() * h,
        });
      });

      particlesRef.current = newParticles;
    };

    initParticles();
    const startTime = Date.now();

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const elapsed = Date.now() - startTime;

      ctx.clearRect(0, 0, w, h);

      let currentPhase = 1;
      if (elapsed > 1000) currentPhase = 2; // circle fast
      if (elapsed > 2000) currentPhase = 3; // scatter
      if (elapsed > 3000) currentPhase = 4; // lion

      setPhase(["Dot", "Circle", "Scatter", "Lion"][currentPhase - 1]);

      particlesRef.current.forEach((p, index) => {
        if (currentPhase === 1) {
          p.visible = index === 0;
        } else if (currentPhase === 2) {
          p.visible = elapsed - 1000 > p.appearTime;
        } else {
          p.visible = true;
        }

        if (!p.visible) return;

        if (currentPhase === 2) {
          p.x += (p.circleX - p.x) * 0.2;
          p.y += (p.circleY - p.y) * 0.2;
        } else if (currentPhase === 3) {
          p.x += (p.scatterX - p.x) * 0.15;
          p.y += (p.scatterY - p.y) * 0.15;
        } else if (currentPhase === 4) {
          // Lock into lion shape quickly
          p.x += (p.targetX - p.x) * 0.25;
          p.y += (p.targetY - p.y) * 0.25;
        }
      });

      if (currentPhase === 4) {
        particlesRef.current.forEach((p, i) => {
          if (!p.visible) return;
          particlesRef.current.forEach((o, j) => {
            if (i >= j || !o.visible) return;
            const dx = p.x - o.x,
              dy = p.y - o.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.beginPath();
              ctx.setLineDash([3, 6]);
              ctx.strokeStyle = `rgba(0,0,0,${0.4 * (1 - dist / 120)})`;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(o.x, o.y);
              ctx.stroke();
              ctx.setLineDash([]);
            }
          });
        });
      }

      particlesRef.current.forEach((p) => {
        if (!p.visible) return;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen  flex items-center justify-center">
      <div className="relative w-full max-w-6xl h-96 lg:h-[500px]  rounded-2xl  overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full" />
        {/* <div className="absolute bottom-4 left-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-medium">
          {phase}
        </div> */}
      </div>
    </div>
  );
}
