import { Link, NavLink, Outlet } from "react-router-dom";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/10 flex justify-between items-center px-8 md:px-12 py-4">
    <Link to="/" className="text-2xl font-extrabold tracking-tighter text-primary font-headline">Ocean Cloud</Link>
    <div className="hidden md:flex items-center gap-8">
      <NavLink 
        to="/" 
        className={({ isActive }) => 
          `font-headline font-bold tracking-tight transition-colors ${isActive ? "text-secondary border-b-2 border-secondary pb-1" : "text-on-surface-variant hover:text-primary"}`
        }
      >
        Home
      </NavLink>
      <NavLink 
        to="/about" 
        className={({ isActive }) => 
          `font-headline font-bold tracking-tight transition-colors ${isActive ? "text-secondary border-b-2 border-secondary pb-1" : "text-on-surface-variant hover:text-primary"}`
        }
      >
        About Us
      </NavLink>
      <NavLink 
        to="/testimonials" 
        className={({ isActive }) => 
          `font-headline font-bold tracking-tight transition-colors ${isActive ? "text-secondary border-b-2 border-secondary pb-1" : "text-on-surface-variant hover:text-primary"}`
        }
      >
        Testimonials
      </NavLink>
      <NavLink 
        to="/contact" 
        className={({ isActive }) => 
          `font-headline font-bold tracking-tight transition-colors ${isActive ? "text-secondary border-b-2 border-secondary pb-1" : "text-on-surface-variant hover:text-primary"}`
        }
      >
        Contact Us
      </NavLink>
    </div>
    <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-headline font-bold tracking-tight hover:bg-secondary transition-all duration-300">
      Get a Quote
    </button>
  </nav>
);

const CTA = () => (
  <section className="px-8 md:px-12 py-24 bg-primary-container text-on-primary overflow-hidden relative">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 -skew-x-12 translate-x-1/4"></div>
    <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-extrabold font-headline leading-tight tracking-tight"
      >
        Ready to streamline your global logistics?
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-on-primary-container text-lg max-w-2xl mx-auto"
      >
        Speak with our advisors to receive a tailored logistics audit and discover more efficient routes for your enterprise.
      </motion.p>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="pt-4"
      >
        <Link to="/contact" className="inline-block bg-on-primary text-primary px-10 py-5 rounded-md font-bold font-headline text-lg hover:bg-secondary-container transition-all shadow-2xl hover:scale-105 active:scale-95">
          Schedule Your Free Consultation
        </Link>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-surface-container-low border-t border-outline-variant/10 px-8 md:px-12 py-16">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="flex flex-col items-center md:items-start gap-4">
        <div className="text-2xl font-extrabold text-primary font-headline tracking-tighter">Ocean Cloud</div>
        <p className="text-sm text-on-surface-variant opacity-80">
          © 2024 Ocean Cloud Logistics. Navigating the Global Horizon.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
        {["Privacy Policy", "Terms of Service", "Global Network", "Careers"].map((link, idx) => (
          <a key={idx} className="text-sm font-medium text-on-surface-variant hover:text-secondary transition-colors flex items-center gap-1" href="#">
            {link}
            <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default function Layout() {
  return (
    <div className="min-h-screen selection:bg-secondary-container selection:text-on-secondary-container">
      <Navbar />
      <main className="pt-20">
        <Outlet />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
