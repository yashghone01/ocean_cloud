import { motion } from "motion/react";
import { Users, Target, ShieldCheck, Heart } from "lucide-react";

const AboutHero = () => (
  <section className="px-8 md:px-12 py-24 bg-surface-container-low overflow-hidden relative">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-xs font-bold tracking-[0.2em] text-secondary uppercase block mb-4 font-sans">Our Mission</span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] font-headline tracking-tighter mb-8">
          Navigating the Global Horizon.
        </h1>
        <p className="text-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
          Founded in 1999, Ocean Cloud began with a simple vision: to make global logistics as seamless as a cloud-based application. Today, we are a leader in international shipping, combining physical scale with digital precision.
        </p>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative"
      >
        <div className="aspect-square rounded-full overflow-hidden shadow-2xl border-8 border-surface-container-lowest">
          <img 
            alt="Ocean Cloud Mission" 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=2000"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>
    </div>
  </section>
);

const Values = () => (
  <section className="px-8 md:px-12 py-24">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-primary mb-4">Our Core Values</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto">
          These principles guide every shipment we move and every relationship we build.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { icon: <Target size={32} />, title: "Precision", desc: "Every detail matters in global logistics." },
          { icon: <ShieldCheck size={32} />, title: "Integrity", desc: "Transparent operations and honest communication." },
          { icon: <Users size={32} />, title: "Collaboration", desc: "We are an extension of your team." },
          { icon: <Heart size={32} />, title: "Sustainability", desc: "Committed to reducing our maritime footprint." }
        ].map((value, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="text-center p-8 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors"
          >
            <div className="text-secondary mb-6 flex justify-center">{value.icon}</div>
            <h3 className="text-xl font-bold text-primary mb-4">{value.title}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">{value.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Team = () => (
  <section className="bg-primary text-on-primary px-8 md:px-12 py-24">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold font-headline mb-4">Leadership Team</h2>
        <p className="text-on-primary-container max-w-2xl mx-auto">
          Meet the experts behind Ocean Cloud's global success.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { name: "Sarah Chen", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" },
          { name: "Marcus Thorne", role: "COO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000" },
          { name: "Elena Rodriguez", role: "Head of Global Logistics", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=1000" }
        ].map((member, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-xl mb-6 relative">
              <img 
                alt={member.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src={member.img}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
            <p className="text-secondary-container font-medium uppercase tracking-widest text-xs">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AboutHero />
      <Values />
      <Team />
    </motion.div>
  );
}
