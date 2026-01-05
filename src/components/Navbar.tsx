"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, CalendarCheck, X, MessageCircle } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  // Links for the Desktop Horizontal Nav (Removed Accommodation as per user preference)
  const desktopNavLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "#about" },
    { name: "Dining", href: "#dining" },
    { name: "Offers", href: "#offers" },
    { name: "Contact Us", href: "#contact" },
  ];

  // Links for the Full Screen Overlay (Matches Granbell Design)
  const overlayNavLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "#about" },
    { name: "Dining", href: "#dining" },
    { name: "Offers", href: "#offers" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed w-full z-40 transition-all duration-300 ease-in-out font-outfit",
          scrolled ? "bg-black/90 backdrop-blur-md shadow-sm" : "bg-black/40 backdrop-blur-sm",
          "md:py-4 md:bg-transparent md:data-[scrolled=true]:bg-black/90"
        )}
        data-scrolled={scrolled}
      >
        {/* MOBILE LAYOUT (Visible md:hidden) */}
        <div className="flex flex-col md:hidden w-full relative z-50">
          {/* Row 1: Logo */}
          <div className="bg-black/95 w-full py-4 flex flex-col items-center justify-center border-b border-white/10">
            <Link href="/" className="flex flex-col items-center">
              <div className="relative mb-1">
                <Image 
                  src="/logo.png" 
                  alt="Cream Logo" 
                  width={40} 
                  height={40} 
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div className="text-center">
                <h1 className="text-white text-lg font-medium tracking-[0.2em] leading-none mb-1">
                  CREAM
                </h1>
                <p className="text-white/70 text-[10px] tracking-[0.3em] font-light leading-none">
                  KALUTARA
                </p>
              </div>
            </Link>
          </div>

          {/* Row 2: Actions Split */}
          <div className="flex w-full h-14">
            {/* MENU Button */}
            <button
              className="w-1/2 bg-black/95 flex flex-col items-center justify-center text-white hover:bg-black/80 transition-colors border-r border-white/10"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-bold tracking-widest uppercase">
                Menu
              </span>
            </button>

            {/* CHECK AVAILABILITY Button */}
            <Link
              href="#reservation"
              className="w-1/2 bg-[#005f6b] flex flex-col items-center justify-center text-white hover:bg-[#004f59] transition-colors"
            >
              <CalendarCheck className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-bold tracking-widest uppercase">
                Check Availability
              </span>
            </Link>
          </div>
        </div>

        {/* DESKTOP LAYOUT (Hidden on mobile, visible md:flex) */}
        <div className="hidden md:block container mx-auto px-4 md:px-8 relative z-50">
          <div className="flex items-center justify-between h-20">
            {/* Left: Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {desktopNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs font-medium text-white/90 hover:text-white transition-colors tracking-widest uppercase"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Center: Brand Logo */}
            <div className="flex-shrink-0 flex flex-col items-center justify-center absolute left-1/2 transform -translate-x-1/2 group cursor-pointer">
              <Link href="/" className="flex flex-col items-center">
                <div className="relative mb-1">
                  <Image 
                    src="/logo.png" 
                    alt="Cream Logo" 
                    width={40} 
                    height={40} 
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div className="text-center">
                  <h1 className="text-white text-lg font-medium tracking-[0.2em] leading-none mb-1">
                    CREAM
                  </h1>
                  <p className="text-white/70 text-[10px] tracking-[0.3em] font-light leading-none">
                    KALUTARA
                  </p>
                </div>
              </Link>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center ml-auto space-x-6 lg:space-x-10">
              {/* Menu Toggle (Desktop) */}
              <button
                className="flex items-center space-x-3 text-white hover:text-white/80 transition-colors group"
                onClick={() => setIsOpen(true)}
              >
                <Menu className="w-6 h-6 stroke-[1.5]" />
                <span className="text-xs font-bold tracking-widest uppercase">
                  Menu
                </span>
              </button>

              {/* Check Availability Button */}
              <Link
                href="#reservation"
                className="flex items-center space-x-2 border border-white/30 rounded-md px-4 py-2 text-white hover:bg-white hover:text-black transition-all duration-300"
              >
                <CalendarCheck className="w-5 h-5 stroke-[1.5]" />
                <span className="text-xs font-bold tracking-widest uppercase hidden sm:inline-block">
                  Check Availability
                </span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* FULL SCREEN OVERLAY MENU (Outside Nav Structure for Z-Index Safety) */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-gradient-to-br from-[#1a4f5a] via-[#1F5E68] to-[#2cb0c4] text-white animate-in fade-in duration-300 overflow-y-auto font-outfit">
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 md:top-8 md:right-10 text-white hover:text-white/80 transition-colors p-2 z-[101]"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-8 h-8 md:w-10 md:h-10" />
          </button>

          {/* Container */}
          <div className="container mx-auto px-6 md:px-12 min-h-screen flex flex-col md:flex-row">
            {/* Left Side: Contact Info */}
            <div className="hidden md:flex flex-col justify-center w-full md:w-1/3 space-y-8 pl-4 lg:pl-10 relative py-20">
              {/* Hotel Info */}
              <div>
                <h3 className="font-bold text-lg mb-2">Cream</h3>
                <p className="text-sm leading-relaxed text-white/90">
                  372 Galle Rd,
                  <br />
                  Kalutara,
                  <br />
                  Sri Lanka.
                </p>
              </div>

              {/* Hotline */}
              <div>
                <h3 className="font-bold text-lg mb-2">Hotline</h3>
                <p className="text-sm text-white/90">+94 112 397 397</p>
              </div>

              {/* Email */}
              <div>
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <div className="flex flex-col text-sm text-white/90 space-y-1">
                  <span>Corporate Office:</span>
                  <a href="mailto:info@cream.lk" className="hover:underline">
                    info@cream.lk
                  </a>
                  <span className="mt-2">Reservations:</span>
                  <a
                    href="mailto:reservations@granbellhotel.lk"
                    className="hover:underline"
                  >
                    reservations@cream.lk
                  </a>
                </div>
              </div>


            </div>

            {/* Center: Navigation Links */}
            <div className="w-full md:w-1/3 flex flex-col justify-center items-center text-center space-y-2 md:space-y-4 py-20 md:py-0">
               {/* Mobile Logo for Context */}
               <div className="md:hidden mb-8">
                    <h2 className="text-xl font-medium tracking-[0.2em] uppercase">Cream</h2>
               </div>

              {overlayNavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl md:text-3xl lg:text-4xl font-light text-white hover:text-white/70 transition-colors tracking-wide"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Side: WhatsApp */}
             <div className="w-full md:w-1/3 relative flex flex-col justify-end items-end pb-10 pr-4 lg:pr-10 pointer-events-none">
                 {/* Wrapper div pointer-events-none to let clicks pass through empty space, button has pointer-events-auto */}
                 <a 
                    href="https://wa.me/94112397397" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="fixed bottom-6 right-6 md:absolute md:bottom-10 md:right-10 bg-[#25D366] p-3 md:p-4 rounded-full shadow-lg hover:bg-[#20bd5a] transition-colors z-50 flex items-center justify-center pointer-events-auto"
                 >
                    <MessageCircle className="w-8 h-8 text-white fill-current" />
                 </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
