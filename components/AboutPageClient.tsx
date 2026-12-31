"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import Header from "./Header";
import Footer from "./Footer";
import ContactDrawer from "./ContactDrawer";
import { ProductsBottomWaveSvg, ProductsTopWaveSvg } from "./BrandIcons";
import { withBasePath } from "@/lib/basePath";

interface PillarItem {
  title: string;
  description: string;
  icon: "mission" | "vision" | "position";
}

interface ImpactItem {
  title: string;
  description: string;
  badge: string;
}

interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  extraLines?: string[];
  images: [string, string, string];
}

const CORE_PILLARS: PillarItem[] = [
  {
    title: "Mission",
    description:
      "To craft premium, refreshing beverages that exceed consumer expectations guided by innovation, precision, and an unwavering commitment to excellence.",
    icon: "mission",
  },
  {
    title: "Vision",
    description:
      "Become a global leader in beverage solutions—expanding our reach internationally while shaping the future of the beverage industry through quality and innovation.",
    icon: "vision",
  },
  {
    title: "Position",
    description:
      "As a trusted name in the beverage industry, we deliver cutting-edge, high-quality products to both regional and international markets combining tradition with innovation.",
    icon: "position",
  },
];

const IMPACT_TOP: ImpactItem[] = [
  {
    badge: "01",
    title: "Regional Impact",
    description:
      "We serve regional and international markets with pure mineral water and naturally inspired flavours crafted for everyday refreshment.",
  },
  {
    badge: "02",
    title: "Shaping Future",
    description:
      "Focused on growth and innovation, we are redefining modern beverages with natural extracts, balanced minerals, and vibrant taste.",
  },
  {
    badge: "03",
    title: "Regional Reach",
    description:
      "Backed by trusted production standards and strong distribution partnerships across regional and expanding export markets.",
  },
];

const IMPACT_BOTTOM: ImpactItem[] = [
  {
    badge: "04",
    title: "Our Origins",
    description:
      "Established in 1994, our journey began in the beverage industry with a focus on quality, craft, and refreshing non-alcoholic drinks.",
  },
  {
    badge: "05",
    title: "Global Vision",
    description:
      "Our mission has evolved to expand into international markets, delivering premium mineral water and flavoured beverages worldwide.",
  },
  {
    badge: "06",
    title: "Future Forward",
    description:
      "With continuous innovation and sustainable expansion, we set the standard for beverage excellence in every single bottle.",
  },
];

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "1994",
    title: "Year of establishment",
    description:
      "Began production of non-alcoholic carbonated beverages in the plastic bottle production line.",
    images: [
      withBasePath("/images/about/timeline-1-2.webp"),
      withBasePath("/images/about/timeline-16-2.webp"),
      withBasePath("/images/about/timeline-24-2.webp"),
    ],
  },
  {
    year: "2002",
    title: "Launch of the canning line",
    description:
      "Expanded bottling capabilities alongside our non-alcoholic beverage production lines.",
    images: [
      withBasePath("/images/about/timeline-16-2.webp"),
      withBasePath("/images/about/timeline-20-2.webp"),
      withBasePath("/images/about/timeline-23-1.webp"),
    ],
  },
  {
    year: "2004",
    title: "Licensed by Royal Crown Cola",
    description:
      "Licensed to produce iconic international refreshment brands across the region.",
    images: [
      withBasePath("/images/about/timeline-14-1.webp"),
      withBasePath("/images/about/timeline-15-1.webp"),
      withBasePath("/images/about/timeline-20-1-1.webp"),
    ],
  },
  {
    year: "2008",
    title: "Launch of Red Rain",
    description: "Introduced a clean-tasting energy drink crafted for active lifestyles.",
    images: [
      withBasePath("/images/about/timeline-11-1.webp"),
      withBasePath("/images/about/timeline-12-1.webp"),
      withBasePath("/images/about/timeline-13-1.webp"),
    ],
  },
  {
    year: "2010–2021",
    title: "Launch of new flavors",
    description: "Orange, Tropic, Bitter Lemon, Lemon Lime, and Exotic.",
    images: [
      withBasePath("/images/about/timeline-1-2.webp"),
      withBasePath("/images/about/timeline-3-2.webp"),
      withBasePath("/images/about/timeline-8-1.webp"),
    ],
  },
  {
    year: "2022",
    title: "Frostea & Flavored Water",
    description: "Frostea — Iced tea beverage with peach flavor.",
    extraLines: ["Lemon-flavored refreshing mineral water."],
    images: [
      withBasePath("/images/about/timeline-4-1.webp"),
      withBasePath("/images/about/timeline-6-1.webp"),
      withBasePath("/images/about/timeline-7-1.webp"),
    ],
  },
  {
    year: "2024",
    title: "Zero Sugar & New Formats",
    description:
      "No Sugar, Mango Melon, and Tonic sugar-free beverages with new flavors in CAN and PET.",
    extraLines: ["Celebrating 20 years of beverage craftsmanship and regional leadership."],
    images: [
      withBasePath("/images/about/timeline-17-1.webp"),
      withBasePath("/images/about/timeline-18-1.webp"),
      withBasePath("/images/about/timeline-19-1.webp"),
    ],
  },
  {
    year: "2025",
    title: "Next-Generation Expansion",
    description:
      "New natural flavours including Forest Fruits, Elderberry, Lemon Peach, Natural Lime, Ginger, and MintLime.",
    extraLines: ["Expanded export lineup crafted for international markets."],
    images: [
      withBasePath("/images/about/timeline-3-2.webp"),
      withBasePath("/images/about/timeline-21-1.webp"),
      withBasePath("/images/about/timeline-24-1-1.webp"),
    ],
  },
];

