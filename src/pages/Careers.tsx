export default function Careers() {
  return (
    <div className="pt-20 bg-bg-light">
      <section className="bg-white py-32 px-10 border-b border-gray-200 relative">
        <div className="max-w-7xl mx-auto">
          <span className="text-brand-red label-caps mb-6 block">Careers</span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.85]">Build Your<break/><span className="text-brand-blue">Career</span></h1>
          <p className="text-xl text-gray-500 max-w-2xl font-bold leading-relaxed">
            Join a team of elite engineers and technical specialists shaping the future of African infrastructure.
          </p>
        </div>
      </section>

      <section className="section-padding max-w-7xl mx-auto">
         <div className="mb-16">
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">Open Opportunities</h2>
            <div className="w-16 h-1 bg-brand-yellow"></div>
         </div>
         <div className="grid grid-cols-1 gap-4">
            {[
              { title: 'Senior Structural Engineer', dept: 'Civil/Struct.', location: 'Lagos, NG' },
              { title: 'Project Manager (Energy)', dept: 'Power', location: 'Lagos, NG' },
              { title: 'Mechanical Technician', dept: 'Industrial', location: 'Port Harcourt, NG' },
              { title: 'Graduate Trainee Program', dept: 'All Depts', location: 'Lagos, NG' },
            ].map((job, i) => (
              <div key={i} className="group p-10 bg-white border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-8 hover:border-brand-blue hover:shadow-2xl transition-all cursor-pointer accent-border border-l-0 hover:border-l-4">
                 <div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter group-hover:text-brand-blue transition-colors">{job.title}</h3>
                    <div className="flex gap-6 mt-4">
                       <span className="label-caps text-gray-400">{job.dept}</span>
                       <span className="label-caps text-brand-yellow">•</span>
                       <span className="label-caps text-gray-400">{job.location}</span>
                    </div>
                 </div>
                 <button className="bg-brand-dark text-white px-12 py-5 font-black uppercase text-xs tracking-widest group-hover:bg-brand-blue transition-all">
                    Apply Now
                 </button>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
}
