"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import { PRODUCT_SLIDES } from "@/data/siteData";
import { withBasePath } from "@/lib/basePath";
import { ProductsBottomWaveSvg, ProductsTopWaveSvg } from "./BrandIcons";

export default function ProductsSection() {
  const swiperRef = useRef<HTMLDivElement | null>(null);
  const paginationRef = useRef<HTMLDivElement | null>(null);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      modules: [Navigation, Pagination],
      centeredSlides: true,
      loop: true,
      slidesPerView: 1,
      speed: 700,
      pagination: {
        el: paginationRef.current,
        type: "fraction",
      },
      navigation: {
        nextEl: nextRef.current,
        prevEl: prevRef.current,
      },
      breakpoints: {
        1200: {
          slidesPerView: 1.5,
        },
        1400: {
          slidesPerView: 1.9,
        },
      },
      on: {
        slideChangeTransitionStart() {
          swiperRef.current?.querySelectorAll<HTMLElement>(".a-img").forEach((img) => {
            img.style.transitionDelay = "0s";
          });
        },
        slideChangeTransitionEnd() {
          swiperRef.current?.querySelectorAll<HTMLElement>(".a-img").forEach((img) => {
            const isSecond =
              img === img.parentElement?.querySelector(".a-img:nth-child(2)");
            img.style.transitionDelay = isSecond ? "0.75s" : "0.65s";
          });
        },
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <section
      id="products"
      className="o-products o-products--red bg-[#024A10] relative overflow-x-clip e-reveal--section pt-[120px] pb-[60px] lg:pt-[120px] lg:pb-[340px]"
    >
      <ProductsTopWaveSvg />

      {/* Animated Concentric Red & Cream Circles */}
      <svg
        width="1256"
        height="1256"
        className="svg-circle e-reveal absolute h-auto max-h-[95%] max-w-full w-full left-1/2 top-[45%] xl:top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        viewBox="0 0 1256 1256"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="609.727" cy="627.522" r="355.088" stroke="#024A10" strokeWidth="7" />
        <circle cx="609.727" cy="627.522" r="489.559" stroke="#024A10" strokeWidth="7" />
        <circle cx="627.726" cy="627.522" r="624.029" stroke="#EBFFB3" strokeWidth="7" />
        <circle cx="610.023" cy="628.023" r="276.023" fill="#EBFFB3" />
      </svg>

      {/* Section Header + Fraction Counter */}
      <div className="w-full px-[15px] md:px-[6%] flex items-start justify-between flex-nowrap relative z-[2]">
        <div className="m-content text-[#E9E7DC] text-left w-auto relative z-[2]">
          <span className="a-tag font-monday text-[25.6px] md:text-[32px] lg:text-[40px] leading-[0.8] inline-block mb-4 md:mb-[30px] e-reveal--heading justify-start">
            
          </span>
          <h2 className="font-veneer text-[57.6px] sm:text-[96px]  md:text-[120px] lg:text-[150px] leading-[1.08] tracking-[-0.04em] e-reveal e-reveal--word">
            Our Products
          </h2>
        </div>

        <div
          ref={paginationRef}
          className="swiper-pagination !static !w-auto font-veneer text-[64px] md:text-[80px] lg:text-[100px] leading-[1.08] tracking-[-0.04em] text-[#E9E7DC] e-reveal shrink-0"
        />
      </div>

      {/* Product Swiper */}
      <div ref={swiperRef} className="swiper relative z-[2] mt-4">
        <div className="swiper-wrapper">
          {PRODUCT_SLIDES.map((product) => (
            <div key={product.id} className="swiper-slide">
              <div className="m-products relative flex justify-center items-center max-h-[500px] ">
                <img
                  src={product.bottleImage}
                  alt={`${product.name} bottle`}
                  className="a-img e-reveal max-h-[480px] h-[90vh] lg:max-h-[580px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={product.drinkImage}
                  alt={`${product.name} drink`}
                  className="a-img e-reveal max-h-[450px] lg:max-h-[420px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div
                className={`m-content text-[#C8FF3B] ${
                  product.darkText
                }`}
              >
                <img
                  src={withBasePath("/images/arrow.svg")}
                  alt=""
                  aria-hidden="true"
                  className="hidden lg:block mb-4 ml-5 e-reveal e-reveal--opacity"
                  loading="lazy"
                />
                <span className="a-tag font-monday text-[25.6px] md:text-[32px] lg:text-[40px] leading-[0.8] inline-block mb-3 md:mb-6 e-reveal e-reveal--opacity">
                  {product.tag}
                </span>
                <p className="font-veneer text-[44px] md:text-[56px] lg:text-[3.646vw] leading-[1.08] tracking-[-0.01em] mb-4">
                  {product.nameLines ? (
                    <>
                      {product.nameLines[0]}
                      <br />
                      {product.nameLines[1]}
                    </>
                  ) : (
                    product.name
                  )}
                </p>
                <Link
                  href={product.href}
                  className="a-btn a-btn--white lg:mb-[90px]"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="m-navigation relative z-[4] flex justify-center items-center gap-[60px] md:gap-[80px] mt-[30px] lg:mt-0 lg:translate-y-[5vw]">
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous product"
            className="icon-arrow-left text-[#E9E7DC] text-[24px] md:text-[34px] cursor-pointer bg-transparent hover:scale-125 transition-transform e-reveal"
          />
          <button
            ref={nextRef}
            type="button"
            aria-label="Next product"
            className="icon-arrow-right text-[#E9E7DC] text-[24px] md:text-[34px] cursor-pointer bg-transparent hover:scale-125 transition-transform e-reveal"
          />
        </div>
      </div>

      <ProductsBottomWaveSvg />
    </section>
  );
}
