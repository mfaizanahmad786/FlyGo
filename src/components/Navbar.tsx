"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { ContactModal, SignInModal } from "./Modals";

const links = [
  { label: "Home", href: "#home" },
  { label: "About us", href: "#about" },
  { label: "Routes", href: "#routes" },
  { label: "Reviews", href: "#why" },
  { label: "Blogs", href: "#partner" },
];

const languages = [
  { code: "EN", name: "English" },
  { code: "FR", name: "Français" },
  { code: "DE", name: "Deutsch" },
  { code: "ES", name: "Español" },
  { code: "UR", name: "اردو" },
];

export default function Navbar() {
  const [lang, setLang] = useState("EN");
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const [contact, setContact] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-50 bg-white"
      >
        <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:h-[100px] sm:px-5 lg:px-[16px]">
          <div className="flex items-center gap-10 xl:gap-[70px]">
            <a href="#home" aria-label="Flygo home" className="text-[26px] sm:text-[30px]">
              <Logo />
            </a>
            <ul className="hidden items-center gap-8 lg:flex xl:gap-[46px]">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[14px] text-black/85 transition hover:text-black">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-4 sm:gap-7">
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                className="flex items-center gap-1 text-[14px] font-medium"
              >
                {lang}
                <ChevronDown size={15} className={`transition ${langOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.ul
                    role="listbox"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-[calc(100%+12px)] w-[150px] overflow-hidden rounded-2xl border border-black/10 bg-white py-2 shadow-xl"
                  >
                    {languages.map((l) => (
                      <li key={l.code}>
                        <button
                          role="option"
                          aria-selected={lang === l.code}
                          onClick={() => {
                            setLang(l.code);
                            setLangOpen(false);
                          }}
                          className={`flex w-full items-center justify-between px-4 py-2 text-left text-[13px] transition hover:bg-mist ${
                            lang === l.code ? "font-semibold" : ""
                          }`}
                        >
                          {l.name}
                          <span className="text-black/50">{l.code}</span>
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setSignIn(true)}
              className="hidden text-[14px] font-medium uppercase tracking-wide sm:block"
            >
              Sign in
            </button>
            <button
              onClick={() => setContact(true)}
              className="hidden h-[46px] items-center rounded-full bg-black px-9 text-[14px] text-white transition hover:bg-black/85 sm:flex"
            >
              Contact
            </button>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-black/5 bg-white lg:hidden"
            >
              <ul className="flex flex-col gap-1 px-5 py-4">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-[15px] hover:bg-mist"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="mt-2 flex gap-3 px-3">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setSignIn(true);
                    }}
                    className="rounded-full border border-black px-5 py-2.5 text-[14px] font-medium uppercase"
                  >
                    Sign in
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setContact(true);
                    }}
                    className="rounded-full bg-black px-6 py-2.5 text-[14px] text-white"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <SignInModal open={signIn} onClose={() => setSignIn(false)} />
      <ContactModal open={contact} onClose={() => setContact(false)} />
    </>
  );
}
