"use client";

import React, { useState } from "react";
import { ContactWaveSvg } from "./BrandIcons";

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactDrawer({ open, onClose }: ContactDrawerProps) {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    message: "",
    privacy: false,
  });
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullname || !formData.email || !formData.phone || !formData.privacy) {
      setStatus("error");
      return;
    }
    setStatus("sent");
    setFormData({ fullname: "", email: "", phone: "", message: "", privacy: false });
  };

  return (
    <section
      id="contact"
      aria-hidden={!open}
      className={`o-contact fixed left-0 bottom-0 w-full h-full z-[12] transition-transform duration-400 ease-in-out ${
        open ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
    >
      {/* Close Floating White Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close contact drawer"
        className="icon-x fixed right-[6%] top-[3%] z-[20] w-[60px] h-[60px] lg:w-[90px] lg:h-[90px] rounded-full bg-[#E9E7DC] text-[#3CC5DA] text-[20px] md:text-[30px] inline-flex items-center justify-center shadow-xl cursor-pointer hover:scale-105 transition-transform"
      />

      {/* Drawer Inner Sheet */}
      <div
        onWheel={(e) => e.stopPropagation()}
        className="m-contact__inner absolute left-0 bottom-0 w-full h-[85%] z-[4] rounded-t-[50px] py-[60px] overflow-x-clip overflow-y-auto"
      >
        <div className="w-full h-full px-[15px] md:px-[6%] flex flex-wrap items-start justify-between">
          {/* Left Column: Address + Headline + Socials */}
          <div className="m-contact w-full xl:w-[55%] xl:h-full mb-[60px] xl:mb-0 flex flex-col justify-between text-left">
            <div className="m-contact__top relative text-[#E9E7DC] pr-[9.375vw] pb-[30px] mb-[60px] xl:mb-0 flex justify-between gap-6">
              <div>
                <p className="font-veneer text-[40px] md:text-[60px] xl:text-[4.167vw] leading-[1.08] mb-2">
                  Adresa
                </p>
                <address className="not-italic font-outfit text-[18px] md:text-[20px] leading-[1.4]">
                  Velekince
                  <br />
                  60010, Gjilan, Kosovo
                  <br />
                  <a
                    href="mailto:info@royalbev.com"
                    className="underline underline-offset-4 hover:opacity-80"
                  >
                    info@royalbev.com
                  </a>
                </address>
              </div>

              <div>
                <p className="font-veneer text-[40px] md:text-[60px] xl:text-[4.167vw] leading-[1.08] mb-2">
                  Phone
                </p>
                <a
                  href="tel:+38344552112"
                  className="font-outfit text-[18px] md:text-[20px] hover:opacity-80"
                >
                  +383 44 552 112
                </a>
              </div>

              <ContactWaveSvg />
            </div>

            <div className="m-contact__bottom xl:pr-[9.375vw]">
              <p className="font-veneer text-[56px] md:text-[90px] xl:text-[6.25vw] leading-[1.02] tracking-[-0.03em] text-[#000E47] mb-8">
                Every success
                <br />
                begins with a plan
              </p>

              <div className="flex flex-nowrap items-center justify-center xl:justify-start gap-6 md:gap-[45px] text-[#000E47]">
                <a
                  href="https://www.linkedin.com/company/royal-beverage-llc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="icon-linkedin text-[26px] hover:text-[#3CC5DA] hover:scale-125 transition-all"
                />
                <a
                  href="https://www.instagram.com/redrainofficial/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="icon-instagram text-[26px] hover:text-[#3CC5DA] hover:scale-125 transition-all"
                />
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="icon-twitter text-[26px] hover:text-[#3CC5DA] hover:scale-125 transition-all"
                />
                <a
                  href="https://www.facebook.com/RcColaKosova"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="icon-facebook text-[26px] hover:text-[#3CC5DA] hover:scale-125 transition-all"
                />
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="icon-youtube text-[26px] hover:text-[#3CC5DA] hover:scale-125 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="m-form w-full xl:w-[45%] xl:pl-[60px] text-left">
            <p className="font-veneer text-[40px] md:text-[60px] xl:text-[4.167vw] leading-[1.08] text-[#000E47] mb-6">
              What services we can support you with?
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.fullname}
                onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                className="w-full h-[60px] bg-transparent border-b border-[#000E47] outline-none font-outfit text-[18px] text-[#000E47] placeholder:text-[#000E47]/30"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-[60px] bg-transparent border-b border-[#000E47] outline-none font-outfit text-[18px] text-[#000E47] placeholder:text-[#000E47]/30"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full h-[60px] bg-transparent border-b border-[#000E47] outline-none font-outfit text-[18px] text-[#000E47] placeholder:text-[#000E47]/30"
              />
              <textarea
                placeholder="Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full h-[130px] pt-5 bg-transparent border-b border-[#000E47] outline-none resize-none font-outfit text-[18px] text-[#000E47] placeholder:text-[#000E47]/30"
              />

              <label className="flex items-center gap-3 py-3 cursor-pointer font-outfit text-[16px] text-[#000E47]">
                <input
                  type="checkbox"
                  checked={formData.privacy}
                  onChange={(e) => setFormData({ ...formData, privacy: e.target.checked })}
                  className="w-4 h-4 accent-[#3CC5DA]"
                />
                <span>
                  I agree to the{" "}
                  <a href="#privacy" onClick={(e) => e.preventDefault()} className="underline">
                    Privacy Policy
                  </a>
                </span>
              </label>

              <button type="submit" className="a-btn a-btn--red">
                Submit
              </button>

              {status === "error" && (
                <p className="font-outfit text-[15px] text-[#3CC5DA] pt-2">
                  Please fill in your name, email, phone number, and accept the Privacy Policy.
                </p>
              )}
              {status === "sent" && (
                <p className="font-outfit text-[15px] text-[#000E47] border border-[#000E47] p-3 text-center mt-2">
                  Thank you! Your message has been sent to Liyas Minerals.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
