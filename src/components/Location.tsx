"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Location() {
  return (
    <section id="contact" className="py-24 bg-zinc-900 text-zinc-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Info */}
          <div className="md:w-1/3 space-y-8">
            <span className="text-accent text-sm tracking-[0.2em] uppercase font-bold">Visit Us</span>
            <h2 className="text-4xl font-serif font-bold text-white mb-8">
              Find Your Way <br/> To Cream
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-accent mt-1" />
                <div>
                  <h4 className="text-white font-medium mb-1">Address</h4>
                  <p className="font-light text-zinc-400">372 Galle Rd, Kalutara, Sri Lanka</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="text-accent mt-1" />
                <div>
                  <h4 className="text-white font-medium mb-1">Phone</h4>
                  <p className="font-light text-zinc-400">+94 11 234 5678</p>
                </div>
              </div>

               <div className="flex items-start gap-4">
                <Mail className="text-accent mt-1" />
                <div>
                  <h4 className="text-white font-medium mb-1">Email</h4>
                  <p className="font-light text-zinc-400">reservations@cream.lk</p>
                </div>
              </div>

               <div className="flex items-start gap-4">
                <Clock className="text-accent mt-1" />
                <div>
                  <h4 className="text-white font-medium mb-1">Opening Hours</h4>
                  <p className="font-light text-zinc-400">Daily: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="md:w-2/3 h-[400px] bg-zinc-800 rounded-lg overflow-hidden relative">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.441455229806!2d79.96263139999999!3d6.5777244999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae237e81089bf15%3A0xd174ea65a76bc666!2sCream%20Japanese%20Style%20Restaurant!5e1!3m2!1sen!2slk!4v1767598250735!5m2!1sen!2slk" 
               width="100%" 
               height="100%" 
               style={{border:0}} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               className="grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
             />
          </div>

        </div>
      </div>
    </section>
  );
}
