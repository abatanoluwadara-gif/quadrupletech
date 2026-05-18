import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20 bg-bg-light">
      <section className="bg-brand-blue text-white py-32 px-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
           <div>
              <span className="text-brand-yellow label-caps mb-6 block">Contact Us</span>
              <h1 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter uppercase leading-[0.85]">Get In <br/>Touch</h1>
              <p className="text-xl text-white/70 mb-12 font-bold max-w-md">
                Have a project in mind or need a technical consultation? We are ready to help.
              </p>
              <div className="space-y-12">
                 {[
                   { icon: MapPin, title: 'Our Office', content: 'Plot 12, Lekki Epe Expressway, Lagos, Nigeria.' },
                   { icon: Phone, title: 'Call Us', content: '+234 800 123 4567' },
                   { icon: Mail, title: 'Email Us', content: 'info@quadrupletechengineering.com' },
                 ].map((item, i) => (
                   <div key={i} className="flex items-start gap-8">
                      <div className="w-14 h-14 bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                         <item.icon size={24} />
                      </div>
                      <div>
                         <h4 className="label-caps text-white mb-2">{item.title}</h4>
                         <p className="text-white/60 font-bold">{item.content}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="bg-white p-10 md:p-16 text-brand-dark accent-border">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <label className="label-caps text-gray-400">Full Name</label>
                       <input type="text" className="w-full bg-bg-light border-2 border-gray-100 p-5 focus:border-brand-blue outline-hidden transition-all font-bold" placeholder="John Doe" />
                    </div>
                    <div className="space-y-3">
                       <label className="label-caps text-gray-400">Email Address</label>
                       <input type="email" className="w-full bg-bg-light border-2 border-gray-100 p-5 focus:border-brand-blue outline-hidden transition-all font-bold" placeholder="john@example.com" />
                    </div>
                 </div>
                 <div className="space-y-3">
                    <label className="label-caps text-gray-400">Service Needed</label>
                    <select className="w-full bg-bg-light border-2 border-gray-100 p-5 focus:border-brand-blue outline-hidden transition-all font-bold appearance-none">
                       <option>Mechanical Engineering</option>
                       <option>Electrical Installation</option>
                       <option>Civil/Structural Design</option>
                       <option>General Consultation</option>
                    </select>
                 </div>
                 <div className="space-y-3">
                    <label className="label-caps text-gray-400">Message</label>
                    <textarea className="w-full bg-bg-light border-2 border-gray-100 p-5 h-40 focus:border-brand-blue outline-hidden transition-all font-bold" placeholder="Include your project details..."></textarea>
                 </div>
                 <button type="submit" className="w-full bg-brand-dark text-white py-6 font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-gray-800 transition-all active:scale-95">
                    Send Message <Send size={18} />
                 </button>
              </form>
           </div>
        </div>
      </section>
    </div>
  );
}
