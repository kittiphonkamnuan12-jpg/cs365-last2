"use client";

import { useEffect, useRef } from "react";

interface Shape {
  x: number;
  y: number;
  z: number;
  size: number;
  speedX: number;
  speedY: number;
  speedZ: number;
  hue: number;
  type: "sphere" | "torus" | "ring";
}

export function FloatingShapes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapesRef = useRef<Shape[]>([]);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize shapes
    const createShapes = () => {
      const shapes: Shape[] = [];
      for (let i = 0; i < 12; i++) {
        shapes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 500 + 100,
          size: Math.random() * 120 + 60,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          speedZ: (Math.random() - 0.5) * 0.3,
          hue: Math.random() * 60 + 250, // Violet to blue range
          type: ["sphere", "torus", "ring"][
            Math.floor(Math.random() * 3)
          ] as Shape["type"],
        });
      }
      return shapes;
    };

    shapesRef.current = createShapes();

    const drawShape = (shape: Shape) => {
      const scale = 600 / (600 + shape.z);
      const x = shape.x * scale + (canvas.width * (1 - scale)) / 2;
      const y = shape.y * scale + (canvas.height * (1 - scale)) / 2;
      const size = shape.size * scale;
      const opacity = Math.max(0.1, Math.min(0.4, (600 - shape.z) / 1500));

      ctx.save();

      if (shape.type === "sphere") {
        // Glowing sphere with gradient
        const gradient = ctx.createRadialGradient(
          x - size * 0.3,
          y - size * 0.3,
          0,
          x,
          y,
          size
        );
        gradient.addColorStop(0, `hsla(${shape.hue}, 80%, 70%, ${opacity})`);
        gradient.addColorStop(0.5, `hsla(${shape.hue}, 70%, 50%, ${opacity * 0.6})`);
        gradient.addColorStop(1, `hsla(${shape.hue}, 60%, 30%, 0)`);

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Inner glow
        const innerGlow = ctx.createRadialGradient(x, y, 0, x, y, size * 0.6);
        innerGlow.addColorStop(0, `hsla(${shape.hue + 20}, 90%, 80%, ${opacity * 0.3})`);
        innerGlow.addColorStop(1, "transparent");
        ctx.fillStyle = innerGlow;
        ctx.fill();
      } else if (shape.type === "torus") {
        // Torus ring effect
        ctx.beginPath();
        ctx.ellipse(x, y, size, size * 0.4, Math.PI / 6, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${shape.hue}, 70%, 60%, ${opacity})`;
        ctx.lineWidth = size * 0.15;
        ctx.lineCap = "round";
        ctx.filter = `blur(${2 + shape.z / 100}px)`;
        ctx.stroke();

        // Add glow
        ctx.strokeStyle = `hsla(${shape.hue}, 80%, 70%, ${opacity * 0.5})`;
        ctx.lineWidth = size * 0.25;
        ctx.stroke();
      } else {
        // Ring shape
        ctx.beginPath();
        ctx.arc(x, y, size * 0.8, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${shape.hue + 30}, 70%, 60%, ${opacity})`;
        ctx.lineWidth = size * 0.08;
        ctx.filter = `blur(${3 + shape.z / 80}px)`;
        ctx.stroke();
      }

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sort by z-index for proper layering
      shapesRef.current.sort((a, b) => b.z - a.z);

      shapesRef.current.forEach((shape) => {
        // Update position
        shape.x += shape.speedX;
        shape.y += shape.speedY;
        shape.z += shape.speedZ;

        // Wrap around edges
        if (shape.x < -shape.size) shape.x = canvas.width + shape.size;
        if (shape.x > canvas.width + shape.size) shape.x = -shape.size;
        if (shape.y < -shape.size) shape.y = canvas.height + shape.size;
        if (shape.y > canvas.height + shape.size) shape.y = -shape.size;
        if (shape.z < 50) shape.speedZ = Math.abs(shape.speedZ);
        if (shape.z > 600) shape.speedZ = -Math.abs(shape.speedZ);

        // Slowly shift hue
        shape.hue += 0.02;
        if (shape.hue > 320) shape.hue = 250;

        drawShape(shape);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ filter: "blur(40px)" }}
    />
  );
}
