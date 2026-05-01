"use client";

import { useEffect } from "react";
import { X, CheckCircle, AlertCircle } from "lucide-react";

interface GlassToastProps {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}

export function GlassToast({ type, message, onClose }: GlassToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`relative flex items-center gap-3 px-4 py-3 rounded-2xl min-w-[300px] max-w-[400px] ${
        type === "success" ? "bg-green-50" : "bg-red-50"
      }`}
      style={{
        background: type === "success" 
          ? "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)"
          : "linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.18)",
        boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.37),
          inset 0 1px 1px rgba(255,255,255,0.15),
          inset 0 -1px 1px rgba(0,0,0,0.1)
        `,
        zIndex: 50,
        position: 'relative',
        opacity: 1,
        transform: 'translateX(0)'
      }}
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        {type === "success" ? (
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.4)",
            }}
          >
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
        ) : (
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
              boxShadow: "0 4px 12px rgba(239, 68, 68, 0.4)",
            }}
          >
            <AlertCircle className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      {/* Message */}
      <div className="flex-1">
        <p className="text-white text-sm font-medium leading-tight">
          {message}
        </p>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-white/60 hover:text-white/80 transition-colors"
        style={{
          background: "rgba(255,255,255,0.1)",
        }}
      >
        <X className="w-4 h-4" />
      </button>

      {/* Progress indicator */}
      <div
        className="absolute bottom-0 left-0 h-0.5 rounded-b-2xl"
        style={{
          background: type === "success" 
            ? "linear-gradient(90deg, #10b981 0%, #059669 100%)"
            : "linear-gradient(90deg, #ef4444 0%, #dc2626 100%)",
          animation: "shrink 5s linear forwards",
        }}
      />
      
      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}
