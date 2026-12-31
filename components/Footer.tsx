"use client";

import React from "react";
import Link from "next/link";
import { RoyalLogoSvg } from "./BrandIcons";

interface FooterProps {
  onOpenContact: () => void;
}

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "The Story", href: "/about" },
  { label: "Production", href: "/#video" },
  { label: "Explore Products", href: "/products" },
  { label: "Our Team", href: "/about" },
  { label: "Journal", href: "/#news" },
  { label: "Get in Touch", href: "#contact", isContact: true },
];

export default function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="o-footer pt-[90px] pb-[45px] lg:pt-[50px] lg:pb-[45px]">
      <div className="w-full px-[15px] md:px-[6%] flex flex-col items-start">
        {/* Top Row: Logo + Nav + Newsletter */}
        <div className="m-footer-top flex flex-wrap justify-between items-start gap-y-[60px] gap-x-[30px] w-full">
          <div className="flex flex-wrap items-start justify-between gap-y-[30px] gap-x-[8.333vw] max-lg:w-full">
            <a
              href="#main-content"
              aria-label="Home"
              className="a-logo e-reveal e-reveal--opacity inline-block max-sm:mx-auto lg:-top-5 relative transition-transform duration-300 hover:scale-105"
            >
              <RoyalLogoSvg className="w-[190px] h-[200px]" />
            </a>

            <nav
              aria-label="Footer Navigation"
              className="m-menu m-menu--footer w-full lg:w-auto text-center lg:text-left"
            >
              <ul>
                {FOOTER_LINKS.map((link, idx) => (
                  <li
                    key={link.label}
                    style={{ transitionDelay: `${idx * 0.1}s` }}
                    className="font-veneer text-[51px] md:text-[64px] lg:text-[80px] leading-[1.08] tracking-[-0.01em] text-[#024a10] lg:mb-[15px] last:mb-0 e-reveal e-reveal--word"
                  >
                    {link.isContact ? (
                      <a
                        href={link.href}
                        data-text={link.label}
                        aria-label={link.label}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenContact();
                        }}
                        className="footer-nav-link"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        data-text={link.label}
                        aria-label={link.label}
                        className="footer-nav-link"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Us & Location */}
          <div className="m-footer-contact w-full lg:w-auto lg:max-w-[420px] text-center lg:text-left">
            <p className="font-veneer text-[51px] md:text-[64px] lg:text-[80px] leading-[1.08] tracking-[-0.01em] text-[#024a10] mb-2 e-reveal e-reveal--word">
              Contact Us
            </p>
            <span className="font-monday text-[24px] md:text-[30px] leading-[0.8] inline-block mb-6 text-[#024a10] e-reveal e-reveal--opacity">
              Pure hydration, always within reach.
            </span>

            <div className="space-y-4 font-outfit text-[16px] md:text-[18px] text-[#024a10] e-reveal e-reveal--opacity">
              {/* Location */}
              <div className="flex items-start justify-center lg:justify-start gap-3">
                <svg
                  className="w-5 h-5 mt-1 shrink-0 text-[#024a10]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <address className="not-italic leading-[1.45]">
                  <span className="font-semibold block">Liyas International</span>
                  Mudipu, Karnataka, India
                </address>
              </div>

              {/* Email */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <svg
                  className="w-5 h-5 shrink-0 text-[#024a10]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a
                  href="mailto:liyasinternationalgd@gmail.com"
                  className="hover:text-[#3CC5DA] transition-colors break-all"
                >
                  liyasinternationalgd@gmail.com
                </a>
              </div>

              {/* Website */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <svg
                  className="w-5 h-5 shrink-0 text-[#024a10]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
                <a
                  href="https://liyasinternational.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#3CC5DA] transition-colors"
                >
                  liyasinternational.com
                </a>
              </div>

              {/* Contact Drawer Trigger */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="a-btn a-btn--small newsletter-submit-btn relative px-7 rounded-[5px] !bg-[#024a10] text-white cursor-pointer"
                >
                  <span className="relative z-[2] text-white">Get in Touch</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Policies & Copyright */}
        <div className="m-footer-bottom flex flex-wrap justify-center lg:justify-between items-center gap-[30px] w-full mt-[60px] lg:mt-[90px]">
          <nav aria-label="Legal Navigation">
            <ul className="flex flex-col md:flex-row flex-wrap items-center justify-between gap-y-[15px] gap-x-[4.688vw]">
              {["FAQ", "Contact", "Privacy Policy", "Terms & Conditions", "Cookie Policy"].map(
                (item) => (
                  <li
                    key={item}
                    className="font-outfit text-[16px] md:text-[18px] text-[#024a10] e-reveal e-reveal--opacity"
                  >
                    <a
                      href={item === "Contact" ? "#contact" : "#"}
                      onClick={(e) => {
                        e.preventDefault();
                        if (item === "Contact") onOpenContact();
                      }}
                      className="policy-link relative inline-block"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>

          <p className="font-outfit text-[16px] md:text-[18px] text-[#024a10] e-reveal e-reveal--opacity">
            © 2027 Liyas Minerals. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
