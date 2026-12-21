"use client";

import Link from "next/link";
import Image from "next/image";
import { useLenis } from "lenis/react";

export default function Footer() {
  const lenis = useLenis();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    lenis?.scrollTo(target);
  };

  return (
    <footer className="bg-black border-t border-[#222]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <Image src="/logo.png" alt="RIZEEWEB" width={180} height={54} className="object-contain mb-6" />
            <p className="text-sm text-[#888] font-[family-name:var(--font-inter)]">
              Web Development Startup
            </p>
            <p className="text-sm text-[#444] font-[family-name:var(--font-inter)] mt-1 italic">
              Custom-coded. Blazing fast. AI-powered.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-[0.15em] text-[#444] mb-6">
              Navigate
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#work" onClick={(e) => handleScrollTo(e, "#work")} className="text-sm font-[family-name:var(--font-inter)] text-[#888] hover:text-white transition-colors">
                Work
              </a>
              <a href="#services" onClick={(e) => handleScrollTo(e, "#services")} className="text-sm font-[family-name:var(--font-inter)] text-[#888] hover:text-white transition-colors">
                Services
              </a>
              <a href="#pricing" onClick={(e) => handleScrollTo(e, "#pricing")} className="text-sm font-[family-name:var(--font-inter)] text-[#888] hover:text-white transition-colors">
                Pricing
              </a>
              <a href="/hiring" className="text-sm font-[family-name:var(--font-inter)] text-[#888] hover:text-white transition-colors">
                Careers
              </a>
              <a href="#contact" onClick={(e) => handleScrollTo(e, "#contact")} className="text-sm font-[family-name:var(--font-inter)] text-[#888] hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-[0.15em] text-[#444] mb-6">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-3 text-sm font-[family-name:var(--font-inter)]">
              <a href="mailto:abiaadesh29@gmail.com" className="text-[#888] hover:text-white transition-colors">
                abiaadesh29@gmail.com
              </a>
              <a
                href="https://wa.me/919790124534"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#888] hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                +91 97901 24534
              </a>
              <span className="text-[#444]">Chennai, Tamil Nadu, India</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-[#222]">
          <span className="text-xs text-[#444] font-[family-name:var(--font-inter)]">
            © {new Date().getFullYear()} RIZEEWEB. All rights reserved.
          </span>
          <span className="text-xs text-[#444] font-[family-name:var(--font-inter)] mt-2 md:mt-0">
            Designed & Built by{" "}
            <Link href="/" className="hover:text-white transition-colors">
              RIZEEWEB
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
