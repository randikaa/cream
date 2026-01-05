"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent text-sm tracking-[0.2em] uppercase font-bold">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4 mb-6">
                Where Minimalism <br /> Meets The Tropics
              </h2>
                Nestled in the heart of Kalutara, Cream brings the disciplined elegance of Japanese culinary tradition to the vibrant warmth of Sri Lanka.
              <p className="text-zinc-600 leading-relaxed font-light text-lg mt-4">
                Our philosophy is simple: <span className="text-foreground font-medium italic">Shun</span> (旬) — eating with the seasons. We combine fresh, locally sourced Sri Lankan seafood with authentic ingredients imported directly from Toyosu Market, creating a fusion that honors both lands.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-8 pt-4"
            >
              <div>
                <h3 className="text-3xl font-serif text-accent mb-2">20+</h3>
                <p className="text-sm text-zinc-500 uppercase tracking-wide">Years of Experience</p>
              </div>
              <div>
                <h3 className="text-3xl font-serif text-accent mb-2">100%</h3>
                <p className="text-sm text-zinc-500 uppercase tracking-wide">Fresh Ingredients</p>
              </div>
            </motion.div>
          </div>

          {/* Image Grid */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 w-full h-full">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto md:ml-auto overflow-hidden">
                 {/* Placeholder Image */}
                 <img
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop"
                  alt="Minimalist Japanese Design"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                 />
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-0" />
            <div className="absolute top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-2xl -z-0" />
          </div>

        </div>
      </div>
    </section>
  );
}
