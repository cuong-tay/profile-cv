"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
};

const PARTICLE_COUNT = 82;
const LINK_DISTANCE = 148;
const MOUSE_DISTANCE = 180;

function getColors(isDark: boolean) {
  return isDark
    ? {
        node: "91, 226, 255",
        nodeAlt: "124, 58, 237",
      }
    : {
        node: "8, 145, 178",
        nodeAlt: "124, 58, 237",
      };
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const stage = canvas;

    const ctx = stage.getContext("2d");
    if (!ctx) return;
    const context = ctx;

    const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let frameId = 0;
    let particles: Particle[] = [];

    function resize() {
      width = stage.width = window.innerWidth;
      height = stage.height = window.innerHeight;
      stage.style.width = `${width}px`;
      stage.style.height = `${height}px`;
    }

    function initParticles() {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.4 + 0.55,
        opacity: Math.random() * 0.45 + 0.2,
      }));
    }

    function draw() {
      const reduced = motionQuery.matches;
      const colors = getColors(schemeQuery.matches);
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        if (!reduced) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;

          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_DISTANCE) {
            const force = ((MOUSE_DISTANCE - dist) / MOUSE_DISTANCE) * 0.012;
            particle.vx += dx * force;
            particle.vy += dy * force;
            const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
            if (speed > 1.6) {
              particle.vx = (particle.vx / speed) * 1.6;
              particle.vy = (particle.vy / speed) * 1.6;
            }
          }
        }
      });

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * (schemeQuery.matches ? 0.22 : 0.16);
            const gradient = context.createLinearGradient(a.x, a.y, b.x, b.y);
            gradient.addColorStop(0, `rgba(${colors.node}, ${alpha})`);
            gradient.addColorStop(1, `rgba(${colors.nodeAlt}, ${alpha})`);
            context.beginPath();
            context.strokeStyle = gradient;
            context.lineWidth = 0.85;
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }

      particles.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(${colors.node}, ${particle.opacity})`;
        context.fill();
      });

      frameId = window.requestAnimationFrame(draw);
    }

    function handleMove(event: MouseEvent) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    }

    function handleLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    resize();
    initParticles();
    draw();

    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="neural-stage absolute inset-0 h-full w-full" />;
}
