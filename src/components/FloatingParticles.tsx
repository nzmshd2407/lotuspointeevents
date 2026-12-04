import { useEffect, useRef, useCallback } from "react";

interface Sparkle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  rotation: number;
  rotationSpeed: number;
}

export default function FloatingParticles({ count = 20, className = "" }: { count?: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparklesRef = useRef<Sparkle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const lastMouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const spawnTimerRef = useRef(0);

  const spawnSparkle = useCallback((x: number, y: number) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 0.4 + 0.1;
    sparklesRef.current.push({
      x: x + (Math.random() - 0.5) * 12,
      y: y + (Math.random() - 0.5) * 12,
      size: Math.random() * 2.5 + 1.5,
      opacity: Math.random() * 0.6 + 0.4,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.15,
      life: 0,
      maxLife: Math.random() * 200 + 160,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
    });
    if (sparklesRef.current.length > 150) sparklesRef.current.shift();
  }, []);

  const drawStar = useCallback((ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, rotation: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    // 4-point star
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      // Smaller cross arms
      const a2 = a + Math.PI / 4;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a2) * r * 0.4, Math.sin(a2) * r * 0.4);
    }
    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const handleMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    };
    const handleLeave = () => { mouseRef.current.active = false; };

    parent.addEventListener("mousemove", handleMove);
    parent.addEventListener("mouseleave", handleLeave);
    window.addEventListener("resize", resize);

    const goldColors = [
      [200, 170, 110],
      [220, 190, 130],
      [255, 220, 160],
      [255, 240, 200],
    ];

    const animate = () => {
      const rect = parent.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (mouseRef.current.active) {
        const dx = mouseRef.current.x - lastMouseRef.current.x;
        const dy = mouseRef.current.y - lastMouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 3) {
          // Spawn sparkles along the path so fast movement doesn't skip
          const steps = Math.min(Math.floor(dist / 4), 12);
          for (let i = 0; i < steps; i++) {
            const t = (i + 1) / steps;
            const ix = lastMouseRef.current.x + dx * t;
            const iy = lastMouseRef.current.y + dy * t;
            spawnSparkle(ix, iy);
          }
          lastMouseRef.current = { x: mouseRef.current.x, y: mouseRef.current.y };
        }
      }

      sparklesRef.current = sparklesRef.current.filter((s) => {
        s.life++;
        s.x += s.vx;
        s.y += s.vy;
        s.vy -= 0.003;
        s.vx *= 0.998;
        s.rotation += s.rotationSpeed;

        const progress = s.life / s.maxLife;
        // Quick fade in (first 10%), then hold bright, then very slow fade out
        let alpha: number;
        if (progress < 0.05) {
          alpha = (progress / 0.05) * s.opacity;
        } else if (progress < 0.7) {
          alpha = s.opacity;
        } else {
          alpha = (1 - (progress - 0.7) / 0.3) * s.opacity;
        }
        const r = s.size;

        if (alpha <= 0 || s.life >= s.maxLife) return false;

        const color = goldColors[Math.floor(Math.random() * 1000) % goldColors.length];

        // Glow
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 2.5);
        glow.addColorStop(0, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha * 0.5})`);
        glow.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(s.x - r * 3, s.y - r * 3, r * 6, r * 6);

        // Star sparkle
        ctx.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        drawStar(ctx, s.x, s.y, r, s.rotation);
        ctx.stroke();

        // Center dot
        ctx.beginPath();
        ctx.arc(s.x, s.y, r * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
        ctx.fill();

        return true;
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      parent.removeEventListener("mousemove", handleMove);
      parent.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", resize);
    };
  }, [spawnSparkle, drawStar]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
    />
  );
}
