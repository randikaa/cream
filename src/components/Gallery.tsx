"use client";

import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop", // Interior
  "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop", // Sushi
  "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=2032&auto=format&fit=crop", // Plating
  "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1925&auto=format&fit=crop", // Detail
  "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?q=80&w=1974&auto=format&fit=crop", // Chef/Hand
  "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2070&auto=format&fit=crop", // Replacement for Dark Food
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-zinc-50 dark:bg-zinc-900">
       <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-[0.2em] uppercase font-bold">Atmosphere</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4">
            A Glimpse of Cream
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden group ${index === 0 || index === 5 ? 'md:col-span-2' : ''}`}
            >
              <div className="w-full h-full relative">
                <img 
                  src={src}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
