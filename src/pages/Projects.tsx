export default function Projects() {
  const projects = [
    { title: 'Lekki Substation Extension', cat: 'Power', img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80' },
    { title: 'Atlantic Bay Bridge Design', cat: 'Civil', img: 'https://images.unsplash.com/photo-1449156001931-82074ad7570c?auto=format&fit=crop&w=800&q=80' },
    { title: 'Offshore Platform Mtnce', cat: 'Oil & Gas', img: 'https://images.unsplash.com/photo-1544724569-5f546fa66075?auto=format&fit=crop&w=800&q=80' },
    { title: 'Industrial Brewery Line', cat: 'Mechanical', img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80' },
    { title: 'Kano Solar Farm', cat: 'Power', img: 'https://images.unsplash.com/photo-1509391366360-fe5bb6585828?auto=format&fit=crop&w=800&q=80' },
    { title: 'Rivers State Pipeline', cat: 'Oil & Gas', img: 'https://images.unsplash.com/photo-1535916733221-0810372dfca0?auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <div className="pt-20 bg-bg-light">
      <section className="bg-white py-32 px-10 relative accent-border">
        <div className="max-w-7xl mx-auto">
          <span className="text-brand-red label-caps mb-6 block">Portfolio</span>
          <h1 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter uppercase leading-[0.85]">Selected<br/><span className="text-brand-blue">Projects</span></h1>
          
          <div className="flex gap-4 flex-wrap mt-8">
             {['All', 'Mechanical', 'Electrical', 'Civil', 'Oil & Gas'].map((cat) => (
               <button key={cat} className="px-8 py-3 bg-brand-dark text-white font-black text-[10px] uppercase tracking-widest hover:bg-brand-blue transition-all">{cat}</button>
             ))}
          </div>
        </div>
      </section>

      <section className="section-padding max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
        {projects.map((p, i) => (
          <div key={i} className="group relative h-[450px] overflow-hidden bg-white">
             <img src={p.img} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
             <div className="absolute inset-0 bg-brand-dark/40 opacity-60 group-hover:opacity-20 transition-opacity"></div>
             <div className="absolute bottom-0 left-0 p-10 text-white w-full">
                <span className="text-brand-yellow label-caps mb-2 block">{p.cat}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter leading-tight">{p.title}</h3>
                <div className="h-1 w-0 group-hover:w-16 bg-white transition-all duration-300 mt-6"></div>
             </div>
          </div>
        ))}
      </section>
    </div>
  );
}
