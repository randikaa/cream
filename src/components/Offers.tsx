
import { Ticket, Clock, Star } from "lucide-react";

const offers = [
  {
    title: "Lunch Special",
    description: "Enjoy a curated bento box with miso soup and salad. Available weekdays.",
    price: "LKR 4,500",
    icon: <Clock className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=1974&auto=format&fit=crop" 
  },
  {
    title: "Omakase Experience",
    description: "A 12-course chef's choice journey featuring exclusive seasonal imports.",
    price: "LKR 18,000",
    icon: <Star className="w-6 h-6" />,
     image: "https://s6.imgcdn.dev/YzwLki.jpg"
  },
  {
    title: "Weekend Brunch",
    description: "Unlimited sushi and sparkling wine. The perfect weekend indulgence.",
    price: "LKR 8,500",
    icon: <Ticket className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
  }
];

export default function Offers() {
  return (
    <section id="offers" className="py-24 bg-zinc-50 dark:bg-zinc-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent text-sm tracking-[0.2em] uppercase font-bold">
            Exclusive
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4">
            Current Offers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div 
              key={index} 
              className="group relative bg-white dark:bg-zinc-800 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-zinc-100 dark:border-zinc-700"
            >
              <div className="h-48 overflow-hidden relative">
                 <img 
                   src={offer.image} 
                   alt={offer.title}
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 />
                 <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 text-xs font-bold uppercase tracking-widest shadow-sm">
                    Limited
                 </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-zinc-100 dark:bg-zinc-700 rounded-full text-accent">
                    {offer.icon}
                  </div>
                  <span className="text-lg font-bold text-foreground">{offer.price}</span>
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                  {offer.title}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                  {offer.description}
                </p>
                
                <button className="w-full py-3 border border-zinc-300 dark:border-zinc-600 text-foreground hover:bg-foreground hover:text-background transition-colors text-xs font-bold uppercase tracking-widest">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
