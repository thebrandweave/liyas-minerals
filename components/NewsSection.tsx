"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { withBasePath } from "@/lib/basePath";

interface FlavourCard {
  id: "ginger" | "lime" | "mintlime";
  titleTop?: string;
  titleTopColor?: string;
  titleMain: string;
  titleMainColor: string;
  accentColor: string;
  bottle: string;
  bottleAlt: string;
  flavour: string;
  ingredients: string;
  icons: Array<{
    type: "image" | "vitaminC" | "waterDrop";
    src?: string;
    alt: string;
  }>;
}

const FLAVOUR_CARDS: FlavourCard[] = [
  {
    id: "ginger",
    titleTop: "NATURAL",
    titleTopColor: "#B07D3A",
    titleMain: "GINGER",
    titleMainColor: "#9B5A1A",
    accentColor: "#B07D3A",
    bottle: withBasePath("/images/hero-slider/ginger-mockup.png"),
    bottleAlt: "Liyas Natural Ginger bottle",
    flavour: "Zesty & Energizing Ginger",
    ingredients:
      "Fresh Ginger Root Extract, Pure Water, Natural Lemon Juice, Vitamin C, Organic Cane Sugar, Natural Spices.",
    icons: [
      { type: "image", src: withBasePath("/images/hero-slider/ginger1.png"), alt: "Fresh ginger root" },
      { type: "image", src: withBasePath("/images/hero-slider/lemon3.png"), alt: "Natural lemon" },
      { type: "vitaminC", alt: "Vitamin C" },
    ],
  },
  {
    id: "lime",
    titleTop: "NATURAL",
    titleTopColor: "#2C7A26",
    titleMain: "LIME",
    titleMainColor: "#C8DB26",
    accentColor: "#2C7A26",
    bottle: withBasePath("/images/hero-slider/mockup-lime.png"),
    bottleAlt: "Liyas Natural Lime bottle",
    flavour: "Crisp & Tangy Lime",
    ingredients:
      "Fresh Lime Juice, Pure Spring Water, Natural Citrus Extract, Vitamin C, Light Cane Sugar, Natural Lime Oils.",
    icons: [
      { type: "image", src: withBasePath("/images/hero-slider/lime.png"), alt: "Fresh lime" },
      { type: "vitaminC", alt: "Vitamin C" },
      { type: "waterDrop", alt: "Pure spring water" },
    ],
  },
  {
    id: "mintlime",
    titleMain: "MINTLIME",
    titleMainColor: "#175923",
    accentColor: "#175923",
    bottle: withBasePath("/images/hero-slider/mockup-mint-lime.png"),
    bottleAlt: "Liyas MintLime bottle",
    flavour: "Refreshing Mint & Zesty Lime Blend",
    ingredients:
      "Natural Lime Juice, Fresh Mint Leaves Extract, Pure Spring Water, Vitamin C, Organic Sugar, Natural Herbal Blend.",
    icons: [
      { type: "image", src: withBasePath("/images/hero-slider/mintlime2.png"), alt: "Fresh mint and lime" },
      { type: "vitaminC", alt: "Vitamin C" },
    ],
  },
];

function VitaminCBadge() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] shrink-0 drop-shadow-[0_4px_10px_rgba(245,158,11,0.3)]"
      role="img"
      aria-label="Vitamin C"
    >
      <defs>
        <radialGradient id="vitc_grad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFE169" />
          <stop offset="55%" stopColor="#FFA726" />
          <stop offset="100%" stopColor="#EF6C00" />
        </radialGradient>
      </defs>
      <circle cx="10" cy="14" r="3.5" fill="#FFB74D" />
      <circle cx="53" cy="12" r="3" fill="#FFCC80" />
      <circle cx="56" cy="48" r="3.5" fill="#FFA726" />
      <circle cx="12" cy="52" r="2.8" fill="#FFB74D" />
      <circle cx="32" cy="5" r="2.2" fill="#FFD54F" />
      <circle cx="32" cy="32" r="22" fill="url(#vitc_grad)" />
      <circle
        cx="32"
        cy="32"
        r="19.5"
        fill="none"
        stroke="#FFF3E0"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <text
        x="32"
        y="25"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.2"
        fontWeight="700"
        fontFamily="Outfit, sans-serif"
        letterSpacing="0.5"
      >
        VITAMIN
      </text>
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="20"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        C
      </text>
    </svg>
  );
}

