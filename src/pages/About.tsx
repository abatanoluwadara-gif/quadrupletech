import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-20 bg-bg-light">
      {/* Hero */}
      <section className="bg-brand-dark text-white py-32 px-10 relative overflow-hidden accent-border border-brand-yellow">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-[200px] font-black leading-none select-none uppercase">STORY</div>
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="text-brand-yellow label-caps mb-6 block">Who We Are</span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.85]">Our Story & <span className="text-brand-blue">Vision</span></h1>
          <p className="text-xl text-white/50 max-w-2xl font-bold leading-relaxed">
            From industrial consultancy to a leading multi-disciplinary engineering firm. 
            We are built on integrity, technical rigor, and a commitment to African development.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-5xl font-black mb-4 tracking-tighter uppercase">Board of Directors</h2>
            <div className="w-16 h-1 bg-brand-red"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {[
              { name: 'Engr. Segun Adeyemi', role: 'Managing Director / CEO', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80' },
              { name: 'Dr. Amina Yusuf', role: 'Director of Civil Engineering', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
              { name: 'Engr. Emeka Nwosu', role: 'Head of Power & Energy', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' },
              { name: 'Sarah Peters', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
            ].map((m, i) => (
              <div key={i} className="group bg-white p-6">
                <div className="h-96 overflow-hidden mb-6 relative grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 border-[12px] border-transparent group-hover:border-brand-blue/20 transition-all"></div>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter">{m.name}</h3>
                <p className="label-caps text-gray-400 mt-2">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
