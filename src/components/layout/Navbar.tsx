"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/common/ThemeProvider";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 backdrop-blur-md bg-[var(--bg-primary)]/85">
      <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="font-sans text-[25px] font-semibold tracking-tight text-[var(--text-primary)] hover:opacity-90 transition-opacity leading-none"
        >
          S<span className="text-[var(--accent-lime)]">.</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[12px] text-[var(--text-primary)]/85 hover:text-[var(--accent-lime)] transition-colors duration-[250ms] tracking-wide font-sans font-normal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Theme Switch + Download Resume + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="w-8 h-8 rounded-[3px] border border-[var(--border-medium)] bg-transparent flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-lime)] hover:border-[var(--accent-lime)] transition-colors duration-[250ms] cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun size={14} strokeWidth={1.6} />
            ) : (
              <Moon size={14} strokeWidth={1.6} />
            )}
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[3px] border border-[var(--border-medium)] bg-transparent text-[11px] font-medium text-[var(--text-primary)] hover:text-[var(--accent-lime)] hover:border-[var(--accent-lime)] transition-all duration-[250ms] tracking-wide font-sans"
          >
            <span>Download Resume</span>
            <ArrowUpRight size={11} className="text-[var(--accent-lime)]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden w-8 h-8 rounded-[3px] border border-[var(--border-medium)] bg-transparent flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-lime)] hover:border-[var(--accent-lime)] transition-colors duration-[250ms] cursor-pointer"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-md px-6 py-4 flex flex-col gap-3"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-[14px] text-[var(--text-primary)] hover:text-[var(--accent-lime)] transition-colors font-sans"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[3px] border border-[var(--border-medium)] text-[12px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors font-sans"
          >
            <span>Download Resume</span>
            <ArrowUpRight size={12} className="text-[var(--accent-lime)]" />
          </a>
        </nav>
      )}
    </header>
  );
}