function WaterDropBadge() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] shrink-0 drop-shadow-[0_4px_10px_rgba(56,189,248,0.28)]"
      role="img"
      aria-label="Pure Spring Water"
    >
      <defs>
        <linearGradient id="drop_grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F7FA" />
          <stop offset="45%" stopColor="#64B5F6" />
          <stop offset="100%" stopColor="#1976D2" />
        </linearGradient>
      </defs>
      <path
        d="M12 45 C16 53, 48 53, 52 45 C47 48, 43 43, 40 46 C36 49, 28 49, 24 46 C21 43, 17 48, 12 45 Z"
        fill="#90CAF9"
        opacity="0.85"
      />
      <ellipse
        cx="32"
        cy="51"
        rx="20"
        ry="5"
        fill="none"
        stroke="#64B5F6"
        strokeWidth="2"
        opacity="0.65"
      />
      <path
        d="M32 9 C32 9 19 25 19 35 C19 42.2 24.8 48 32 48 C39.2 48 45 42.2 45 35 C45 25 32 9 32 9 Z"
        fill="url(#drop_grad)"
      />
      <path
        d="M26.5 29 C24.8 33 25 38 27.5 41"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export default function NewsSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Start with Lime centered
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const titleRef = useRef<HTMLDivElement | null>(null);
  const ingredientsRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const slideDirRef = useRef<1 | -1>(1);

  const activeCard = FLAVOUR_CARDS[activeIndex];

  const goNext = useCallback(() => {
    slideDirRef.current = 1;
    setActiveIndex((prev) => (prev + 1) % FLAVOUR_CARDS.length);
  }, []);

  const goPrev = useCallback(() => {
    slideDirRef.current = -1;
    setActiveIndex(
      (prev) => (prev - 1 + FLAVOUR_CARDS.length) % FLAVOUR_CARDS.length
    );
  }, []);

  const goToSlide = useCallback((idx: number) => {
    setActiveIndex((prev) => {
      if (idx === prev) return prev;
      const diff = (idx - prev + FLAVOUR_CARDS.length) % FLAVOUR_CARDS.length;
      slideDirRef.current = diff === 1 ? 1 : -1;
      return idx;
    });
  }, []);

  // Pointer drag / touch swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragStartXRef.current = e.clientX;
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffsetX(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 8) {
      didDragRef.current = true;
    }
    setDragOffsetX(Math.max(-140, Math.min(140, deltaX)));
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (deltaX <= -45) {
      goNext();
    } else if (deltaX >= 45) {
      goPrev();
    }
  };

  // Auto-slide every 4s (pauses while hovering or dragging)
  useEffect(() => {
    if (isPaused || isDragging) return;
    const timer = window.setInterval(goNext, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused, isDragging, goNext]);

  // Smooth directional GSAP entrance for Left Title + Right Ingredients
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const dir = slideDirRef.current;
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, x: dir * -36, y: 10 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            force3D: true,
          }
        );
      }

      if (ingredientsRef.current) {
        gsap.fromTo(
          ingredientsRef.current,
          { opacity: 0, x: dir * 36, y: 10 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            force3D: true,
          }
        );

        const icons = ingredientsRef.current.querySelectorAll(".flavour-icon-item");
        if (icons.length) {
          gsap.fromTo(
            icons,
            { opacity: 0, scale: 0.8, y: 10 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.48,
              stagger: 0.07,
              delay: 0.08,
              ease: "back.out(1.7)",
              force3D: true,
            }
          );
        }
      }
    });

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <section
      id="news"
      className="o-news-slider w-full pt-[60px] pb-[60px] lg:pt-[110px] lg:pb-[90px] overflow-x-clip "
    >
      {/* Heading */}
      {/* <div className="w-full px-[15px] md:px-[6%] flex flex-col items-center lg:items-start mb-8 lg:mb-0">
        <div className="m-content text-center lg:text-left">
          <h2 className="font-veneer text-[57.6px] sm:text-[96px] md:text-[120px] lg:text-[150px] leading-[1.08] tracking-[-0.04em] text-[#000E47] e-reveal e-reveal--word">
            Natural Ingredients
          </h2>
        </div>
      </div> */}

      {/* Main Draggable & Auto-Sliding Stage */}
      <div
        className="relative w-full max-w-[1440px] mx-auto px-[15px] md:px-[4%]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 select-none touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* LEFT: Bigger Active Product Title */}
          <div className="lg:col-span-3 xl:col-span-3 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left z-[12]">
            <div
              style={{
                transform: `translate3d(${dragOffsetX * 0.25}px, 0, 0)`,
                transition: isDragging
                  ? "none"
                  : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <div ref={titleRef}>
                {activeCard.titleTop && (
                  <span
                    className="font-ortland uppercase text-[46px] sm:text-[58px] lg:text-[56px] leading-[0.92] tracking-[0.01em] block"
                    style={{ color: activeCard.titleTopColor }}
                  >
                    {activeCard.titleTop}
                  </span>
                )}
                <span
                  className={`font-ortland uppercase leading-[0.88] tracking-[0.01em] block ${
                    activeCard.titleTop
                      ? "text-[60px] sm:text-[76px] lg:text-[72px] xl:text-[92px]"
                      : "text-[54px] sm:text-[68px] lg:text-[64px] xl:text-[80px]"
                  }`}
                  style={{ color: activeCard.titleMainColor }}
                >
                  {activeCard.titleMain}
                </span>
              </div>
            </div>
          </div>

          {/* MIDDLE: Larger 3-Bottle Carousel (active bottle translates-X to center & zooms) */}
          <div className="lg:col-span-5 xl:col-span-5 order-1 lg:order-2 flex items-center justify-center relative">
            <div className="relative w-full h-[350px] sm:h-[430px] lg:h-[490px] xl:h-[540px] flex items-center justify-center">
              {/* Soft ambient glow behind active center bottle */}
              <div
                aria-hidden="true"
                className="absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] lg:w-[340px] lg:h-[340px] rounded-full blur-3xl opacity-20 transition-colors duration-700 pointer-events-none"
                style={{ backgroundColor: activeCard.accentColor }}
              />

              {FLAVOUR_CARDS.map((item, idx) => {
                // Cyclic slot: 0 = center (active), 1 = right, 2 = left
                const rel =
                  (idx - activeIndex + FLAVOUR_CARDS.length) %
                  FLAVOUR_CARDS.length;
                const isCenter = rel === 0;
                const slotPercentX = rel === 0 ? 0 : rel === 1 ? 52 : -52;
                const dragPx = dragOffsetX * (isCenter ? 0.55 : 0.32);
                const scaleVal = isCenter ? 1.12 : 0.76;
                const yVal = isCenter ? -6 : 20;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (didDragRef.current) return;
                      goToSlide(idx);
                    }}
                    aria-pressed={isCenter}
                    aria-label={`Select ${item.titleTop ? `${item.titleTop} ` : ""}${item.titleMain}`}
                    className="absolute top-1/2 left-1/2 w-max bg-transparent border-none p-0 cursor-pointer focus:outline-none will-change-transform"
                    style={{
                      zIndex: isCenter ? 10 : 2,
                      opacity: isCenter ? 1 : 0.75,
                      transform: `translate3d(calc(-50% + ${slotPercentX}% + ${dragPx}px), calc(-50% + ${yVal}px), 0) scale(${scaleVal})`,
                      transition: isDragging
                        ? "opacity 0.25s ease"
                        : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease",
                    }}
                  >
                    <img
                      src={item.bottle}
                      alt={item.bottleAlt}
                      draggable={false}
                      className={`h-[320px] sm:h-[400px] lg:h-[500px] xl:h-[550px] w-auto max-w-none object-contain transition-[filter] duration-500 ${
                        isCenter
                          ? "drop-shadow-[0_28px_36px_rgba(0,14,71,0.3)]"
                          : "drop-shadow-[0_12px_18px_rgba(0,14,71,0.14)]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Active Bottle Ingredients & Icons */}
          <div className="lg:col-span-4 xl:col-span-4 order-3 z-[12]">
            <div
              style={{
                transform: `translate3d(${dragOffsetX * 0.28}px, 0, 0)`,
                transition: isDragging
                  ? "none"
                  : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <div
                ref={ingredientsRef}
                className="relative overflow-hidden w-full text-center lg:text-left rounded-[24px] px-6 py-7 sm:px-8 sm:py-8 "
              >
                {/* Ingredient Visual Icons */}
                <div className="flex items-center justify-center lg:justify-start gap-3 mb-5">
                  {activeCard.icons.map((icon, iIdx) => (
                    <div
                      key={`${activeCard.id}-icon-${iIdx}`}
                      className="flavour-icon-item flex items-center justify-center"
                    >
                      {icon.type === "image" && icon.src && (
                        <img
                          src={icon.src}
                          alt={icon.alt}
                          draggable={false}
                          className="w-[56px] h-[56px] sm:w-[98px] sm:h-[88px] object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.14)]"
                        />
                      )}
                      {icon.type === "vitaminC" && <VitaminCBadge />}
                      {icon.type === "waterDrop" && <WaterDropBadge />}
                    </div>
                  ))}
                </div>

                {/* Flavour & Full Ingredients Copy */}
                <p
                  className="font-ortland font-medium text-[18px] md:text-[41px] tracking-[0.01em] mb-3 transition-colors duration-300"
                  style={{ color: activeCard.accentColor }}
                >
                  Flavour: {activeCard.flavour}
                </p>
                <p
                  className="font-outfit text-[15px] md:text-[17px] leading-[1.55] opacity-90 transition-colors duration-300"
                  style={{ color: activeCard.accentColor }}
                >
                  <span className="font-semibold">Ingredients:</span>{" "}
                  {activeCard.ingredients}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
