"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import Header from "./Header";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ProductsSection from "./ProductsSection";
import VideoSection from "./VideoSection";
import NewsSection from "./NewsSection";
import BrandsSection from "./BrandsSection";
import Footer from "./Footer";
import ContactDrawer from "./ContactDrawer";

export default function RoyalBeveragePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Stop/start Lenis when Menu or Contact Drawer opens/closes
  useEffect(() => {
    if (!lenisRef.current) return;
    if (contactOpen || menuOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [contactOpen, menuOpen]);

  // Lenis (synced with gsap.ticker) + GPU-only GSAP Animations + Parallax
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const isMobile =
      window.innerWidth <= 768 ||
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Initialize Lenis Smooth Scroll synced directly with GSAP's ticker
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.15,
      smoothWheel: !isMobile && !prefersReducedMotion,
      wheelMultiplier: 1,
      autoResize: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    if (!isMobile && !prefersReducedMotion) {
      gsap.ticker.add(tickLenis);
      gsap.ticker.lagSmoothing(0);
    }

    // 2. Lightweight ScrollTrigger Reveal Animations (GPU transform/opacity only)
    const ctx = gsap.context(() => {
      const getTriggerPoint = (el: Element) => {
        if (el.classList.contains("a-btn")) return "top 88%";
        if (el.closest("footer")) return "top 98%";
        return "top 80%";
      };

      document.querySelectorAll(".e-reveal, .e-reveal--section").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: getTriggerPoint(el),
          once: true,
          onEnter: () => el.classList.add("visible"),
        });
      });

      // Heading char-by-char SplitText triggers (no blur filter!)
      document.querySelectorAll<HTMLElement>(".e-reveal--heading").forEach((el) => {
        const isTag = el.classList.contains("a-tag");
        const isFooter = Boolean(el.closest("footer"));
        const split = new SplitText(el, {
          type: "words,chars",
          charsClass: "char",
          wordsClass: "word",
          aria: "none",
        });
        gsap.set(el, { opacity: 1 });
        gsap.set(split.chars, { opacity: 0, y: 14 });

        ScrollTrigger.create({
          trigger: el,
          start: isFooter ? "top 92%" : "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(split.chars, {
              opacity: 1,
              y: 0,
              ease: "power3.out",
              stagger: isTag ? 0.03 : 0.05,
              duration: isTag ? 0.35 : 0.45,
              force3D: true,
            });
          },
        });
      });

      // Word-by-word SplitText triggers (no blur filter!)
      document.querySelectorAll<HTMLElement>(".e-reveal--word").forEach((el) => {
        const isFooter = Boolean(el.closest("footer"));
        const split = new SplitText(el, {
          type: "words",
          wordsClass: "word",
          aria: "none",
        });
        gsap.set(el, { opacity: 1 });
        gsap.set(split.words, { opacity: 0, y: 20 });

        ScrollTrigger.create({
          trigger: el,
          start: isFooter ? "top 95%" : "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(split.words, {
              opacity: 1,
              y: 0,
              ease: "power3.out",
              stagger: 0.06,
              duration: 0.7,
              force3D: true,
            });
          },
        });
      });

      // Paragraph line-mask reveal triggers
      if (!prefersReducedMotion) {
        document.querySelectorAll<HTMLElement>(".e-reveal--text").forEach((el) => {
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            aria: "none",
          });
          gsap.set(el, { opacity: 1 });
          gsap.set(split.lines, { y: "110%" });

          ScrollTrigger.create({
            trigger: el,
            start: "top 82%",
            once: true,
            onEnter: () => {
              gsap.to(split.lines, {
                y: 0,
                stagger: 0.1,
                duration: 0.85,
                ease: "power3.out",
                force3D: true,
              });
            },
          });
        });
      } else {
        document.querySelectorAll<HTMLElement>(".e-reveal--text").forEach((el) => {
          el.classList.add("visible");
          el.style.opacity = "1";
        });
      }

      setTimeout(() => ScrollTrigger.refresh(), 500);
    });

    // 4. Cached Hero Mousemove Parallax (only active while hero is in viewport)
    const parallaxNodes = Array.from(
      document.querySelectorAll<HTMLElement>(".parallax")
    ).map((el) => ({
      el,
      speed: parseFloat(el.dataset.speed || "0.2"),
    }));

    let parallaxRaf = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion || isMobile || window.scrollY > window.innerHeight) {
        return;
      }
      if (parallaxRaf) cancelAnimationFrame(parallaxRaf);
      parallaxRaf = requestAnimationFrame(() => {
        for (let i = 0; i < parallaxNodes.length; i++) {
          const { el, speed } = parallaxNodes[i];
          const x = (e.clientX * -speed) / 15;
          const y = (e.clientY * -speed) / 15;
          el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (parallaxRaf) cancelAnimationFrame(parallaxRaf);
      gsap.ticker.remove(tickLenis);
      ctx.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>

      <main id="main">
        <Header
          menuOpen={menuOpen}
          onOpenMenu={() => setMenuOpen(true)}
          onCloseMenu={() => setMenuOpen(false)}
          onOpenContact={() => {
            setMenuOpen(false);
            setContactOpen(true);
          }}
        />

        {/* Shared Dark Backdrop Overlay */}
        <div
          onClick={() => {
            setMenuOpen(false);
            setContactOpen(false);
          }}
          className={`fixed inset-0 w-full h-screen bg-black/50 z-[11] transition-opacity duration-400 ${
            menuOpen || contactOpen
              ? "opacity-100 visible pointer-events-auto"
              : "opacity-0 invisible pointer-events-none"
          }`}
        />

        <HeroSection />
        <AboutSection />
        <ProductsSection />
        {/* <VideoSection /> */}
          {/* <BrandsSection /> */}
        <NewsSection />
      
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
