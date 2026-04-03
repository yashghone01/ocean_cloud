import { motion } from "motion/react";
import { 
  Calendar, 
  Globe, 
  MapPin, 
  Phone, 
  ChevronDown, 
  Send 
} from "lucide-react";

const ContactHero = () => (
  <section className="px-8 md:px-12 py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center overflow-hidden max-w-7xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="md:col-span-7 z-10"
    >
      <span className="text-xs font-bold tracking-[0.2em] text-secondary uppercase block mb-4 font-sans">Contact Our Logistics Experts</span>
      <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] font-headline tracking-tighter mb-8">
        Get in Touch with Our Global Network
      </h1>
      <p className="text-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
        Ocean Cloud bridges the gap between continents. Whether you're scaling your supply chain or navigating complex customs, our regional heads are ready to assist.
      </p>
      <div className="flex gap-4">
        <button className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-md font-bold hover:shadow-lg transition-all flex items-center gap-2">
          <Calendar size={18} />
          Schedule a Consultation
        </button>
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
          alt="Ocean Cloud Team" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqOv32kiMFJf5f3aV0OZz40JRDW3UU53wTWTJV_yI626MdBHok62cohIUUtPOkqJq9JkaM4wcCqsCrME6qArRiuYInd8boO4gFQ9BdJiBU2dE71J2Hn1vJ7flftqiQw6F-ogzSPt2bEvCk8g-fOD2HrXEeOZ4s_4PS_Wd8ifPql2LWSqbCoaIgibgIs20JpyJodRQEjezlvz4-qIDw65s7yeHY84T8BihOVR6ZJ4L9jUOm2iZkx_r0Qk0mjO3x6W4D-w4lRccYQu8"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-xl shadow-editorial max-w-[240px] hidden md:block"
      >
        <div className="flex items-center gap-3 mb-2">
          <Globe size={16} className="text-secondary" />
          <span className="text-[10px] font-bold font-sans tracking-widest text-outline uppercase">Network Reach</span>
        </div>
        <p className="text-sm font-medium text-primary">24/7 Monitoring across 18 major international shipping hubs.</p>
      </motion.div>
    </motion.div>
  </section>
);

const InquirySection = () => (
  <section className="bg-surface-container-low px-8 md:px-12 py-24">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-3 bg-surface-container-lowest p-10 rounded-xl shadow-editorial"
      >
        <h2 className="text-3xl font-bold font-headline text-primary mb-8 tracking-tight">Inquiry Form</h2>
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-outline uppercase tracking-widest">Name</label>
              <input className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Full Name" type="text" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-outline uppercase tracking-widest">Email</label>
              <input className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="email@company.com" type="email" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-outline uppercase tracking-widest">Company Name</label>
              <input className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Your Organization" type="text" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-outline uppercase tracking-widest">Subject</label>
              <div className="relative">
                <select className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none">
                  <option>Ocean Freight Inquiry</option>
                  <option>Cloud Logistics Solutions</option>
                  <option>Customs & Compliance</option>
                  <option>Warehousing</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none" />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-outline uppercase tracking-widest">Message</label>
            <textarea className="w-full bg-surface-container-high border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none" placeholder="How can our global network help your business?" rows={5}></textarea>
          </div>
          <button className="w-full bg-primary text-on-primary py-4 rounded-md font-bold font-headline tracking-wide hover:bg-secondary transition-colors flex items-center justify-center gap-2">
            <Send size={18} />
            Send Inquiry
          </button>
        </form>
      </motion.div>

      <div className="lg:col-span-2 space-y-10">
        <div>
          <h2 className="text-3xl font-bold font-headline text-primary mb-8 tracking-tight">Our Offices</h2>
          <div className="space-y-8">
            {[
              { city: "New York", address: "1200 Avenue of the Americas, Suite 400\nNew York, NY 10020", phone: "+1 (212) 555-0198" },
              { city: "London", address: "30 St Mary Axe (The Gherkin), Level 15\nLondon EC3A 8EP, UK", phone: "+44 20 7946 0101" },
              { city: "Singapore", address: "10 Collyer Quay, #22-01 Ocean Financial Centre\nSingapore 049315", phone: "+65 6789 1234" }
            ].map((office, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group border-l-4 border-secondary-fixed pl-6 py-2 hover:bg-surface-container-high transition-colors rounded-r-lg"
              >
                <h3 className="text-xl font-bold text-primary mb-1">{office.city}</h3>
                <p className="text-on-surface-variant text-sm mb-2 whitespace-pre-line">{office.address}</p>
                <div className="flex items-center gap-2 text-secondary font-medium text-sm">
                  <Phone size={14} />
                  <span>{office.phone}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-xl overflow-hidden shadow-editorial bg-surface-container-lowest"
        >
          <div className="h-64 relative bg-surface-container-high">
            <img 
              className="w-full h-full object-cover grayscale brightness-75 contrast-125" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrppd0XAdt0j7py48T5V600qpzFTMZaMavkgBI0duJ4vqV1XRd-o6H_KoNtJTkHWKjTARJSvwyORyLBP76LWFDv8cc7nFeK-vSNR_6nMGfW3Gai-Vgdnb7tiKeb5vT0o5J40Fdq3M7LyrqLJlf34KgAEhLChjc06_MVgy15KTzj83m_xogbgyejtJXadLyQrU__oPopPmhJo6x8RYeAm7B6aDfkWZBUl68jNHiOU0czmajzEcftVacC2zndJjq8m_e_tccy-tjPt4"
              alt="Map"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="bg-primary text-on-primary p-3 rounded-full shadow-lg pulse-animation">
                <MapPin size={24} />
              </div>
              <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded mt-2 uppercase tracking-tighter">HQ</span>
            </div>
          </div>
          <div className="p-6">
            <p className="text-[10px] font-bold text-outline uppercase tracking-widest mb-1">Main Headquarters</p>
            <p className="text-sm font-semibold text-primary">Ocean Financial District, Manhattan</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <ContactHero />
      <InquirySection />
    </motion.div>
  );
}
