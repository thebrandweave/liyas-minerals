"use client";

import React from "react";
import { withBasePath } from "@/lib/basePath";

export default function BrandsSection() {
  return (
    <section
      id="brands"
      className="o-brand relative w-full overflow-hidden e-reveal--section "
    >
      <img
        src={withBasePath("/images/liyas-brands-banner.jpeg")}
        alt="Liyas International — Drinking Water & Flavoured Juice"
        className="w-full h-auto block object-cover"
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}
