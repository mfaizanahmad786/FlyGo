"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

function Shell({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            className="relative w-full max-w-[440px] rounded-[28px] bg-white p-8 shadow-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 transition hover:bg-mist"
            >
              <X size={18} />
            </button>
            <h3 className="font-display text-[44px] font-extrabold uppercase leading-none">{title}</h3>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputCls =
  "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[14px] outline-none transition focus:border-black";

export function SignInModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <Shell open={open} onClose={onClose} title="Sign in">
      {done ? (
        <p className="mt-6 text-[15px] text-black/70">Welcome back! You are signed in to FLYGO®.</p>
      ) : (
        <form
          className="mt-6 flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <input className={inputCls} type="email" required placeholder="Email address" aria-label="Email address" />
          <input className={inputCls} type="password" required placeholder="Password" aria-label="Password" />
          <button
            type="submit"
            className="mt-2 rounded-full bg-black px-6 py-3 text-[14px] font-medium text-white transition hover:bg-black/85"
          >
            Sign in
          </button>
          <p className="text-center text-[13px] text-black/50">
            New to Flygo? <span className="cursor-pointer text-black underline">Create an account</span>
          </p>
        </form>
      )}
    </Shell>
  );
}

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  return (
    <Shell open={open} onClose={onClose} title="Contact us">
      {sent ? (
        <p className="mt-6 text-[15px] text-black/70">Thanks for reaching out! Our team will get back to you shortly.</p>
      ) : (
        <form
          className="mt-6 flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <input className={inputCls} required placeholder="Your name" aria-label="Your name" />
          <input className={inputCls} type="email" required placeholder="Email address" aria-label="Email address" />
          <textarea className={`${inputCls} min-h-[110px] resize-none`} required placeholder="How can we help?" aria-label="Message" />
          <button
            type="submit"
            className="mt-2 rounded-full bg-black px-6 py-3 text-[14px] font-medium text-white transition hover:bg-black/85"
          >
            Send message
          </button>
        </form>
      )}
    </Shell>
  );
}
