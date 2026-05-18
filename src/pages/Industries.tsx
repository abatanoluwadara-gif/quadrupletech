export default function Industries() {
  const industries = [
    { title: 'Oil & Gas', desc: 'Upstream and downstream technical services, equipment maintenance, and facility engineering across Nigerian basins.', img: 'https://images.unsplash.com/photo-1544724569-5f546fa66075?auto=format&fit=crop&w=800&q=80' },
    { title: 'Power & Energy', desc: 'Critical grid infrastructure, renewable energy integration, and heavy-duty electrical installations for national development.', img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80' },
    { title: 'Manufacturing', desc: 'Factory automation, production line optimization, and mechanical system lifecycle management for industrial hubs.', img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="pt-20 bg-bg-light">
      <section className="bg-brand-dark text-white py-32 px-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-[200px] font-black leading-none select-none uppercase">INDUSTRIES</div>
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="text-brand-yellow label-caps mb-6 block">Sectors</span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.85]">Industries We <span className="text-brand-blue">Serve</span></h1>
          <p className="text-xl text-white/50 max-w-2xl font-bold leading-relaxed">
            Deep technical expertise tailored to the specific regulatory and operational requirements of critical industrial sectors.
          </p>
        </div>
      </section>

      <section className="section-padding max-w-7xl mx-auto space-y-1">
         {industries.map((ind, i) => (
           <div key={i} className={`flex flex-col lg:flex-row gap-px bg-gray-200 border border-gray-200 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 w-full bg-white p-8">
                 <img src={ind.img} alt={ind.title} className="h-[500px] w-full object-cover grayscale opacity-80" />
              </div>
              <div className="flex-1 bg-white p-12 lg:p-24 flex flex-col justify-center">
                 <h2 className="text-5xl font-black mb-8 uppercase tracking-tighter">{ind.title}</h2>
                 <p className="text-gray-500 font-bold text-lg leading-relaxed mb-12">{ind.desc}</p>
                 <button className="label-caps text-brand-blue flex items-center gap-4 group">
                    Sector Specs <div className="w-10 h-10 border-2 border-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all">→</div>
                 </button>
              </div>
           </div>
         ))}
      </section>
    </div>
  );
}
