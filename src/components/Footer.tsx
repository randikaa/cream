import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-background py-16 border-t border-zinc-800">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div className="mb-4">
             <Image 
               src="/logo.png" 
               alt="Cream" 
               width={120} 
               height={40} 
               className="h-12 w-auto object-contain"
             />
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
            Authentic Japanese flavors crafted with island soul. Experience the essence of minimalism and taste.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-serif font-semibold text-zinc-200">Explore</h3>
          <Link href="#about" className="text-zinc-400 hover:text-accent transition-colors text-sm">Our Story</Link>
          <Link href="#menu" className="text-zinc-400 hover:text-accent transition-colors text-sm">Menu</Link>
          <Link href="#gallery" className="text-zinc-400 hover:text-accent transition-colors text-sm">Gallery</Link>
          <Link href="#reservation" className="text-zinc-400 hover:text-accent transition-colors text-sm">Reservations</Link>
        </div>

        {/* Contact */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-serif font-semibold text-zinc-200">Visit Us</h3>
          <p className="text-zinc-400 text-sm">
            372 Galle Rd, Kalutara, Sri Lanka.
          </p>
          <p className="text-zinc-400 text-sm">
            +94 11 234 5678<br />
            hello@cream.lk
          </p>
        </div>

        {/* Social & Hours */}
        <div className="flex flex-col space-y-4 items-center md:items-start">
          <h3 className="text-lg font-serif font-semibold text-zinc-200">Hours</h3>
          <p className="text-zinc-400 text-sm">Mon - Sun: 11:00 AM - 11:00 PM</p>
          <div className="flex space-x-6 mt-4">
            <Link href="#" className="text-zinc-400 hover:text-accent transition-colors">
              <Instagram size={20} />
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-accent transition-colors">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-accent transition-colors">
              <Twitter size={20} />
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-xs">
        &copy; {new Date().getFullYear()} Cream. All rights reserved. Designed with ❤️ in Ceyrendib.
      </div>
    </footer>
  );
}