function HandDrawnOvalSvg() {
  return (
    <svg
      className="w-[210px] sm:w-[235px] lg:w-[250px] h-auto block"
      viewBox="0 0 250.83 111.78"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#024a10"
        d="M178.7,12.37c18.46-.6,49.13,8.55,62.31,21.77,24.49,24.59-18.74,46.18-37.43,54.09-45.42,19.2-102.02,25.22-150.75,18.25-25.34-3.63-69.12-15.27-41.51-48C33.45,32.22,87.6,15.12,120.73,8.7,154.47,2.16,190.42-.14,224.03,6.4l-1.03,1.99c-6.89-1-13.97-2.44-20.91-2.97C149.64,1.44,61.2,16.98,21.27,53.52c-32.26,29.52-3.52,44.49,26.7,49.83,49.18,8.7,109.87,2.25,155.59-18.1,26.38-11.75,62.65-35.65,20.97-58.52-14.21-7.8-26.61-10.22-42.38-12.36-1.49-.2-3.07-.13-3.46-2h.01Z"
      />
    </svg>
  );
}

const IMPACT_BOTTLES = [
  withBasePath("/images/hero-slider/water2.png"),
  withBasePath("/images/hero-slider/mockup-lime.png"),
  withBasePath("/images/hero-slider/mockup-mint-lime.png"),
  withBasePath("/images/hero-slider/ginger-mockup.png"),
  withBasePath("/images/hero-slider/water2.png"),
  withBasePath("/images/hero-slider/mockup-mint-lime.png"),
];

const IMPACT_ALL: ImpactItem[] = [...IMPACT_TOP, ...IMPACT_BOTTOM];

