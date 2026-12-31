"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { RoyalLogoSvg } from "./BrandIcons";
import { MENU_PRODUCTS } from "@/data/siteData";
import { withBasePath } from "@/lib/basePath";

interface HeaderProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  onCloseMenu: () => void;
  onOpenContact: () => void;
}

export default function Header({
  menuOpen,
  onOpenMenu,
  onCloseMenu,
  onOpenContact,
}: HeaderProps) {
  const [showFixedMenu, setShowFixedMenu] = useState(false);
  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [lang, setLang] = useState<"AL" | "EN">("AL");

  useEffect(() => {
    const handleScroll = () => {
      setShowFixedMenu(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string, isContact?: boolean) => {
    onCloseMenu();
    setSubMenuOpen(false);
    if (isContact) {
      onOpenContact();
      return;
    }
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = withBasePath(`/${href}`);
      }
      return;
    }
    window.location.href = withBasePath(href);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    onCloseMenu();
    const target = document.querySelector("#products");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="o-header absolute z-[10] top-0 left-0 pt-5 w-full bg-transparent">
        <div className="w-full px-[15px] md:px-[6%] flex items-center justify-between">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="a-icon-menubar icon-menu text-[20px] md:text-[30px] text-[#000E47] hover:text-[#3CC5DA] hover:scale-110 transition-all duration-300 cursor-pointer bg-transparent"
          />

          <Link
            href="/"
            className="a-logo relative inline-block transition-transform duration-300 hover:scale-105"
            aria-label="Home"
          >
            <RoyalLogoSvg />
          </Link>

          <button
            type="button"
            onClick={() => setLang((prev) => (prev === "AL" ? "EN" : "AL"))}
            className="a-language !opacity-100 cursor-pointer bg-transparent text-[#000E47]"
            aria-label="Toggle language"
          >
            <span>{lang}</span>
          </button>
        </div>
      </header>

      {/* Floating Fixed Red Menu Trigger on Scroll */}
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open floating menu"
        className={`icon-menu fixed top-[2.125vw] left-[3.125vw] z-[10] w-[60px] h-[60px] lg:w-[90px] lg:h-[90px] rounded-full bg-[#EBFFB3] text-[#024A10] text-[20px] md:text-[30px] inline-flex items-center justify-center shadow-2xl cursor-pointer transition-all duration-400 origin-center ${
          showFixedMenu
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-0 pointer-events-none"
        }`}
      />

      {/* Fullscreen Slide-Down Navigation Menu */}
      <nav
        id="menu"
        aria-label="Navigation"
        className={`m-header__menu-mobile fixed left-0 top-0 w-full min-h-screen z-[12] overflow-x-clip overflow-y-auto flex flex-col justify-between transition-transform duration-400 ease-in-out ${
          menuOpen ? "translate-y-0" : "-translate-y-[101%]"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setSubMenuOpen(false);
            onCloseMenu();
          }}
          aria-label="Close menu"
          className="icon-x absolute top-[10px] right-[10px] md:top-[60px] md:right-[60px] z-[20] w-[60px] h-[60px] lg:w-[90px] lg:h-[90px] rounded-full bg-[#3CC5DA] text-white text-[20px] md:text-[30px] inline-flex items-center justify-center shadow-2xl cursor-pointer hover:scale-105 transition-transform"
        />

        <ul className="m-header__menu-list w-full pt-[60px] pl-[15px] lg:pt-[60px] lg:pb-[90px] lg:pl-[60px] overflow-y-auto flex flex-col text-center lg:text-left my-auto lg:m-0">
          <li className="transition-all duration-400">
            <a
              href="#main-content"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#main-content");
              }}
              className="font-veneer text-[44px] md:text-[56px] lg:text-[70px] leading-[1.08] tracking-[-0.01em] text-[#E9E7DC] inline-block mb-2.5 lg:mb-6 transition-colors duration-300"
            >
              Home
            </a>
          </li>
          <li className="transition-all duration-400">
            <a
              href={withBasePath("/about")}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("/about");
              }}
              className="font-veneer text-[44px] md:text-[56px] lg:text-[70px] leading-[1.08] tracking-[-0.01em] text-[#E9E7DC] inline-block mb-2.5 lg:mb-6 transition-colors duration-300"
            >
              About
            </a>
          </li>
          <li className={`transition-all duration-400 ${subMenuOpen ? "active" : ""}`}>
            <div className="inline-flex items-center gap-2">
              <a
                href={withBasePath("/products")}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("/products");
                }}
                className="font-veneer text-[44px] md:text-[56px] lg:text-[70px] leading-[1.08] tracking-[-0.01em] text-[#E9E7DC] inline-block mb-2.5 lg:mb-6 transition-colors duration-300"
              >
                Products
              </a>
              <button
                type="button"
                onClick={() => setSubMenuOpen(true)}
                aria-label="Open products submenu"
                className="icon-dropdown text-[24px] p-2.5 text-[#E9E7DC] lg:hidden cursor-pointer bg-transparent"
              />
            </div>

            {/* Products Sub-Menu with Floating Bottle Previews */}
            <nav
              aria-label="Products Navigation"
              className={`m-header__sub-menu absolute top-0 h-full w-full lg:w-1/2 bg-[#E9E7DC] py-[90px] px-[15px] md:py-[120px] md:px-[8.333vw] lg:pt-[60px] lg:pb-0 lg:pl-[8.333vw] lg:pr-0 overflow-y-auto lg:overflow-hidden transition-all duration-450 z-[15] ${
                subMenuOpen ? "right-0" : "-right-full"
              }`}
            >
              <button
                type="button"
                onClick={() => setSubMenuOpen(false)}
                aria-label="Back to main menu"
                className="icon-arrow-left absolute top-[30px] left-[15px] text-[#000E47] text-[20px] lg:hidden cursor-pointer bg-transparent"
              />
              <ul className="gap-2">
                {MENU_PRODUCTS.map((item) => (
                  <li
                    key={item.name}
                    className="transition-all duration-400 max-lg:border max-lg:border-[#E9E7DC] max-lg:bg-[#000E47]/5 max-lg:flex max-lg:flex-col max-lg:justify-center  max-lg:p-3"
                  >
                    <a
                      href={withBasePath(item.href)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="font-veneer text-[30px] lg:text-[60px] leading-[1.08] tracking-[-0.01em] text-[#3CC5DA] block max-lg:order-2 max-lg:mt-2 transition-colors duration-300"
                    >
                      {item.name}
                    </a>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="a-img"
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            </nav>
          </li>
          <li className="transition-all duration-400">
            <a
              href="#video"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#video");
              }}
              className="font-veneer text-[44px] md:text-[56px] lg:text-[70px] leading-[1.08] tracking-[-0.01em] text-[#E9E7DC] inline-block mb-2.5 lg:mb-6 transition-colors duration-300"
            >
              Production
            </a>
          </li>
          <li className="transition-all duration-400">
            <a
              href="#news"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#news");
              }}
              className="font-veneer text-[44px] md:text-[56px] lg:text-[70px] leading-[1.08] tracking-[-0.01em] text-[#E9E7DC] inline-block mb-2.5 lg:mb-6 transition-colors duration-300"
            >
              News
            </a>
          </li>
          <li className="transition-all duration-400">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact", true);
              }}
              className="font-veneer text-[44px] md:text-[56px] lg:text-[70px] leading-[1.08] tracking-[-0.01em] text-[#E9E7DC] inline-block mb-2.5 lg:mb-6 transition-colors duration-300"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Bottom Pill Search Bar */}
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="Site Search"
          className="relative h-[80px] lg:h-[120px] w-[calc(100%-30px)] lg:w-[57.188vw] mx-auto rounded-full bg-[#E9E7DC] drop-shadow-[0_28px_45px_rgba(0,0,0,0.21)] -translate-y-1/2 z-[16]"
        >
          <label htmlFor="search-input" className="sr-only">
            Search
          </label>
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for something..."
            className="w-full h-full bg-transparent border-none outline-none pl-10 pr-20 lg:pr-36 font-gellix uppercase text-[18px] lg:text-[24px] text-[#3CC5DA] placeholder:text-[#3CC5DA]/20"
          />
          <button
            type="submit"
            aria-label="Search"
            className="icon-search absolute right-10 top-1/2 -translate-y-1/2 bg-transparent border-none text-[#3CC5DA] text-[22px] lg:text-[35px] cursor-pointer"
          >
            <span className="sr-only">Search</span>
          </button>
        </form>
      </nav>
    </>
  );
}
