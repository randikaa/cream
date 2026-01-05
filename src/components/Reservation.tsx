"use client";

import { motion } from "framer-motion";

export default function Reservation() {
  return (
    <section id="reservation" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
           <span className="text-accent text-sm tracking-[0.2em] uppercase font-bold">Book a Table</span>
           <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4">
             Experience Cream
           </h2>
           <p className="mt-4 text-zinc-600 font-light">
             Reserve your spot for an unforgettable dining journey.
           </p>
        </div>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-background p-8 md:p-12 shadow-sm border border-zinc-100 dark:border-zinc-800"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Name</label>
              <input type="text" className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 outline-none focus:border-accent transition-colors" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Phone</label>
              <input type="tel" className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 outline-none focus:border-accent transition-colors" placeholder="+94 77 123 4567" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Date</label>
              <input type="date" className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 outline-none focus:border-accent transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Guests</label>
              <select className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 outline-none focus:border-accent transition-colors">
                <option>2 People</option>
                <option>3 People</option>
                <option>4 People</option>
                <option>5+ People</option>
              </select>
            </div>
          </div>
          <div className="space-y-2 mb-8">
             <label className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Special Requests</label>
             <textarea className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 h-32 outline-none focus:border-accent transition-colors" placeholder="Allergies, special occasions, etc." />
          </div>
          
          <button type="button" className="w-full py-4 bg-foreground text-background font-serif text-lg hover:bg-zinc-800 transition-colors duration-300">
            Confirm Reservation
          </button>
        </motion.form>

      </div>
    </section>
  );
}
