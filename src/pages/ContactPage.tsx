import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ShieldCheck } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 rounded-lg text-brand-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Get in Touch
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 leading-tight">
              Let's Start Your <br />
              <span className="text-brand-500">Premium Journey</span>
            </h1>
            <p className="text-slate-500 mt-6 text-xl font-medium">
              Have questions about a specific model or need a custom quote? 
              Our automotive advisors are here to help you every step of the way.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-10">
            <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { 
                    icon: Phone, 
                    title: "Call Us", 
                    value: "+91 98765 43210", 
                    sub: "Mon-Sat, 9am - 8pm",
                    color: "bg-blue-50 text-blue-600"
                  },
                  { 
                    icon: Mail, 
                    title: "Email Us", 
                    value: "sales@drivedeals.in", 
                    sub: "Response within 2 hours",
                    color: "bg-purple-50 text-purple-600"
                  },
                  { 
                    icon: MapPin, 
                    title: "Showroom", 
                    value: "123 Luxury Hub, South Delhi", 
                    sub: "Get directions on maps",
                    color: "bg-green-50 text-green-600"
                  }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-6 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-white hover:shadow-xl transition-all">
                    <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
                      <item.icon size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{item.title}</p>
                      <p className="text-xl font-bold text-slate-900 mb-1">{item.value}</p>
                      <p className="text-sm font-medium text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              {...fadeInUp} 
              transition={{ delay: 0.2 }}
              className="p-10 bg-slate-900 rounded-[2.5rem] text-white overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/20 rounded-full blur-3xl" />
              <h4 className="text-2xl font-display font-bold mb-6">DriveDeals Promise</h4>
              <div className="space-y-4">
                {[
                  "Official Partnership with 25+ Brands",
                  "Direct Ownership Transfer Assistance",
                  "Certified Pre-Owned Certification",
                  "Transparent Service History"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-brand-500" />
                    <span className="text-sm font-bold text-slate-300">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <motion.div 
              {...fadeInUp} 
              transition={{ delay: 0.3 }}
              className="bg-white p-10 md:p-16 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50"
            >
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-8">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 00000 00000"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Inquiry Type</label>
                  <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900 appearance-none">
                    <option>Purchase Inquiry</option>
                    <option>Selling My Car</option>
                    <option>Test Drive Request</option>
                    <option>Service & Maintenance</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Your Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="How can we help you?"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-bold text-slate-900 resize-none"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-brand-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/30 flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  <Send size={20} />
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
