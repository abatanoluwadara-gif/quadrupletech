import { motion } from 'motion/react';
import { 
  Settings, 
  Zap, 
  Building2, 
  TrendingUp, 
  Users, 
  Award, 
  ChevronRight, 
  Quote,
  CheckCircle2,
  Factory,
  Droplets,
  HardHat,
  Boxes
} from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  return (
    <div className="overflow-hidden bg-bg-light">
      {/* 01 Hero Section */}
      <section className="relative h-screen grid grid-cols-12 border-b border-gray-200">
        <div className="col-span-12 lg:col-span-7 bg-white p-10 md:p-24 flex flex-col justify-center relative accent-border">
          <div className="absolute top-0 right-0 p-8 opacity-5 text-[150px] font-black leading-none select-none overflow-hidden uppercase">QT</div>
          
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="relative z-10">
            <motion.span variants={fadeIn} className="text-brand-red font-black text-sm tracking-[0.3em] uppercase mb-6 block">Lagos, Nigeria</motion.span>
            <motion.h1 
              variants={fadeIn}
              className="text-6xl md:text-8xl font-black leading-[0.85] mb-8 tracking-tighter uppercase"
            >
              ENGINEERING<br/>
              <span className="text-brand-blue">EXCELLENCE</span><br/>
              IN AFRICA
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-gray-500 text-xl max-w-md leading-relaxed mb-10 font-bold"
            >
              Delivering integrated mechanical, electrical, and civil engineering solutions for Oil, Gas, and Power sectors.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <Link to="/about" className="bg-brand-dark text-white px-10 py-5 font-black uppercase text-xs tracking-widest hover:bg-gray-800 transition-all">
                Our Story
              </Link>
              <Link to="/projects" className="border-2 border-brand-dark text-brand-dark px-10 py-5 font-black uppercase text-xs tracking-widest hover:bg-brand-dark hover:text-white transition-all">
                View Projects
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="hidden lg:block lg:col-span-5 relative overflow-hidden bg-brand-dark">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=1200&q=80" 
            alt="Engineering" 
            className="w-full h-full object-cover filter grayscale opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-blue/30 mix-blend-overlay"></div>
          <div className="absolute bottom-10 left-10 text-white/50 label-caps">
            Industrial Excellence • Since 2012
          </div>
        </div>
      </section>

      {/* 02 Stats Section */}
      <section className="section-padding grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { val: '150+', label: 'Projects Done', color: 'brand-red' },
          { val: '14', label: 'Years Exp.', color: 'brand-yellow' },
          { val: '32', label: 'Engineers', color: 'brand-blue' },
          { val: '0', label: 'LTI Record', color: 'brand-dark' },
        ].map((stat, i) => (
          <div key={i} className={`bg-white border border-gray-200 p-10 border-l-4 shadow-sm`} style={{ borderColor: `var(--color-${stat.color})` }}>
            <h3 className="text-5xl font-black mb-2 tracking-tighter">{stat.val}</h3>
            <p className="label-caps text-gray-400">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* 03 Services Grid */}
      <section className="section-padding bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
          <div>
            <span className="text-brand-yellow label-caps mb-4 block">Core Services</span>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase">Integrated<br/>Solutions</h2>
          </div>
          <Link to="/services" className="label-caps text-brand-blue hover:text-white border-b border-brand-blue pb-1">Full Service List →</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: '01', title: 'Mechanical', desc: 'Precision pipeline systems, industrial HVAC installations, and heavy machinery lifecycle maintenance.' },
            { id: '02', title: 'Electrical', desc: 'Industrial substation engineering, high-voltage distribution, and automated grid management.' },
            { id: '03', title: 'Civil/Struct.', desc: 'Specialized structural integrity testing, industrial foundation design, and project management.' },
          ].map((service, i) => (
            <div key={i} className="p-10 border border-white/10 hover:bg-brand-blue transition-all group relative overflow-hidden">
              <div className="absolute -right-4 -top-4 text-white/5 text-8xl font-black group-hover:text-white/10 transition-colors uppercase select-none">{service.title[0]}</div>
              <p className="text-brand-yellow font-black text-2xl mb-8">{service.id}</p>
              <h3 className="text-2xl font-black mb-6 uppercase tracking-tight">{service.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-10 font-medium">{service.desc}</p>
              <div className="w-10 h-10 flex items-center justify-center border border-white/20 group-hover:bg-white group-hover:text-brand-blue transition-all">→</div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 Industries */}
      <section className="section-padding bg-bg-light border-y border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="accent-border pl-10">
            <span className="text-brand-red label-caps mb-4 block">Sectors</span>
            <h2 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-none">Pioneering Progress Across Multiple Sectors</h2>
            <p className="text-gray-500 mb-12 leading-relaxed font-bold">
              We bring specialized technical expertise to critical industries that drive the Nigerian economy with safety and operational efficiency.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Oil & Gas', 'Power & Energy', 'Manufacturing', 'Infrastructure'].map((name, i) => (
                <div key={i} className="p-5 border border-gray-200 bg-white hover:bg-brand-blue hover:text-white transition-all label-caps cursor-default">
                  {name}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=400&q=80" alt="Industry" className="h-48 w-full object-cover filter grayscale" />
              <img src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=400&q=80" alt="Industry" className="h-64 w-full object-cover filter grayscale" />
            </div>
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80" alt="Industry" className="h-64 w-full object-cover filter grayscale" />
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80" alt="Industry" className="h-48 w-full object-cover filter grayscale" />
            </div>
          </div>
        </div>
      </section>

      {/* 05 Projects Showcase */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.8] mb-4">Selected<br/><span className="text-brand-blue">Projects</span></h2>
            <div className="w-16 h-1 bg-brand-red"></div>
          </div>
          <Link to="/projects" className="label-caps text-brand-dark hover:text-brand-blue">View Portfolio →</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Lekki Substation', cat: 'Power', img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80' },
            { title: 'Gas Terminal', cat: 'Oil & Gas', img: 'https://images.unsplash.com/photo-1544724569-5f546fa66075?auto=format&fit=crop&w=800&q=80' },
            { title: 'Eko Structural', cat: 'Civil', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
          ].map((p, i) => (
            <div key={i} className="group relative h-[500px] overflow-hidden border border-gray-200">
              <img src={p.img} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-brand-dark/40 opacity-60 group-hover:opacity-20 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                <span className="text-brand-yellow label-caps mb-2 block">{p.cat}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter">{p.title}</h3>
                <div className="h-1 w-0 group-hover:w-12 bg-white transition-all duration-300 mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 06 Why Us - Minimal Grid */}
      <section className="section-padding bg-brand-dark text-white border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="grid grid-cols-2 gap-px bg-white/10 p-px">
            {[
              { val: 'ISO 9001', label: 'Certified' },
              { val: '24/7', label: 'Support' },
              { val: 'ZERO', label: 'LTI Record' },
              { val: '10Y+', label: 'Experience' },
            ].map((item, i) => (
              <div key={i} className="bg-brand-dark p-12 flex flex-col items-center justify-center text-center">
                <h4 className="text-4xl font-black mb-2 text-brand-blue">{item.val}</h4>
                <p className="label-caps text-white/40">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="accent-border pl-12 border-brand-yellow">
            <h2 className="text-5xl font-black mb-10 tracking-tighter uppercase leading-none">Why Partner With QuadrupleTech?</h2>
            <div className="space-y-8 mb-12">
              {[
                'Global Standards, Local Expertise',
                'Multi-disciplinary Engineering Team',
                'Advanced Project Management'
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="w-2 h-2 bg-brand-yellow group-hover:scale-150 transition-transform"></div>
                  <span className="text-xl font-bold text-white/70 group-hover:text-white transition-colors">{text}</span>
                </div>
              ))}
            </div>
            <Link to="/contact" className="bg-brand-yellow text-brand-dark px-12 py-5 font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all inline-block">
              Work With Us
            </Link>
          </div>
        </div>
      </section>

      {/* 07 Testimonials - Minimalist Mono */}
      <section className="section-padding bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-brand-red label-caps mb-8 block font-black">Trusted by Industry Leaders</span>
          <div className="relative">
            <Quote className="absolute -top-12 -left-12 text-brand-blue/10" size={100} />
            <p className="text-2xl md:text-4xl font-black italic tracking-tighter leading-tight mb-12">
              "QuadrupleTech delivered our substation maintenance project ahead of schedule with zero safety incidents. Their technical depth is unmatched in the region."
            </p>
            <div>
              <h4 className="label-caps text-brand-dark mb-1">Olawale Adenuga</h4>
              <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-gray-400">Operations Manager, Shell Nigeria</p>
            </div>
          </div>
        </div>
      </section>

      {/* 08 CTA Section - Flat Hero Style */}
      <section className="bg-brand-blue text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 uppercase leading-[0.85]">Let's Build<br/>The Future</h2>
          <p className="text-xl text-white/70 mb-12 label-caps">Ready to start your next industrial project?</p>
          <Link to="/contact" className="bg-brand-dark text-white px-16 py-6 font-black uppercase text-sm tracking-[0.3em] hover:bg-gray-800 transition-all inline-block">
            Get a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
