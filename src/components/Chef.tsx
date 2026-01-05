"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Chef() {
  return (
    <section className="py-24 bg-zinc-950 text-background overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="md:w-1/2"
          >
            <span className="text-accent text-sm tracking-[0.2em] uppercase font-bold text-white">The Mastermind</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-6 leading-tight">
              Craftsmanship in <br/> Every Cut
            </h2>
            <p className="text-zinc-400 leading-relaxed font-light text-lg mb-8">
              "To make sushi is to handle life itself. The fish, the rice, the vinegar—each has its own spirit. My goal is to bring them together in perfect harmony."
            </p>
            <div className="flex items-center gap-4">
               <div>
                  <p className="text-xl font-serif text-white">Hiroshi Tanaka</p>
                  <p className="text-sm text-zinc-500 uppercase tracking-wide">Head Chef</p>
               </div>
               {/* Signature image placeholder if needed, or just text */}
            </div>
          </motion.div>

          <div className="md:w-1/2 w-full h-[500px]">
             <div className="w-full h-full relative overflow-hidden">
               <img
                 src="https://s6.imgcdn.dev/Yzwd82.jpg"
                 alt="Sushi Chef Craftsmanship"
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
               />
             </div>
          </div>

        </div>
      </div>
      
      {/* Background Texture */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-zinc-900/50 -z-0 hidden md:block" />
    </section>
  );
}
