import { createContext, useContext, useState, useCallback, useRef } from "react";
import { gsap } from "gsap";
import { Check, X } from 'lucide-react';

const ToastContext = createContext(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const toastRefs = useRef(new Map());

  const removeToast = useCallback((id) => {
    const el = toastRefs.current.get(id);
    if (el) {
      gsap.to(el, {
        opacity: 0,
        x: 80,
        scale: 0.9,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
          toastRefs.current.delete(id);
        },
      });
    } else {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }
  }, []);

  const addToast = useCallback((message, type = "success", duration = 2500) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      {/* Toast Container */}
      <div
        className="fixed top-24 right-4 sm:right-6 z-[100] flex flex-col gap-3 pointer-events-none"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            ref={(el) => {
              if (el) {
                toastRefs.current.set(toast.id, el);
                gsap.fromTo(
                  el,
                  { opacity: 0, x: 80, scale: 0.9 },
                  { opacity: 1, x: 0, scale: 1, duration: 0.4, ease: "back.out(1.7)" }
                );
              }
            }}
            className={`pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-xl border backdrop-blur-md min-w-[280px] max-w-[380px] ${
              toast.type === "success"
                ? "bg-white border-green-100 text-green-800"
                : toast.type === "error"
                ? "bg-white border-red-100 text-red-800"
                : "bg-white border-gray-100 text-gray-800"
            }`}
          >
            <span
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                toast.type === "success"
                  ? "bg-green-50 text-green-600"
                  : toast.type === "error"
                  ? "bg-red-50 text-red-600"
                  : "bg-gray-50 text-gray-600"
              }`}
            >
              {toast.type === "success" ? (
                <Check strokeWidth={2.5} className="w-4 h-4" />
              ) : (
                <X strokeWidth={2.5} className="w-4 h-4" />
              )}
            </span>
            <p className="text-sm font-medium flex-1">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Dismiss notification"
            >
              <X strokeWidth={2} className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}