import { motion } from "motion/react";
import { Ship, Cloud, Globe, BarChart3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HomeHero = () => (
  <section className="px-8 md:px-12 py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center overflow-hidden max-w-7xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="md:col-span-7 z-10"
    >
      <span className="text-xs font-bold tracking-[0.2em] text-secondary uppercase block mb-4 font-sans">Global Logistics Redefined</span>
      <h1 className="text-5xl md:text-8xl font-extrabold text-primary leading-[1.1] font-headline tracking-tighter mb-8">
        The Horizon of Supply Chain.
      </h1>
      <p className="text-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
        Ocean Cloud combines the power of cloud-based tracking with the physical scale of global shipping. We don't just move cargo; we move your business forward.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link to="/contact" className="bg-primary text-on-primary px-10 py-5 rounded-md font-bold font-headline text-lg hover:bg-secondary transition-all shadow-2xl flex items-center gap-2">
          Get Started
          <ArrowRight size={20} />
        </Link>
        <Link to="/about" className="bg-surface-container-high text-primary px-10 py-5 rounded-md font-bold font-headline text-lg hover:bg-surface-container-highest transition-all">
          Learn More
        </Link>
      </div>
    </motion.div>
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="md:col-span-5 relative"
    >
      <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative">
        <img 
          alt="Ocean Cloud Logistics" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
      </div>
    </motion.div>
  </section>
);

const Services = () => (
  <section className="bg-surface-container-low px-8 md:px-12 py-24">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-primary mb-4">Our Core Solutions</h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto">
          We provide end-to-end logistics services tailored to the needs of modern enterprises.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <Ship size={32} />, title: "Ocean Freight", desc: "Global shipping routes with guaranteed space and competitive rates." },
          { icon: <Cloud size={32} />, title: "Cloud Tracking", desc: "Real-time visibility into your supply chain from any device, anywhere." },
          { icon: <Globe size={32} />, title: "Global Customs", desc: "Expert navigation of international regulations and compliance." }
        ].map((service, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-surface-container-lowest p-10 rounded-xl shadow-editorial hover:scale-[1.02] transition-transform"
          >
            <div className="text-secondary mb-6">{service.icon}</div>
            <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
            <p className="text-on-surface-variant leading-relaxed">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="px-8 md:px-12 py-24 bg-primary text-on-primary">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
      {[
        { label: "Containers Moved", value: "2.4M+" },
        { label: "Global Hubs", value: "18" },
        { label: "Client Satisfaction", value: "99.2%" },
        { label: "Years Experience", value: "25+" }
      ].map((stat, idx) => (
        <div key={idx}>
          <div className="text-4xl md:text-6xl font-extrabold font-headline mb-2 text-secondary-container">{stat.value}</div>
          <div className="text-xs font-bold tracking-widest uppercase text-on-primary-container">{stat.label}</div>
        </div>
      ))}
    </div>
  </section>
);

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <HomeHero />
      <Services />
      <Stats />
    </motion.div>
  );
}
