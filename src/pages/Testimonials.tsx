import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const TestimonialsHero = () => (
  <section className="px-8 md:px-12 py-24 bg-primary text-on-primary text-center overflow-hidden relative">
    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
      <div className="absolute top-10 left-10 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary-container rounded-full blur-3xl"></div>
    </div>
    <div className="max-w-4xl mx-auto relative z-10">
      <span className="text-xs font-bold tracking-[0.2em] text-secondary-container uppercase block mb-4 font-sans">Client Success Stories</span>
      <h1 className="text-5xl md:text-7xl font-extrabold font-headline tracking-tighter mb-8 leading-tight">
        Trusted by Global Enterprises.
      </h1>
      <p className="text-lg text-on-primary-container max-w-2xl mx-auto leading-relaxed">
        Our clients are at the heart of everything we do. See how Ocean Cloud has helped businesses scale their global operations.
      </p>
    </div>
  </section>
);

const TestimonialsGrid = () => (
  <section className="px-8 md:px-12 py-24 bg-surface-container-low">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { 
          name: "David Miller", 
          role: "Logistics Director, TechCorp", 
          text: "Ocean Cloud transformed our supply chain. Their real-time tracking is a game-changer for our high-value electronics shipments.",
          rating: 5,
          img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=1000"
        },
        { 
          name: "Emily Watson", 
          role: "Operations Manager, Global Retail", 
          text: "The level of precision and care they provide is unmatched. We've seen a 20% reduction in transit times since switching to Ocean Cloud.",
          rating: 5,
          img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000"
        },
        { 
          name: "Robert Chen", 
          role: "Supply Chain VP, AutoParts Inc", 
          text: "Navigating international customs used to be a nightmare. Ocean Cloud's expert team handles everything with absolute integrity.",
          rating: 5,
          img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1000"
        },
        { 
          name: "Lisa Thompson", 
          role: "Founder, EcoStyle", 
          text: "Their commitment to sustainability aligns perfectly with our brand values. We're proud to partner with a logistics company that cares.",
          rating: 5,
          img: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=1000"
        },
        { 
          name: "James Wilson", 
          role: "Director, PharmaLink", 
          text: "Temperature-controlled shipments are critical for us. Ocean Cloud's precision and reliability have been flawless.",
          rating: 5,
          img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000"
        },
        { 
          name: "Anna Schmidt", 
          role: "COO, EuroGoods", 
          text: "The most professional logistics partner we've ever worked with. Their team is truly an extension of our own.",
          rating: 5,
          img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=1000"
        }
      ].map((testimonial, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="bg-surface-container-lowest p-10 rounded-xl shadow-editorial relative group hover:scale-[1.02] transition-transform"
        >
          <Quote size={48} className="text-secondary/10 absolute top-6 right-6" />
          <div className="flex gap-1 mb-6">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} size={16} className="fill-secondary text-secondary" />
            ))}
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-8 italic">"{testimonial.text}"</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img 
                alt={testimonial.name} 
                className="w-full h-full object-cover" 
                src={testimonial.img}
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="text-primary font-bold text-sm">{testimonial.name}</h4>
              <p className="text-outline text-xs uppercase tracking-widest">{testimonial.role}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default function Testimonials() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <TestimonialsHero />
      <TestimonialsGrid />
    </motion.div>
  );
}
