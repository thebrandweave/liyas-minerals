"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";

import { getProductBySlug, PRODUCT_DETAILS } from "@/data/siteData";
import { withBasePath } from "@/lib/basePath";
import Header from "./Header";
import Footer from "./Footer";
import ContactDrawer from "./ContactDrawer";

const GALLERY_IMAGES = [
  withBasePath("/images/hero-slider/ginger-mockup.png"),
  withBasePath("/products-page/images/rc-cola-gallery-2-1.jpg"),
  withBasePath("/products-page/images/rc-cola-gallery-3-1.jpg"),
  withBasePath("/products-page/images/rc-cola-gallery-4-1.jpg"),
  withBasePath("/products-page/images/rc-cola-gallery-5-1.jpg"),
  withBasePath("/products-page/images/rc-cola-gallery-6-1.jpg"),
  withBasePath("/products-page/images/rc-cola-gallery-7-1.jpg"),
  withBasePath("/products-page/images/rc-cola-gallery-8.jpg"),
];

function ProductTopWaveSvg({ fill }: { fill: string }) {
  return (
    <svg
      width="1920"
      height="297"
      className="absolute top-[1px] left-0 w-full max-w-full h-auto -translate-y-[99%] z-[1] pointer-events-none"
      viewBox="0 0 1920 297"
      fill="none"
      aria-hidden="true"
    >
      <g clipPath="url(#products_single_top_wave)">
        <path
          d="M1920.25 0.980011V1601.65C1918.24 1601.65 1916.24 1601.65 1914.23 1601.65C1886.84 1600.87 1859.44 1599.92 1832.05 1599.33C1790.39 1598.43 1748.74 1599.06 1707.1 1601.22C1682.63 1602.5 1658.12 1603.49 1633.76 1605.9C1602.1 1609.03 1570.56 1613.07 1538.99 1617.4C1496.22 1623.23 1453.89 1631.95 1412.31 1643.49C1382.09 1652.04 1351 1657.14 1319.63 1658.7C1281.51 1660.44 1244.14 1655.16 1207.27 1645.95C1185.06 1640.4 1162.94 1634.37 1140.55 1629.66C1088.5 1618.67 1035.8 1610.99 982.777 1606.66C951.678 1604.16 920.578 1601.81 889.479 1600.48C835.808 1598.19 782.136 1598.59 728.415 1600.4C707.267 1601.12 686.11 1601.95 664.993 1603.31C638.107 1605.03 611.241 1607.08 584.395 1609.45C561.111 1611.45 537.837 1613.73 514.643 1616.6C487.045 1620.01 459.467 1623.75 432.009 1628.16C400.177 1633.28 368.466 1639.16 336.705 1644.9C311.093 1649.5 285.592 1654.74 259.91 1658.9C241.04 1661.9 221.979 1664.02 202.938 1665.9C184.108 1667.75 165.207 1669.9 146.317 1669.98C97.7823 1670.21 49.1571 1671.98 0.742569 1666.71C-6.66106 1665.89 -14.3054 1666.28 -22 1663.23V1653.23C-21.7258 1476.45 -21.465 1299.66 -21.2175 1122.87C-21.0838 833.89 -21.0838 544.91 -21.2175 255.93C-21.2175 247.26 -20.9166 246.65 -13.5631 244.27C19.2863 233.749 53.0978 226.487 87.3791 222.59C107.443 220.23 127.698 218.66 147.872 216.88C179.423 214.11 211.074 213.95 242.705 214.04C264.775 214.1 286.846 215.04 308.846 215.9C326.904 216.62 344.891 217.59 362.878 218.96C385.959 220.72 409.032 222.77 432.099 225.11C457.34 227.66 482.55 230.6 507.751 233.51C537.586 236.96 567.351 241.22 597.256 243.91C625.627 246.46 654.128 248.2 682.609 248.91C709.755 249.57 736.952 248.68 764.119 248C793.509 247.207 822.788 244.051 851.668 238.56C888.275 231.67 923.076 219.95 954.928 200.31C972.915 189.22 990.983 178.24 1008.91 167.05C1039.29 148.05 1069.41 128.71 1101.64 112.84C1153.92 86.97 1209.1 73.01 1267.42 71.82C1285.64 71.45 1303.94 72.22 1322.16 73.24C1338.37 74.14 1354.56 75.78 1370.7 77.67C1393.02 80.28 1415.24 83.78 1437.57 86.26C1462.56 89.04 1487.61 91.26 1512.67 93.45C1546.36 96.32 1579.88 94.37 1613.17 88.78C1655.41 81.8391 1696.14 67.6848 1733.55 46.94C1755.71 34.64 1778.27 23.01 1802.01 13.94C1819.53 7.23 1837.29 1.37001 1856.18 0.820007C1875.78 0.250007 1895.38 0.19 1914.97 0C1916.76 0.14952 1918.53 0.477849 1920.25 0.980011Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="products_single_top_wave">
          <rect width="1920" height="297" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function ProductBottomWaveSvg({ fill }: { fill: string }) {
  return (
    <svg
      width="1920"
      height="87"
      className="absolute bottom-[15px] left-0 w-full max-w-full h-auto translate-y-[99%] z-[2] pointer-events-none"
      viewBox="0 0 1920 87"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1942.25 -1590.02V10.65C1940.24 10.65 1938.24 10.65 1936.23 10.65C1908.84 9.87002 1881.44 8.92008 1854.05 8.33008C1812.39 7.43008 1770.74 8.06009 1729.1 10.2201C1704.63 11.5001 1680.12 12.49 1655.76 14.9C1624.1 18.03 1592.56 22.07 1560.99 26.4C1518.22 32.2288 1475.89 40.9455 1434.31 52.49C1404.09 61.0368 1373 66.1395 1341.63 67.7001C1303.51 69.4401 1266.14 64.1601 1229.27 54.9501C1207.06 49.4001 1184.94 43.37 1162.55 38.66C1110.5 27.6708 1057.8 19.9886 1004.78 15.66C973.678 13.16 942.578 10.81 911.479 9.47998C857.808 7.18998 804.136 7.59002 750.415 9.40002C729.268 10.12 708.11 10.9501 686.993 12.3101C660.107 14.0301 633.241 16.0767 606.395 18.4501C583.111 20.4501 559.837 22.7301 536.643 25.6001C509.045 29.0101 481.467 32.75 454.009 37.16C422.177 42.28 390.466 48.16 358.705 53.9C333.093 58.5 307.592 63.74 281.91 67.9C263.04 70.9 243.979 73.02 224.938 74.9C206.108 76.75 187.207 78.9 168.317 78.98C119.782 79.21 71.1571 80.9801 22.7426 75.7101C15.3389 74.8901 7.69456 75.28 0 72.23V62.23C0.274209 -114.55 0.535009 -291.337 0.782466 -468.13C0.916226 -757.11 0.916226 -1046.09 0.782466 -1335.07C0.782466 -1343.74 1.08343 -1344.35 8.4369 -1346.73C41.2863 -1357.25 75.0978 -1364.51 109.379 -1368.41C129.443 -1370.77 149.698 -1372.34 169.872 -1374.12C201.423 -1376.89 233.074 -1377.05 264.705 -1376.96C286.775 -1376.9 308.846 -1375.96 330.846 -1375.1C348.904 -1374.38 366.891 -1373.41 384.878 -1372.04C407.959 -1370.28 431.032 -1368.23 454.099 -1365.89C479.34 -1363.34 504.55 -1360.4 529.751 -1357.49C559.586 -1354.04 589.351 -1349.78 619.256 -1347.09C647.627 -1344.54 676.128 -1342.8 704.609 -1342.09C731.755 -1341.43 758.952 -1342.32 786.119 -1343C815.509 -1343.79 844.788 -1346.95 873.668 -1352.44C910.275 -1359.33 945.076 -1371.05 976.928 -1390.69C994.915 -1401.78 1012.98 -1412.76 1030.91 -1423.95C1061.29 -1442.95 1091.41 -1462.29 1123.64 -1478.16C1175.92 -1504.03 1231.1 -1517.99 1289.42 -1519.18C1307.64 -1519.55 1325.94 -1518.78 1344.16 -1517.76C1360.37 -1516.86 1376.56 -1515.22 1392.7 -1513.33C1415.02 -1510.72 1437.24 -1507.22 1459.57 -1504.74C1484.56 -1501.96 1509.61 -1499.74 1534.67 -1497.55C1568.36 -1494.68 1601.88 -1496.63 1635.17 -1502.22C1677.41 -1509.16 1718.14 -1523.32 1755.55 -1544.06C1777.71 -1556.36 1800.27 -1567.99 1824.01 -1577.06C1841.53 -1583.77 1859.29 -1589.63 1878.18 -1590.18C1897.78 -1590.75 1917.38 -1590.81 1936.97 -1591C1938.76 -1590.85 1940.53 -1590.52 1942.25 -1590.02Z"
        fill={fill}
      />
    </svg>
  );
}

interface ProductsPageClientProps {
  slug?: string;
}

export default function ProductsPageClient({ slug }: ProductsPageClientProps) {
  const product = getProductBySlug(slug);
  const hasMultipleSizes = product.sizes.length > 1;
  const loopedSizes = hasMultipleSizes ? [...product.sizes, ...product.sizes] : product.sizes;
  const otherProducts = PRODUCT_DETAILS.filter((p) => p.slug !== product.slug);

  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bottleDocked, setBottleDocked] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Refs for scroll-scrubbed bottle glide from Hero -> Bottle Sizes Carousel
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBottleWrapRef = useRef<HTMLDivElement | null>(null);
  const heroBottleElRef = useRef<HTMLDivElement | null>(null);
  const sizesSectionRef = useRef<HTMLElement | null>(null);
  const sizesTargetSlotRef = useRef<HTMLDivElement | null>(null);

  const sizesSwiperRef = useRef<HTMLDivElement | null>(null);
  const sizesPrevRef = useRef<HTMLButtonElement | null>(null);
  const sizesNextRef = useRef<HTMLButtonElement | null>(null);

  const otherSwiperRef = useRef<HTMLDivElement | null>(null);
  const otherPaginationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (contactOpen || menuOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [contactOpen, menuOpen]);

  // Swipers (Bottle Sizes + Explore More)
  useEffect(() => {
    let sizesSwiper: Swiper | null = null;
    let otherSwiper: Swiper | null = null;

    if (hasMultipleSizes && sizesSwiperRef.current) {
      sizesSwiper = new Swiper(sizesSwiperRef.current, {
        modules: [Navigation],
        loop: true,
        centeredSlides: true,
        grabCursor: true,
        speed: 650,
        slidesPerView: 1.4,
        spaceBetween: 24,
        navigation: {
          prevEl: sizesPrevRef.current,
          nextEl: sizesNextRef.current,
        },
        breakpoints: {
          640: { slidesPerView: 2.2, spaceBetween: 32 },
          1024: { slidesPerView: 3, spaceBetween: 44 },
          1280: { slidesPerView: 3, spaceBetween: 64 },
        },
      });
    }

    if (otherSwiperRef.current) {
      otherSwiper = new Swiper(otherSwiperRef.current, {
        modules: [Pagination],
        grabCursor: true,
        speed: 650,
        slidesPerView: 1.2,
        spaceBetween: 20,
        pagination: {
          el: otherPaginationRef.current,
          type: "progressbar",
        },
        breakpoints: {
          640: { slidesPerView: 2.2, spaceBetween: 24 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
        },
      });
    }

    return () => {
      sizesSwiper?.destroy(true, true);
      otherSwiper?.destroy(true, true);
    };
  }, [product.slug, hasMultipleSizes]);

  // Lenis + GSAP ScrollTrigger (including hero bottle scroll-glide & docking!)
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
      // 1. Scroll-scrubbed bottle glide: Hero (tilted -18deg) -> stops cleanly in Bottle Sizes center circle (0deg)
      const heroWrap = heroBottleWrapRef.current;
      const bottleEl = heroBottleElRef.current;
      const targetSlot = sizesTargetSlotRef.current;

      if (heroWrap && bottleEl && targetSlot && !prefersReducedMotion) {
        const computeTravel = () => {
          const startRect = heroWrap.getBoundingClientRect();
          const endRect = targetSlot.getBoundingClientRect();
          const startCenterY = startRect.top + window.scrollY + startRect.height / 2;
          const endCenterY = endRect.top + window.scrollY + endRect.height / 2;
          return endCenterY - startCenterY;
        };

        const computeEndScale = () => {
          const startH = heroWrap.offsetHeight || 560;
          const endH = targetSlot.offsetHeight || 390;
          return Math.min(1, Math.max(0.55, (endH * 0.96) / startH));
        };

        gsap.set(bottleEl, { y: 0, rotate: -18, scale: 1.05, force3D: true });

        gsap.to(bottleEl, {
          y: () => computeTravel(),
          rotate: 0,
          scale: () => computeEndScale(),
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            endTrigger: sizesTargetSlotRef.current,
            end: "center 58%",
            scrub: 0.45,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setBottleDocked(self.progress >= 0.985);
            },
          },
        });
      } else {
        setBottleDocked(true);
      }

      // 2. Standard reveal triggers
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

      setTimeout(() => ScrollTrigger.refresh(), 450);
    });

    return () => {
      gsap.ticker.remove(tickLenis);
      ctx.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [product.slug]);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <a href="#product-main" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>

      <main id="product-main" className="overflow-x-clip">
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

        {/* SECTION 1: o-hero o-hero--single */}
        <section
          ref={heroSectionRef}
          className="o-hero o-hero--single relative w-full min-h-[82vh] lg:min-h-[92vh] flex flex-col items-center justify-center pt-[130px] pb-[40px] lg:pt-[150px] lg:pb-[60px]"
        >
          <h1
            className="font-veneer uppercase text-center text-[74px] sm:text-[128px] md:text-[170px] lg:text-[285px]  leading-[0.88] tracking-[-0.03em] select-none pointer-events-none z-[1]"
            style={{ color: product.themeColor }}
          >
            {product.titleLines[0]}
            <br />
            {product.titleLines[1]}
          </h1>

          {/* Hero Bottle Anchor + Gliding Bottle Element */}
          <div
            ref={heroBottleWrapRef}
            className="relative z-[8] -mt-[150px] sm:-mt-[230px] md:-mt-[295px] lg:-mt-[500px] h-[360px] sm:h-[460px] md:h-[520px] lg:h-[600px] flex items-center justify-center pointer-events-none"
          >
            <div
              ref={heroBottleElRef}
              className="h-full flex items-center justify-center will-change-transform transition-opacity duration-150"
              style={{ opacity: bottleDocked ? 0 : 1 }}
            >
              <img
                src={product.bottleImage}
                alt={`${product.name} bottle`}
                className="h-full w-auto object-contain drop-shadow-[0_28px_36px_rgba(0,14,71,0.28)]"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: o-about-single (Product Info + Center Glide Corridor + Nutritional Values) */}
        <section className="o-about-single relative w-full pb-[140px] lg:pb-[240px]">
          <div className="w-full px-[15px] md:px-[6%] max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-8">
            {/* Left Content */}
            <div className="lg:col-span-4 text-left">
              <span
                className="a-tag font-monday text-[26px] md:text-[34px] lg:text-[40px] leading-[0.85] inline-block mb-3 md:mb-5 e-reveal--heading"
                style={{ color: product.themeColor }}
              >
                Product
              </span>
              <h2
                className="font-veneer uppercase text-[56px] sm:text-[78px] md:text-[96px] lg:text-[112px] leading-[1.02] tracking-[-0.03em] mb-6 e-reveal e-reveal--word"
                style={{ color: product.themeColor }}
              >
                {product.shortTitle}
              </h2>
              <p
                className="font-outfit text-[17px] md:text-[19px] leading-[1.55]"
                style={{ color: product.themeColor }}
              >
                {product.description}
              </p>
            </div>

            {/* Center Corridor for the Gliding Bottle on Desktop */}
            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

            {/* Right Nutritional Values Table */}
            <div className="lg:col-span-5 w-full e-reveal">
              <div
                className="border-2 rounded-[6px] overflow-hidden"
                style={{
                  borderColor: product.themeColor,
                  color: product.themeColor,
                }}
              >
                <div
                  className="grid grid-cols-2 items-center px-6 py-5 border-b-2"
                  style={{ borderColor: product.themeColor }}
                >
                  <h2 className="font-veneer uppercase text-[26px] sm:text-[32px] lg:text-[36px] leading-none text-left">
                    Nutritional Values
                  </h2>
                  <p className="font-veneer uppercase text-[26px] sm:text-[32px] lg:text-[36px] leading-none text-right">
                    For 100ml
                  </p>
                </div>

                {product.nutrition.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-2 items-center px-6 py-4 border-b last:border-b-0"
                    style={{ borderColor: `${product.themeColor}40` }}
                  >
                    <h3 className="font-veneer uppercase text-[24px] sm:text-[28px] lg:text-[32px] leading-none text-left">
                      {row.label}
                    </h3>
                    <p className="font-veneer uppercase text-[24px] sm:text-[28px] lg:text-[32px] leading-none text-right">
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: o-products-single (Wave Section + Bottle Sizes Swiper with Cream Circles) */}
        <section
          ref={sizesSectionRef}
          className="o-products-single relative text-[#E9E7DC] pt-[90px] pb-[90px] lg:pt-[130px] lg:pb-[10px] e-reveal--section"
          style={{ backgroundColor: product.themeColor }}
        >
          <ProductTopWaveSvg fill={product.themeColor} />

          <div className="w-full px-[15px] md:px-[6%] max-w-[1440px] mx-auto text-left relative z-[2] mb-10 lg:mb-14">
            <span className="a-tag font-monday text-[26px] md:text-[34px] lg:text-[40px] leading-[0.85] inline-block mb-3 text-[#E9E7DC] e-reveal--heading">
              Find your perfect size
            </span>
            <h2 className="font-veneer uppercase text-[56px] sm:text-[90px] md:text-[118px] lg:text-[148px] leading-[1.02] tracking-[-0.03em] text-[#E9E7DC] e-reveal e-reveal--word">
              {product.shortTitle} bottles
            </h2>
          </div>

          <div className="relative z-[2]">
            {/* Invisible center landing-zone marker matching the active slide's bottle container */}
            <div
              ref={sizesTargetSlotRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[320px] sm:h-[370px] lg:h-[420px] w-[280px] sm:w-[320px] lg:w-[360px]"
            />

            {hasMultipleSizes ? (
              <div
                ref={sizesSwiperRef}
                className="swiper px-[15px]"
                role="region"
                aria-label={`${product.name} Bottle Sizes`}
                aria-roledescription="carousel"
              >
                <div className="swiper-wrapper items-end">
                  {loopedSizes.map((item, idx) => (
                    <div
                      key={`${item.size}-${idx}`}
                      className="swiper-slide flex flex-col items-center text-center"
                      role="group"
                      aria-label={`Slide ${idx + 1} of ${loopedSizes.length}`}
                    >
                      <div className="relative h-[320px] sm:h-[370px] lg:h-[420px] w-full flex items-center justify-center mb-5">
                        {/* Cream circular backdrop behind each bottle (matching video) */}
                        <div
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] lg:w-[320px] lg:h-[320px] rounded-full bg-[#E9E7DC]"
                        />
                        <img
                          src={item.image}
                          alt={`${item.name} ${item.size} bottle`}
                          className="relative z-[2] max-h-[95%] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.28)] transition-opacity duration-150"
                          style={{
                            opacity: idx === 0 && !bottleDocked ? 0 : 1,
                          }}
                          loading="lazy"
                        />
                      </div>
                      <h3 className="font-veneer uppercase text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.05] text-[#E9E7DC]">
                        {item.name}
                        <br />
                        {item.size}
                      </h3>
                    </div>
                  ))}
                </div>

                <div className="m-navigation relative z-[4] flex justify-center items-center gap-[60px] md:gap-[80px] mt-10 lg:mt-14">
                  <button
                    ref={sizesPrevRef}
                    type="button"
                    aria-label="Previous Slide"
                    className="icon-arrow-left text-[#E9E7DC] text-[24px] md:text-[34px] cursor-pointer bg-transparent hover:scale-125 transition-transform"
                  />
                  <button
                    ref={sizesNextRef}
                    type="button"
                    aria-label="Next Slide"
                    className="icon-arrow-right text-[#E9E7DC] text-[24px] md:text-[34px] cursor-pointer bg-transparent hover:scale-125 transition-transform"
                  />
                </div>
              </div>
            ) : (
              <div
                className="px-[15px] flex justify-center"
                role="region"
                aria-label={`${product.name} Bottle Size`}
              >
                {product.sizes.map((item) => (
                  <div
                    key={item.size}
                    className="flex flex-col items-center text-center w-full max-w-[360px]"
                  >
                    <div className="relative h-[320px] sm:h-[370px] lg:h-[420px] w-full flex items-center justify-center mb-5">
                      <div
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] lg:w-[320px] lg:h-[320px] rounded-full bg-[#E9E7DC]"
                      />
                      <img
                        src={item.image}
                        alt={`${item.name} ${item.size} bottle`}
                        className="relative z-[2] max-h-[95%] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.28)] transition-opacity duration-150"
                        style={{
                          opacity: !bottleDocked ? 0 : 1,
                        }}
                        loading="lazy"
                      />
                    </div>
                    <h3 className="font-veneer uppercase text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.05] text-[#E9E7DC]">
                      {item.name}
                      <br />
                      {item.size}
                    </h3>
                  </div>
                ))}
              </div>
            )}
          </div>

          <ProductBottomWaveSvg fill={product.themeColor} />
        </section>

        {/* SECTION 4: o-video */}
     

        {/* SECTION 5: o-maruqee (3-Row Infinite Scrolling Marquee) */}
        <section className="o-maruqee w-full py-[80px] lg:py-[130px] overflow-hidden space-y-6 lg:space-y-10">
          {product.marquee.map((row, rowIdx) => (
            <div key={`${row.word}-${rowIdx}`} className="w-full overflow-hidden">
              <div
                className="flex items-center w-max gap-8 lg:gap-12 will-change-transform"
                style={{
                  animation: `${rowIdx % 2 === 1 ? "marqueeRight" : "marqueeLeft"} ${
                    24 + rowIdx * 3
                  }s linear infinite`,
                }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <React.Fragment key={`${row.word}-${i}`}>
                    <span
                      className="font-veneer uppercase text-[64px] sm:text-[96px] md:text-[124px] lg:text-[152px] leading-none tracking-[-0.03em] whitespace-nowrap"
                      style={{ color: row.color }}
                    >
                      {row.word}
                    </span>
                    <img
                      src={row.image}
                      alt={row.word}
                      className="h-[64px] sm:h-[90px] md:h-[112px] lg:h-[132px] w-auto object-contain shrink-0"
                      loading="lazy"
                    />
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* SECTION 6: o-other-products ("Explore More / You might want to try") */}
        <section className="o-other-products w-full py-[70px] lg:py-[120px]">
          <div className="w-full px-[15px] md:px-[6%] max-w-[1440px] mx-auto text-center mb-10 lg:mb-16">
            <span
              className="a-tag font-monday text-[26px] md:text-[34px] lg:text-[40px] leading-[0.85] inline-block mb-3 e-reveal--heading"
              style={{ color: product.themeColor }}
            >
              Explore More
            </span>
            <h2
              className="font-veneer uppercase text-[56px] sm:text-[90px] md:text-[118px] lg:text-[148px] leading-[1.02] tracking-[-0.03em] e-reveal e-reveal--word"
              style={{ color: product.themeColor }}
            >
              You might want to try
            </h2>
          </div>

          <div ref={otherSwiperRef} className="swiper px-[15px] md:px-[6%] max-w-[1440px] mx-auto">
            <div className="swiper-wrapper">
              {otherProducts.map((prod) => (
                <Link
                  key={prod.slug}
                  href={`/products/${prod.slug}`}
                  aria-label={prod.name}
                  className="swiper-slide group relative flex items-center justify-center py-6 transition-transform duration-300 hover:-translate-y-2"
                >
                  <div className="h-[300px] sm:h-[360px] flex items-center justify-center">
                    <img
                      src={prod.bottleImage}
                      alt={`${prod.name} bottle`}
                      className="max-h-full w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.22)] group-hover:scale-128 group-hover:rotate-[-10deg] transition-transform duration-400 "
                      loading="lazy"
                    />
                  </div>
                </Link>
              ))}
            </div>

            <div
              ref={otherPaginationRef}
              className="swiper-pagination !relative !mt-10 !h-[4px] max-w-[420px] mx-auto rounded-full overflow-hidden bg-[#000E47]/15"
            />
          </div>

          <div className="flex justify-center mt-12">
            <Link
              href="/#products"
              className="a-btn a-btn--red inline-flex items-center justify-center"
            >
              Return to Products
            </Link>
          </div>
        </section>

        {/* SECTION 7: o-gallery--scroll ("Product Images / Gallery") */}
        <section className="o-gallery--scroll w-full py-[80px] lg:py-[130px]">
          <div className="w-full px-[15px] md:px-[6%] max-w-[1440px] mx-auto">
            <div className="text-center mb-12 lg:mb-20">
              <span
                className="a-tag font-monday text-[26px] md:text-[34px] lg:text-[40px] leading-[0.85] inline-block mb-3 e-reveal--heading"
                style={{ color: product.themeColor }}
              >
                Product Images
              </span>
              <h2
                className="font-veneer uppercase text-[56px] sm:text-[90px] md:text-[118px] lg:text-[148px] leading-[1.02] tracking-[-0.03em] e-reveal e-reveal--word"
                style={{ color: product.themeColor }}
              >
                Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {GALLERY_IMAGES.map((imgSrc, idx) => (
                <div
                  key={imgSrc}
                  style={{ transitionDelay: `${(idx % 4) * 0.08}s` }}
                  className={`e-reveal group relative overflow-hidden rounded-[18px] shadow-[0_14px_32px_rgba(0,14,71,0.12)] ${
                    idx % 2 === 1 ? "sm:translate-y-6" : ""
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} gallery ${idx + 1}`}
                    width={1080}
                    height={1080}
                    className="w-full aspect-square object-cover block transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000E47]/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute left-4 bottom-4 text-left text-white z-[2]">
                    <span className="font-monday text-[18px] leading-none block mb-1">
                      {product.name}
                    </span>
                    <span className="font-veneer uppercase text-[24px] leading-none block">
                      Gallery
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
