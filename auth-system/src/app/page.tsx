"use client";

import { useState, useCallback } from "react";
import { FloatingShapes } from "@/components/floating-shapes";
import { AuthForm } from "@/components/auth-form";
import { GlassToast } from "@/components/glass-toast";

interface Toast {
  id: number;
  type: "success" | "error";
  message: string;
}

export default function LoginPage() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((type: "success" | "error", message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <main
      className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 25%, #1e3a5f 50%, #0f172a 100%)",
      }}
    >
      {/* Animated 3D Background */}
      <FloatingShapes />

      {/* Additional ambient glow effects */}
      <div
        className="fixed top-1/4 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="fixed bottom-1/4 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 50%)",
          filter: "blur(100px)",
        }}
      />

      {/* Auth Form */}
      <AuthForm
        onSuccess={(message) => addToast("success", message)}
        onError={(message) => addToast("error", message)}
      />

      {/* Toast Notifications */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3">
        {toasts.map((toast, index) => (
          <div
            key={toast.id}
            style={{
              transform: `translateY(${index * 8}px)`,
              zIndex: 50 - index,
            }}
          >
            <GlassToast
              type={toast.type}
              message={toast.message}
              onClose={() => removeToast(toast.id)}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
