"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const menuCategories = [
  {
    title: "Sushi & Sashimi",
    description: "Premium cuts from Toyosu Market.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1925&auto=format&fit=crop",
  },
  {
    title: "Ramen & Noodles",
    description: "Rich broths simmered for 48 hours.",
    image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?q=80&w=2031&auto=format&fit=crop",
  },
  {
    title: "Teppanyaki",
    description: "Grilled perfection with Sri Lankan spices.",
    image: "https://images.unsplash.com/photo-1519690889869-e705e59f72e1?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Beverages & Sake",
    description: "Curated sake and tropical cocktails.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1964&auto=format&fit=crop",
  },
];

export default function MenuSection() {
  return (
    <section id="dining" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm tracking-[0.2em] uppercase font-bold"
          >
            Culinary Excellence
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4"
          >
            Our Menu
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 overflow-hidden mb-6">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${category.image}')` }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-foreground mb-2 group-hover:text-accent transition-colors">
                {category.title}
              </h3>
              <p className="text-zinc-500 font-light text-sm tracking-wide">
                {category.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
           <button className="px-10 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors duration-300 font-medium tracking-widest text-sm uppercase">
             View Full Menu
           </button>
        </div>
      </div>
    </section>
  );
}
