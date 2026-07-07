"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HeartPulse, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050816]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="#top" className="flex items-center gap-3" aria-label="OrganMatch home">
          <span className="grid size-11 place-items-center rounded-2xl border border-[#EAE0CF]/20 bg-[#EAE0CF]/10 text-[#EAE0CF] shadow-lg shadow-black/20">
            <HeartPulse className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-base font-extrabold tracking-tight text-white">OrganMatch AI</span>
            <span className="block text-xs font-medium text-[#EAE0CF]/60">Graph-powered allocation</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-[#EAE0CF]/72 transition hover:bg-white/8 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#algorithms"
            className="rounded-full border border-white/14 px-5 py-2.5 text-sm font-bold text-white transition hover:border-[#EAE0CF]/50 hover:bg-white/8"
          >
            Demo
          </Link>
          <Link
            href="#registration"
            className="rounded-full bg-[#EAE0CF] px-5 py-2.5 text-sm font-extrabold text-[#111844] shadow-lg shadow-[#EAE0CF]/10 transition hover:-translate-y-0.5 hover:bg-white"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-2xl border border-white/12 text-white transition hover:bg-white/8 lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#050816]/95 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-semibold text-[#EAE0CF]/78 transition hover:bg-white/8 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#registration"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl bg-[#EAE0CF] px-4 py-3 text-center text-sm font-extrabold text-[#111844]"
              >
                Get Started
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
