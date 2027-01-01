"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { withBasePath } from "@/lib/basePath";

interface HeroSlide {
  id: string;
  headlineTop: string;
  headlineBottom: string;
  textColor: string;
  tabLabel: string;
  leftBg: string;
  rightBg: string;
  bottle: string;
  can: string;
  fruit: string;
  fruitHeightClass: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "water",
    headlineTop: "The purity of",
    headlineBottom: "mineral water!",
    textColor: "#ffffff",
    tabLabel: "water",
    leftBg: "#3CC5DA",
    rightBg: "#DFE7EB",
    bottle: withBasePath("/images/hero-slider/water2.png"),
    can: withBasePath("/images/hero-slider/drop.png"),
    fruit: withBasePath("/images/hero-slider/drop1.png"),
    fruitHeightClass: "h-[210px] sm:h-[260px] lg:h-[550px] lg:mr-[20px]",
  },
  {
    id: "ginger",
    headlineTop: "The power of",
    headlineBottom: "ginger!",
    textColor: "#ffffff",
    tabLabel: "Ginger",
    leftBg: "#F2C44D",
    rightBg: "#07521A",
    bottle: withBasePath("/images/hero-slider/ginger-mockup.png"),
    can: withBasePath("/images/hero-slider/ginger1.png"),
    fruit: withBasePath("/images/hero-slider/ginger3.png"),
    fruitHeightClass: "h-[210px] sm:h-[260px] lg:h-[300px]",
  },
  {
    id: "lime",
    headlineTop: "The power of",
    headlineBottom: "lime!",
    textColor: "#44c72b",
    tabLabel: "Lime",
    leftBg: "#ffff6b",
    rightBg: "#ffffc2",
    bottle: withBasePath("/images/hero-slider/mockup-lime.png"),
    can: withBasePath("/images/hero-slider/lemon7.png"),
    fruit: withBasePath("/images/hero-slider/lemon3.png"),
    fruitHeightClass: "h-[240px] sm:h-[300px] lg:h-[350px]",
  },
  {
    id: "mintlime",
    headlineTop: "The power of",
    headlineBottom: "mintlime!",
    textColor: "#ffffff",
    tabLabel: "MintLime",
    leftBg: "#c8ff3b",
    rightBg: "#ebffb3",
    bottle: withBasePath("/images/hero-slider/mockup-mint-lime.png"),
    can: withBasePath("/images/hero-slider/mintlime4.png"),
    fruit: withBasePath("/images/hero-slider/lime.png"),
    fruitHeightClass: "h-[210px] sm:h-[260px] lg:h-[300px]",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wheelLockRef = useRef(false);
  const lockTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeIndexRef = useRef(0);

  const goToSlide = useCallback((nextIdx: number) => {
    setActiveIndex((current) => {
      if (nextIdx === current || nextIdx < 0 || nextIdx >= HERO_SLIDES.length) {
        return current;
      }
      setPrevIndex(current);
      activeIndexRef.current = nextIdx;
      return nextIdx;
    });
  }, []);

  // Run Webflow IX2-style diagonal wipe + staggered entrance whenever activeIndex changes
  useEffect(() => {
    const slideEl = slideRefs.current[activeIndex];
    if (!slideEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const colLeft = slideEl.querySelector<HTMLElement>(".hero-col-left");
    const colRight = slideEl.querySelector<HTMLElement>(".hero-col-right");
    const vignette = slideEl.querySelector<HTMLElement>(".hero-vignette");
    const vignetteText = slideEl.querySelector<HTMLElement>(".hero-vignette-text");
    const headline = slideEl.querySelector<HTMLElement>(".hero-headline");
    const bottle = slideEl.querySelector<HTMLElement>(".hero-bottle");
    const can = slideEl.querySelector<HTMLElement>(".hero-can");
    const fruit = slideEl.querySelector<HTMLElement>(".hero-fruit");
    const palmTop = slideEl.querySelector<HTMLElement>(".hero-palm-top");
    const palmDown = slideEl.querySelector<HTMLElement>(".hero-palm-down");

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [colLeft, colRight, vignette, vignetteText, headline, bottle, can, fruit, palmTop, palmDown],
          { clearProps: "all", opacity: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { force3D: true } });

      // 1. Diagonal split wipe (left drops from top, right rises from bottom along 30deg axis)
      if (colLeft) {
        tl.fromTo(
          colLeft,
          { yPercent: -100 },
          { yPercent: 0, duration: 0.52, ease: "power3.out" },
          0
        );
      }
      if (colRight) {
        tl.fromTo(
          colRight,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.52, ease: "power3.out" },
          0
        );
      }

      // 2. Rotated color tab slides out from behind diagonal seam
      if (vignette) {
        tl.fromTo(
          vignette,
          { xPercent: -100 },
          { xPercent: 0, duration: 0.48, ease: "power3.out" },
          0.12
        );
      }

      // 3. Headline, bottle, can, fruit, and tab label stagger in
      if (headline) {
        tl.fromTo(
          headline,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
          0.16
        );
      }
      if (bottle) {
        tl.fromTo(
          bottle,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
          0.18
        );
      }
      if (can) {
        tl.fromTo(
          can,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
          0.26
        );
      }
      if (fruit) {
        tl.fromTo(
          fruit,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.72, ease: "power2.out" },
          0.32
        );
      }
      if (vignetteText) {
        tl.fromTo(
          vignetteText,
          { opacity: 0 },
          { opacity: 1, duration: 0.55, ease: "power2.out" },
          0.38
        );
      }

      // 4. Corner monstera palms slide in from top & bottom
      if (palmTop) {
        tl.fromTo(
          palmTop,
          { yPercent: -100 },
          { yPercent: 0, duration: 0.78, ease: "power3.out" },
          0.2
        );
      }
      if (palmDown) {
        tl.fromTo(
          palmDown,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.78, ease: "power3.out" },
          0.22
        );
      }
    }, slideEl);

    return () => {
      ctx.revert();
    };
  }, [activeIndex]);

  // Continuous silky cursor parallax on the active slide (GSAP quickTo)
  useEffect(() => {
    const slideEl = slideRefs.current[activeIndex];
    if (!slideEl) return;

    const isMobile =
      window.innerWidth <= 991 ||
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isMobile || prefersReducedMotion) return;

    const bottleWrap = slideEl.querySelector<HTMLElement>(".hero-parallax-bottle");
    const canWrap = slideEl.querySelector<HTMLElement>(".hero-parallax-can");
    const fruitWrap = slideEl.querySelector<HTMLElement>(".hero-parallax-fruit");

    if (!bottleWrap || !canWrap || !fruitWrap) return;

    const bottleX = gsap.quickTo(bottleWrap, "x", { duration: 0.45, ease: "power2.out" });
    const bottleY = gsap.quickTo(bottleWrap, "y", { duration: 0.45, ease: "power2.out" });
    const canX = gsap.quickTo(canWrap, "x", { duration: 0.45, ease: "power2.out" });
    const canY = gsap.quickTo(canWrap, "y", { duration: 0.45, ease: "power2.out" });
    const fruitX = gsap.quickTo(fruitWrap, "x", { duration: 0.5, ease: "power2.out" });
    const fruitY = gsap.quickTo(fruitWrap, "y", { duration: 0.5, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 .. +1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2; // -1 .. +1

      // Exact Webflow parallax directions & amplitudes
      bottleX(nx * 8);
      bottleY(ny * 8);

      canX(nx * -5);
      canY(ny * -5);

      fruitX(nx * -5);
      fruitY(6.5 + ny * 1.5);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [activeIndex]);

  // Smooth wheel & mobile touch slide-switching at the hero, releasing naturally into page scroll after the last slide
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const triggerSlideStep = (direction: 1 | -1) => {
      if (wheelLockRef.current) return;
      const curr = activeIndexRef.current;
      const next = curr + direction;
      if (next < 0 || next >= HERO_SLIDES.length) return;

      wheelLockRef.current = true;
      goToSlide(next);
      if (lockTimeoutRef.current) clearTimeout(lockTimeoutRef.current);
      lockTimeoutRef.current = setTimeout(() => {
        wheelLockRef.current = false;
      }, 700);
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.scrollY > 6) return;
      const curr = activeIndexRef.current;

      // Prevent momentum scroll bleed while a slide transition is locked
      if (wheelLockRef.current) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      if (e.deltaY > 0 && curr < HERO_SLIDES.length - 1) {
        e.preventDefault();
        e.stopPropagation();
        if (e.deltaY > 15) {
          triggerSlideStep(1);
        }
      } else if (e.deltaY < 0 && curr > 0) {
        e.preventDefault();
        e.stopPropagation();
        if (e.deltaY < -15) {
          triggerSlideStep(-1);
        }
      }
    };

    // Mobile vertical touch swipe lock: require stepping through all hero slides before scrolling down
    let touchStartY: number | null = null;
    let touchStartX: number | null = null;
    let touchLastY: number | null = null;
    let startedAtTop = false;
    let touchHandled = false;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a")) return;

      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
      touchLastY = touchStartY;
      startedAtTop = window.scrollY <= 10;
      touchHandled = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!startedAtTop || touchStartY === null || touchStartX === null || e.touches.length !== 1) {
        return;
      }

      const currentY = e.touches[0].clientY;
      const currentX = e.touches[0].clientX;
      touchLastY = currentY;

      const deltaY = touchStartY - currentY; // > 0 = swipe up (scroll down)
      const deltaX = touchStartX - currentX;

      // Ignore primarily horizontal gestures
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
        return;
      }

      const curr = activeIndexRef.current;

      // Keep page locked during the same gesture after a slide switch or while transition lock is active
      if (touchHandled || wheelLockRef.current) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      if (deltaY > 0 && curr < HERO_SLIDES.length - 1) {
        if (e.cancelable) e.preventDefault();
        if (deltaY >= 30) {
          touchHandled = true;
          triggerSlideStep(1);
        }
      } else if (deltaY < 0 && curr > 0) {
        if (e.cancelable) e.preventDefault();
        if (deltaY <= -30) {
          touchHandled = true;
          triggerSlideStep(-1);
        }
      }
    };

    const handleTouchEnd = () => {
      if (
        startedAtTop &&
        !touchHandled &&
        !wheelLockRef.current &&
        touchStartY !== null &&
        touchLastY !== null
      ) {
        const deltaY = touchStartY - touchLastY;
        const curr = activeIndexRef.current;
        if (deltaY >= 24 && curr < HERO_SLIDES.length - 1) {
          triggerSlideStep(1);
        } else if (deltaY <= -24 && curr > 0) {
          triggerSlideStep(-1);
        }
      }

      touchStartY = null;
      touchStartX = null;
      touchLastY = null;
      startedAtTop = false;
      touchHandled = false;
    };

    section.addEventListener("wheel", handleWheel, { passive: false });
    section.addEventListener("touchstart", handleTouchStart, { passive: true });
    section.addEventListener("touchmove", handleTouchMove, { passive: false });
    section.addEventListener("touchend", handleTouchEnd, { passive: true });
    section.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    return () => {
      section.removeEventListener("wheel", handleWheel);
      section.removeEventListener("touchstart", handleTouchStart);
      section.removeEventListener("touchmove", handleTouchMove);
      section.removeEventListener("touchend", handleTouchEnd);
      section.removeEventListener("touchcancel", handleTouchEnd);
      if (lockTimeoutRef.current) {
        clearTimeout(lockTimeoutRef.current);
        lockTimeoutRef.current = null;
      }
    };
  }, [goToSlide]);

  // Keyboard Left/Right navigation when hero is visible
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (window.scrollY > 100) return;
      const curr = activeIndexRef.current;
      if (e.key === "ArrowRight" && curr < HERO_SLIDES.length - 1) {
        goToSlide(curr + 1);
      } else if (e.key === "ArrowLeft" && curr > 0) {
        goToSlide(curr - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToSlide]);

  return (
    <section
      ref={sectionRef}
      id="main-content"
      role="region"
      aria-label="Featured Flavors Hero Slider"
      className="relative w-full h-screen min-h-[640px] overflow-hidden select-none"
    >
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        const isPrev = index === prevIndex;
        const isVisible = isActive || isPrev;

        return (
          <div
            key={slide.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full overflow-hidden ${
              isActive
                ? "z-[2] pointer-events-auto"
                : isPrev
                ? "z-[1] pointer-events-none"
                : "z-0 opacity-0 pointer-events-none"
            }`}
            style={{ visibility: isVisible ? "visible" : "hidden" }}
          >
            {/* 1. Rotated +30deg Diagonal Split Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[190vw] h-[190vh] rotate-[30deg] flex pointer-events-none">
              {/* Left Panel */}
            <div
  className="hero-col-left w-1/2 h-full relative z-[2] will-change-transform "
  style={{ backgroundColor: slide.leftBg }}
>

</div>

              {/* Right Panel + Protruding Rotated Color Tab (.vignette) */}
              <div
                className="hero-col-right w-1/2 h-full relative z-[1] will-change-transform"
                style={{ backgroundColor: slide.rightBg }}
              >
                <div
                  className="hero-vignette hidden lg:flex items-center justify-center absolute left-0 top-1/2 w-[285px] h-[285px] will-change-transform"
                  style={{
                    backgroundColor: slide.leftBg,
                    transform: "translate3d(-1px, -50%, 0)",
                  }}
                >
                  <span
                    className={`hero-vignette-text ${
                      slide.id === "water" ? "font-courgette" : "font-ortland uppercase"
                    } text-[46px] leading-none -rotate-90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.08)]`}
                    style={{ color: slide.textColor }}
                  >
                    {slide.tabLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Corner Monstera Palm Leaves */}
            <img
              src={withBasePath("/images/hero-slider/palm-top.png")}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="hero-palm-top absolute top-0 left-0 w-[34vw] lg:w-[25vw] max-w-[380px] h-auto z-[4] pointer-events-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.16)] will-change-transform"
            />
            <img
              src={withBasePath("/images/hero-slider/palm-down.png")}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="hero-palm-down absolute bottom-0 right-0 w-[46vw] lg:w-[35vw] max-w-[520px] h-auto z-[4] pointer-events-none drop-shadow-[0_-10px_24px_rgba(0,0,0,0.16)] will-change-transform"
            />

            {/* 3. Left Headline (moves to top-center on <= 991px) */}
            <div className="absolute inset-0 z-[5] pointer-events-none flex flex-col items-center lg:items-start justify-start lg:justify-center pt-[12vh] lg:pt-0 lg:pl-[10vw] px-6">
              <h1
                className={`hero-headline ${
                  slide.id === "water" ? "font-courgette" : "font-ortland uppercase"
                } text-[44px] sm:text-[56px] lg:text-[60px] leading-[1.12] text-center lg:text-left max-w-[460px] drop-shadow-[0_4px_16px_rgba(0,0,0,0.12)]`}
                style={{ color: slide.textColor }}
              >
                {slide.headlineTop}
                <br />
                {slide.headlineBottom}
              </h1>
            </div>

            {/* 4. Centered Bottle + Can + Fruit Composition with Cursor Parallax */}
            <div className="absolute inset-0 z-[4] pointer-events-none flex items-center justify-center pt-[14vh] lg:pt-0">
              <div className="relative flex items-center justify-center w-[320px] sm:w-[420px] lg:w-[540px] h-[420px] lg:h-[540px]">
                {/* Fruit Behind Bottle & Can */}
                <div className="hero-parallax-fruit absolute left-[6%] sm:left-[8%] lg:left-[6%] top-1/2 -translate-y-1/2 z-[1] will-change-transform">
                  <img
                    src={slide.fruit}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    className={`hero-fruit ${slide.fruitHeightClass} w-auto object-contain`}
                  />
                </div>

                {/* Tall Bottle Centered */}
                <div className="hero-parallax-bottle relative z-[2] will-change-transform">
                  <img
                    src={slide.bottle}
                    alt={`${slide.headlineBottom} glass bottle`}
                    decoding="async"
                    className="hero-bottle h-[340px] sm:h-[420px] lg:h-[520px] w-auto object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.18)]"
                  />
                </div>

                {/* Can Overlapping Lower-Right */}
                <div className="hero-parallax-can absolute right-[10%] sm:right-[15%] lg:right-[4%] bottom-[16%] lg:bottom-[2%] z-[3] will-change-transform">
                  <img
                    src={slide.can}
                    alt={`${slide.headlineBottom} can`}
                    decoding="async"
                    className="hero-can h-[175px] sm:h-[215px] lg:h-[250px] w-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.18)]"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* 5. Right-Edge Vertical Pagination Dots */}
      <div
        role="tablist"
        aria-label="Hero flavor slides"
        className="absolute right-5 md:right-10 top-1/2 -translate-y-1/2 z-[8] flex flex-col items-center gap-[8px]"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Show ${slide.headlineBottom} slide`}
              onClick={() => goToSlide(idx)}
              className={`rounded-full cursor-pointer transition-all duration-300 ease-out ${
                isCurrent
                  ? "w-[30px] h-[30px] bg-black/20 border-transparent"
                  : "w-[10px] h-[10px] bg-transparent border border-black/35 hover:scale-125"
              }`}
            />
          );
        })}
      </div>

      {/* 6. Mobile Prev/Next Arrows (visible <= 991px, matching Webflow responsive) */}
      <div className="lg:hidden absolute bottom-6 left-6 z-[8] flex items-center gap-3">
        <button
          type="button"
          onClick={() =>
            goToSlide((activeIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous flavor"
          className="icon-arrow-left w-11 h-11 rounded-full bg-black/15 text-white text-[16px] inline-flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        />
        <button
          type="button"
          onClick={() => goToSlide((activeIndex + 1) % HERO_SLIDES.length)}
          aria-label="Next flavor"
          className="icon-arrow-right w-11 h-11 rounded-full bg-black/15 text-white text-[16px] inline-flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        />
      </div>
    </section>
  );
}
