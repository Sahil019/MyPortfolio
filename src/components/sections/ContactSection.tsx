"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";

/**
 * Section 07 — CONTACT
 * Editorial closing headline, primary/secondary actions, vertical divider,
 * and verified contact links over a dark mossy foreground blend.
 */
export const ContactSection: React.FC = () => {
  const [contactImgError, setContactImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 98%",
          once: true,
          fastScrollEnd: true,
        },
      });

      tl.from(
        leftRef.current,
        { opacity: 0.15, y: 14, duration: 0.65, ease: "power3.out", clearProps: "opacity,transform" },
        0
      ).from(
        rightRef.current,
        { opacity: 0.15, y: 12, duration: 0.6, ease: "power3.out", clearProps: "opacity,transform" },
        0.12
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative w-full pt-14 pb-28 bg-[var(--bg-primary)] overflow-hidden transition-colors duration-300"
    >
      {/* Background Photo Container */}
      <div className="absolute bottom-0 left-0 right-0 h-64 sm:h-72 pointer-events-none select-none z-0">
        {!contactImgError ? (
          <Image
            src="/images/contact-bg.jpg"
            alt="Contact Mossy Boulders Foreground"
            fill
            loading="eager"
            sizes="100vw"
            onError={() => setContactImgError(true)}
            className="object-cover object-bottom opacity-90 [.light_&]:opacity-25 [.light_&]:grayscale-[40%] transition-opacity duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-t from-[var(--bg-secondary)] via-[var(--bg-primary)]/60 to-[var(--bg-primary)] opacity-70" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-primary)]/25 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-6">
        <div className="text-[11px] font-sans tracking-[0.25em] uppercase mb-6 flex items-center gap-2 font-medium select-none">
          <span className="text-[var(--accent-gold)]">07</span>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="text-[var(--text-secondary)]">CONTACT</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Headline, Copy & Buttons */}
          <div ref={leftRef} className="lg:col-span-7 space-y-6">
            <h2
              id="contact-heading"
              className="font-serif font-normal text-5xl sm:text-6xl lg:text-[68px] tracking-[-0.025em] leading-[0.9] text-[var(--text-primary)]"
            >
              Let&apos;s build
              <br />
              something <em className="italic text-[var(--accent-lime)]">great.</em>
            </h2>

            <p className="text-[var(--text-secondary)] text-[14.5px] leading-[1.6] max-w-[420px] font-sans">
              I&apos;m always open to building meaningful products, solving
              engineering challenges and collaborating on exciting
              opportunities.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="mailto:surezsharma@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[var(--accent-lime)] text-[#080B09] [.light_&]:text-[#F5F2EB] font-semibold text-[12px] tracking-wide hover:opacity-90 transition-opacity duration-200 font-sans"
              >
                <span>Get In Touch</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] border border-[var(--border-medium)] bg-transparent text-[var(--text-primary)] font-medium text-[12px] tracking-wide hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors duration-200 font-sans"
              >
                <span>Download Resume</span>
                <ArrowDown size={13} />
              </a>
            </div>
          </div>

          {/* Right Contact Details List with Vertical Divider */}
          <div
            ref={rightRef}
            className="lg:col-span-5 lg:border-l lg:border-[var(--border-medium)] lg:pl-10 space-y-4 pt-1"
          >
            <a
              href="mailto:surezsharma@gmail.com"
              className="flex items-center gap-3 text-[12px] text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors font-sans"
            >
              <Mail size={14} className="text-[var(--text-muted)] shrink-0" />
              <span>surezsharma@gmail.com</span>
            </a>

            <a
              href="https://linkedin.com/in/sahil-sharma-8b8154264"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[12px] text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors font-sans"
            >
              <svg
                className="w-3.5 h-3.5 fill-current text-[var(--text-muted)] shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.4 1.4 0 0 0 1.4-1.4 1.4 1.4 0 0 0-1.4-1.4 1.4 1.4 0 0 0-1.4 1.4c0 .77.62 1.4 1.4 1.4m1.4 9.74v-8.37H5.06v8.37h2.8z" />
              </svg>
              <span>linkedin.com/in/sahil-sharma-8b8154264</span>
            </a>

            <a
              href="https://github.com/Sahil019"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[12px] text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors font-sans"
            >
              <svg
                className="w-3.5 h-3.5 fill-current text-[var(--text-muted)] shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>github.com/Sahil019</span>
            </a>

            <div className="flex items-center gap-3 text-[12px] text-[var(--text-secondary)] font-sans">
              <MapPin size={14} className="text-[var(--text-muted)] shrink-0" />
              <span>Pune, Maharashtra, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
