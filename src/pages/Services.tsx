export default function Services() {
  const sections = [
    { id: '01', title: 'Mechanical Engineering', desc: 'Precision industrial fabrication, advanced HVAC systems, and heavy plant maintenance services across Nigeria.', img: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=800&q=80' },
    { id: '02', title: 'Electrical Engineering', desc: 'Large-scale substation installations, automated grid management, and industrial power distribution solutions.', img: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80' },
    { id: '03', title: 'Civil/Structural', desc: 'Specialized industrial foundation design, structural integrity testing, and technical project management.', img: 'https://images.unsplash.com/photo-1503387762-592dcf6d946a?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="pt-20 bg-bg-light">
      <section className="bg-brand-dark text-white py-32 px-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-[200px] font-black leading-none select-none uppercase">CORE</div>
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="text-brand-yellow label-caps mb-6 block">Our Expertise</span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.85]">Engineering <span className="text-brand-blue">Solutions</span></h1>
          <p className="text-xl text-white/50 max-w-2xl font-bold leading-relaxed">
            We provide end-to-end technical services for high-complexity infrastructure and industrial projects.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-24 space-y-2 px-6 lg:px-24">
        {sections.map((s, i) => (
          <div key={i} id={s.title.toLowerCase().replace('/', '-')} className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-gray-200 border border-gray-200">
             <div className="lg:col-span-1 bg-brand-dark text-brand-yellow font-black text-2xl flex items-center justify-center p-8 uppercase">
                {s.id}
             </div>
             <div className="lg:col-span-5 bg-white p-12 flex flex-col justify-center">
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">{s.title}</h2>
                <p className="text-gray-500 font-bold leading-relaxed mb-10">{s.desc}</p>
                <div className="grid grid-cols-2 gap-4">
                   {['Technical Design', 'Procurement', 'Installation', 'Maintenance'].map((item) => (
                     <div key={item} className="label-caps text-[9px] text-brand-blue border border-brand-blue/20 p-3 text-center">
                        {item}
                     </div>
                   ))}
                </div>
             </div>
             <div className="lg:col-span-6 bg-white overflow-hidden p-12">
                <img src={s.img} alt={s.title} className="w-full h-[400px] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl" />
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