export default function AboutPageClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeImpact, setActiveImpact] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const impactBottleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (contactOpen || menuOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [contactOpen, menuOpen]);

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

    const ctx = gsap.context(() => {
      document.querySelectorAll(".e-reveal, .e-reveal--section").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: el.closest("footer") ? "top 98%" : "top 85%",
          once: true,
          onEnter: () => el.classList.add("visible"),
        });
      });

      document.querySelectorAll<HTMLElement>(".e-reveal--heading").forEach((el) => {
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
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(split.chars, {
              opacity: 1,
              y: 0,
              ease: "power3.out",
              stagger: 0.03,
              duration: 0.38,
              force3D: true,
            });
          },
        });
      });

      document.querySelectorAll<HTMLElement>(".e-reveal--word").forEach((el) => {
        const split = new SplitText(el, {
          type: "words",
          wordsClass: "word",
          aria: "none",
        });
        gsap.set(el, { opacity: 1 });
        gsap.set(split.words, { opacity: 0, y: 20 });
        ScrollTrigger.create({
          trigger: el,
          start: el.closest("footer") ? "top 95%" : "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(split.words, {
              opacity: 1,
              y: 0,
              ease: "power3.out",
              stagger: 0.05,
              duration: 0.65,
              force3D: true,
            });
          },
        });
      });

      if (!prefersReducedMotion) {
        gsap.utils.toArray<HTMLElement>(".impact-row-left").forEach((row, idx) => {
          gsap.fromTo(
            row,
            { opacity: 0, x: -34 },
            {
              opacity: 1,
              x: 0,
              duration: 0.65,
              delay: idx * 0.08,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".impact-row-right").forEach((row, idx) => {
          gsap.fromTo(
            row,
            { opacity: 0, x: 34 },
            {
              opacity: 1,
              x: 0,
              duration: 0.65,
              delay: idx * 0.08,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".impact-center-medallion").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.84 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".timeline-row").forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: row,
                start: "top 85%",
                once: true,
              },
            }
          );
        });
      }

      setTimeout(() => ScrollTrigger.refresh(), 400);
    });

    return () => {
      gsap.ticker.remove(tickLenis);
      ctx.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Animate center bottle whenever hovered/selected impact pillar changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !impactBottleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        impactBottleRef.current,
        { opacity: 0, y: 20, scale: 0.9, rotate: -7 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.55,
          ease: "back.out(1.5)",
          force3D: true,
        }
      );
    });
    return () => ctx.revert();
  }, [activeImpact]);

  return (
    <>
      <a href="#about-main" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>

      <main id="about-main">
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

        {/* SECTION 1: Hero Banner + Mission / Vision / Position */}
        <section
          aria-labelledby="about-title"
          className="relative w-full pt-[150px] md:pt-[190px] pb-[70px] lg:pb-[110px]"
        >
          <div className="w-full px-[15px] md:px-[6%] max-w-[1440px] mx-auto text-left">
            <span className="a-tag font-monday text-[28px] md:text-[34px] lg:text-[40px] leading-[0.85] inline-block mb-4 md:mb-6 text-[#024a10] e-reveal--heading">
              About us
            </span>

            <h1 id="about-title" className="mb-14 lg:mb-24">
              <span className="block font-veneer uppercase text-[56px] sm:text-[90px] md:text-[118px] lg:text-[128px] leading-[0.95] tracking-[-0.03em] text-[#024a10] e-reveal e-reveal--word">
                Crafting Trust and Quality
              </span>
              <span className="block font-veneer uppercase text-[38px] sm:text-[58px] md:text-[74px] lg:text-[92px] leading-[1.02] tracking-[-0.02em] text-[#9B5A1A] mt-1 e-reveal e-reveal--word">
                For Over Three Years
              </span>
            </h1>

            {/* Mission / Vision / Position Open Editorial Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
              {CORE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  style={{ transitionDelay: `${idx * 0.1}s` }}
                  className="e-reveal flex flex-col items-start text-left"
                >
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <HandDrawnOvalSvg />
                    <h2 className="absolute inset-0 flex items-center justify-center font-veneer uppercase text-[38px] sm:text-[44px] lg:text-[48px] leading-none tracking-[-0.01em] text-[#024a10] pt-1">
                      {pillar.title}
                    </h2>
                  </div>
                  <p className="font-outfit text-[16px] lg:text-[18px] leading-[1.55] text-[#000E47] max-w-[360px]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: Full-Width Visual Banner with Wave Overlay */}
        <section
          role="presentation"
          aria-hidden="true"
          className="relative w-full overflow-hidden my-6 lg:my-10"
        >
          <div className="relative w-full h-[300px] sm:h-[440px] lg:h-[620px] ">
            <div className="grid grid-cols-3 w-full h-full">
              <div className="relative w-full h-full  bg-[#EBFFB3]/50 overflow-hidden">
                <img
                  src={withBasePath("/images/hero-slider/mockup-lime.png")}
                  alt="Liyas Natural Ginger"
                  className="h-full w-full object-cover object-center pointer-events-none select-none"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="relative w-full h-full flex   bg-[#F2C44D]/25 ">
                <img
                  src={withBasePath("/images/hero-slider/ginger-mockup.png")}
                  alt="Liyas Natural Lime"
                  className="h-full w-full object-cover object-center pointer-events-none select-none "
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="relative w-full h-full flex items-center justify-center bg-[#C8FF3B]/30 overflow-hidden">
                <img
                  src={withBasePath("/images/hero-slider/mockup-mint-lime.png")}
                  alt="Liyas MintLime"
                  className="h-full w-full object-cover object-center pointer-events-none select-none drop-shadow-[0_18px_24px_rgba(0,14,71,0.18)]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="absolute inset-0  pointer-events-none z-[1]" />
            {/* <img
              src="/images/about/wave.png"
              alt=""
              className="absolute bottom-0 left-0 w-full h-auto  object-cover pointer-events-none select-none z-[2]"
              loading="lazy"
            /> */}
          </div>
        </section>

        {/* SECTION 3: Regional Impact and Vision (Wave Section — Editorial Split + Animated Center Medallion) */}
        <section
          aria-labelledby="impact-title"
          className="relative bg-[#024A10] text-[#E9E7DC] pt-[90px] pb-[110px] lg:pt-[140px] lg:pb-[160px] mt-[90px] lg:mt-[20px]"
        >
          <ProductsTopWaveSvg />

          <div className="w-full px-[15px] md:px-[6%] max-w-[1440px] mx-auto relative z-[2] text-left">
            <span className="a-tag font-monday text-[26px] md:text-[34px] lg:text-[40px] leading-[0.85] inline-block mb-3 text-[#C8FF3B] e-reveal--heading">
              Who we are
            </span>
            <h2
              id="impact-title"
              className="font-veneer text-[52px] sm:text-[82px] md:text-[106px] lg:text-[128px] leading-[1.04] tracking-[-0.03em] text-[#E9E7DC] mb-14 lg:mb-20 e-reveal e-reveal--word"
            >
              Our Regional Impact and Vision
            </h2>

            {/* 3-Column Open Editorial Split: Left 3 Pillars | Center Animated Bottle Medallion | Right 3 Pillars */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
              {/* LEFT 3 EDITORIAL PILLARS */}
              <div className="lg:col-span-4 order-2 lg:order-1 divide-y divide-[#C8FF3B]/20">
                {IMPACT_TOP.map((item, idx) => {
                  const isActive = activeImpact === idx;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onMouseEnter={() => setActiveImpact(idx)}
                      onFocus={() => setActiveImpact(idx)}
                      onClick={() => setActiveImpact(idx)}
                      className="impact-row-left group relative w-full text-left py-6 lg:py-7 bg-transparent border-x-0 border-t-0 cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-baseline gap-4 mb-2">
                        <span
                          className={`font-veneer text-[30px] lg:text-[36px] leading-none transition-colors duration-300 ${
                            isActive
                              ? "text-[#C8FF3B]"
                              : "text-[#C8FF3B]/45 group-hover:text-[#C8FF3B]"
                          }`}
                        >
                          {item.badge}
                        </span>
                        <h3
                          className={`font-veneer uppercase text-[34px] lg:text-[44px] leading-[1.02] transition-all duration-300 ${
                            isActive
                              ? "text-[#C8FF3B] translate-x-2"
                              : "text-[#E9E7DC] group-hover:text-[#C8FF3B] group-hover:translate-x-2"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p
                        className={`font-outfit text-[15.5px] lg:text-[17px] leading-[1.55] pl-10 lg:pl-12 transition-colors duration-300 ${
                          isActive ? "text-[#E9E7DC]" : "text-[#E9E7DC]/70 group-hover:text-[#E9E7DC]/95"
                        }`}
                      >
                        {item.description}
                      </p>
                      {/* Animated Lime Accent Underline */}
                      <span
                        aria-hidden="true"
                        className={`block h-[2px] bg-[#C8FF3B] mt-5 origin-left transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* CENTER ANIMATED BOTANICAL RING + FLOATING BOTTLE MEDALLION */}
              <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center justify-center py-4 lg:py-0">
                <div className="impact-center-medallion relative w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] lg:w-[370px] lg:h-[370px] flex items-center justify-center">
                  {/* Slowly Rotating Outer Dashed Orbit Ring */}
                  <svg
                    viewBox="0 0 380 380"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full animate-[spin_38s_linear_infinite] pointer-events-none"
                  >
                    <circle
                      cx="190"
                      cy="190"
                      r="182"
                      stroke="#C8FF3B"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                      strokeDasharray="10 10"
                    />
                    <circle cx="190" cy="8" r="5" fill="#C8FF3B" />
                    <circle cx="190" cy="372" r="4" fill="#EBFFB3" />
                  </svg>

                  {/* Counter-Rotating Inner Ring */}
                  <svg
                    viewBox="0 0 380 380"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-[22px] w-[calc(100%-44px)] h-[calc(100%-44px)] animate-[spin_26s_linear_infinite_reverse] pointer-events-none"
                  >
                    <circle
                      cx="190"
                      cy="190"
                      r="182"
                      stroke="#EBFFB3"
                      strokeOpacity="0.28"
                      strokeWidth="1.5"
                      strokeDasharray="4 14"
                    />
                  </svg>

                  {/* Soft Lime Cream Inner Disc */}
                  <div
                    aria-hidden="true"
                    className="w-[215px] h-[215px] sm:w-[250px] sm:h-[250px] lg:w-[270px] lg:h-[270px] rounded-full bg-[#EBFFB3] shadow-[0_0_70px_rgba(200,255,59,0.22)]"
                  />

                  {/* Animated Floating Liyas Bottle */}
                  <div
                    ref={impactBottleRef}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-[3]"
                  >
                    <img
                      src={IMPACT_BOTTLES[activeImpact]}
                      alt={IMPACT_ALL[activeImpact].title}
                      className="h-[270px] sm:h-[325px] lg:h-[360px] w-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.35)]"
                      style={{ animation: "bottleHover 4.2s ease-in-out infinite" }}
                    />
                  </div>
                </div>

                {/* Active Pillar Indicator Pill */}
                <div className="mt-5 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C8FF3B]/35 bg-[#C8FF3B]/10">
                  <span className="w-2 h-2 rounded-full bg-[#C8FF3B] animate-pulse" />
                  <span className="font-gellix text-[13px] uppercase tracking-wider text-[#EBFFB3]">
                    {IMPACT_ALL[activeImpact].badge} — {IMPACT_ALL[activeImpact].title}
                  </span>
                </div>
              </div>

              {/* RIGHT 3 EDITORIAL PILLARS */}
              <div className="lg:col-span-4 order-3 divide-y divide-[#C8FF3B]/20">
                {IMPACT_BOTTOM.map((item, idx) => {
                  const globalIdx = idx + 3;
                  const isActive = activeImpact === globalIdx;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onMouseEnter={() => setActiveImpact(globalIdx)}
                      onFocus={() => setActiveImpact(globalIdx)}
                      onClick={() => setActiveImpact(globalIdx)}
                      className="impact-row-right group relative w-full text-left py-6 lg:py-7 bg-transparent border-x-0 border-t-0 cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-baseline gap-4 mb-2">
                        <span
                          className={`font-veneer text-[30px] lg:text-[36px] leading-none transition-colors duration-300 ${
                            isActive
                              ? "text-[#C8FF3B]"
                              : "text-[#C8FF3B]/45 group-hover:text-[#C8FF3B]"
                          }`}
                        >
                          {item.badge}
                        </span>
                        <h3
                          className={`font-veneer uppercase text-[34px] lg:text-[44px] leading-[1.02] transition-all duration-300 ${
                            isActive
                              ? "text-[#C8FF3B] translate-x-2"
                              : "text-[#E9E7DC] group-hover:text-[#C8FF3B] group-hover:translate-x-2"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p
                        className={`font-outfit text-[15.5px] lg:text-[17px] leading-[1.55] pl-10 lg:pl-12 transition-colors duration-300 ${
                          isActive ? "text-[#E9E7DC]" : "text-[#E9E7DC]/70 group-hover:text-[#E9E7DC]/95"
                        }`}
                      >
                        {item.description}
                      </p>
                      {/* Animated Lime Accent Underline */}
                      <span
                        aria-hidden="true"
                        className={`block h-[2px] bg-[#C8FF3B] mt-5 origin-left transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <ProductsBottomWaveSvg />
        </section>

        {/* SECTION 4: Quality, Innovation & Sustainability + Journey Timeline */}
        <section className="relative w-full pt-[110px] pb-[70px] lg:pt-[170px] lg:pb-[110px]">
          <div className="w-full px-[15px] md:px-[6%] max-w-[1440px] mx-auto text-left">
            {/* Quality & Sustainability Header */}
            {/* <div className="mb-16 lg:mb-24">
              <span className="a-tag font-monday text-[26px] md:text-[34px] lg:text-[40px] leading-[0.85] inline-block mb-3 text-[#024A10] e-reveal--heading">
                Excellence in Every Sip
              </span>
              <h2 className="font-veneer text-[48px] sm:text-[78px] md:text-[102px] lg:text-[124px] leading-[1.04] tracking-[-0.03em] text-[#000E47] max-w-[1100px] mb-8 lg:mb-12 e-reveal e-reveal--word">
                Dedicated to Quality, Innovation, and Sustainability
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 font-outfit text-[17px] lg:text-[19px] leading-[1.6] text-[#000E47]/85">
                <p>
                  Sustainability and product safety are core to everything we do.
                  Certified under <strong>ISO 22000:2018</strong>, we adhere to the
                  highest international standards in production—delivering
                  performance, purity, and integrity in every bottle.
                </p>
                <p>
                  From pure mineral water to zesty Natural Lime, energizing
                  Ginger, and cooling MintLime, our portfolio reflects diversity
                  and craftsmanship. We continuously expand our lineup to
                  introduce fresh natural flavors that meet the evolving tastes
                  of our consumers.
                </p>
              </div>
            </div> */}

            {/* Historical Journey Timeline */}
          
          </div>
        </section>
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
