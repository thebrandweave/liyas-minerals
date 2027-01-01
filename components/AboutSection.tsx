"use client";

import React from "react";
import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="o-about relative overflow-x-clip pt-[60px] lg:pt-[90px] bg-[#EBFFB3]"
    >
      <div className="w-full px-[15px] md:px-[6%] flex flex-wrap items-start justify-between">
        {/* Left Copy Column */}
        <div className="m-content w-full lg:w-[calc(50%-60px)] z-[2] pb-[60px] text-center lg:text-left">
          <span className="a-tag font-monday text-[25.6px] md:text-[32px] lg:text-[40px] leading-[0.8] inline-block mb-4 md:mb-[30px] text-[#024A10] e-reveal--heading">
            Something about us
          </span>
          <h2 className="font-veneer text-[57.6px] sm:text-[96px] md:text-[120px] lg:text-[130px] leading-[1.08] tracking-[-0.04em] text-[#024A10] mb-4 md:mb-[30px] e-reveal e-reveal--word">
            Our Company
          </h2>
         <p className="font-outfit text-[18px] md:text-[20px] leading-[1.4] tracking-[-0.01em] text-[#000E47] mb-[45px] lg:mb-4 e-reveal--text">
  Liyas Minerals is dedicated to bringing freshness and quality to every
  sip. From pure, refreshing mineral water to the zesty taste of Natural
  Lime, Ginger, and Mint Lime, we offer beverages crafted to refresh
  and delight.
  <br />
  <br />
  With a commitment to quality, freshness, and customer satisfaction,
  Liyas Minerals strives to deliver refreshing experiences through
  every bottle.
</p>
          <Link
            href="/about"
            className="a-btn a-btn--red e-reveal e-reveal--circle text-[#024A10]! mt-4 md:mt-[30px]"
          >
            About
          </Link>
        </div>

        {/* Right 3-Bottle Fan-Out Composition */}
        <div className="m-products--rotated e-reveal w-full lg:w-[calc(54%-120px)] z-[2] -mb-[70px]">
          <img
            src={withBasePath("/images/hero-slider/mockup-lime.png")}
            alt="Liyas Minerals Product"
            className="a-img"
            loading="lazy"
            decoding="async"
          />
          <img
            src={withBasePath("/images/hero-slider/ginger-mockup.png")}
            alt="Liyas Minerals Product"
            className="a-img"
            loading="lazy"
            decoding="async"
          />
          <img
            src={withBasePath("/images/hero-slider/mockup-mint-lime.png")}
            alt="Liyas Minerals Product"
            className="a-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
