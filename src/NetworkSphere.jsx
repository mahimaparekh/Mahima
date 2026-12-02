import { useEffect, useRef } from "react";

const SIZE = 340;
const CENTER = SIZE / 2;
const RADIUS = CENTER - 2;
const LINK_DISTANCE = 105;
const POINTER_RADIUS = 110;

export default function NetworkSphere() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const nodes = Array.from({ length: 90 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * RADIUS;

      const x = CENTER + Math.cos(angle) * distance;
      const y = CENTER + Math.sin(angle) * distance;

      return {
        x,
        y,
        homeX: x,
        homeY: y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      };
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointer = null;
    let frameId;

    function updatePointer(event) {
      const bounds = canvas.getBoundingClientRect();
      pointer = {
        x: ((event.clientX - bounds.left) * SIZE) / bounds.width,
        y: ((event.clientY - bounds.top) * SIZE) / bounds.height,
      };
    }

    function clearPointer() {
      pointer = null;
    }

    function handlePointerUp(event) {
      if (event.pointerType !== "mouse") {
        clearPointer();
      }
    }

    function moveNodes() {
      for (const node of nodes) {
        if (pointer) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const distance = Math.hypot(dx, dy);

          if (distance > 0 && distance < POINTER_RADIUS) {
            const push = (1 - distance / POINTER_RADIUS) * 0.75;
            node.vx += (dx / distance) * push;
            node.vy += (dy / distance) * push;
          }
        }

        node.vx += (node.homeX - node.x) * 0.0015;
        node.vy += (node.homeY - node.y) * 0.0015;

        node.vx *= 0.984;
        node.vy *= 0.984;

        if (Math.hypot(node.vx, node.vy) < 0.12) {
          node.vx += (Math.random() - 0.5) * 0.04;
          node.vy += (Math.random() - 0.5) * 0.04;
        }

        node.x += node.vx;
        node.y += node.vy;

        const dx = node.x - CENTER;
        const dy = node.y - CENTER;
        const distance = Math.hypot(dx, dy);

        if (distance > RADIUS) {
          const nx = dx / distance;
          const ny = dy / distance;
          const outwardSpeed = node.vx * nx + node.vy * ny;

          node.x = CENTER + nx * RADIUS;
          node.y = CENTER + ny * RADIUS;

          if (outwardSpeed > 0) {
            node.vx -= 2 * outwardSpeed * nx;
            node.vy -= 2 * outwardSpeed * ny;
          }
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.lineWidth = 0.6;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);

          if (distance >= LINK_DISTANCE) continue;

          const opacity = (1 - distance / LINK_DISTANCE) * 1;
          ctx.strokeStyle = `rgba(70, 40, 99, ${opacity})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function animate() {
      moveNodes();
      draw();
      frameId = requestAnimationFrame(animate);
    }

    function syncMotion() {
      cancelAnimationFrame(frameId);
      draw();

      if (!reducedMotion.matches) {
        frameId = requestAnimationFrame(animate);
      }
    }

    canvas.addEventListener("pointerdown", updatePointer);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointerleave", clearPointer);
    canvas.addEventListener("pointercancel", clearPointer);
    reducedMotion.addEventListener("change", syncMotion);
    syncMotion();

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointerdown", updatePointer);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointerleave", clearPointer);
      canvas.removeEventListener("pointercancel", clearPointer);
      reducedMotion.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-network"
      width={SIZE}
      height={SIZE}
      aria-hidden="true"
    />
  );
}
