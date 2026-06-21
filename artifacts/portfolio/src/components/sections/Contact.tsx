import { motion } from "framer-motion";
import { Mail, MapPin, Linkedin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-100">
            Let's Build Something <span className="text-emerald-400">Great</span>
          </h2>
          <p className="text-slate-400 text-lg mb-12">
            For collaboration or inquiries, please contact and connect me through
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            <a
              href="mailto:risqi.smpnh@gmail.com"
              className="flex items-center gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800 transition-all group text-left"
            >
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0 group-hover:bg-emerald-500/10 transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-slate-500 font-medium mb-1">Email Me</div>
                <div className="text-slate-100 font-medium text-sm break-all">risqi.smpnh@gmail.com</div>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 text-left">
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-sm text-slate-500 font-medium mb-1">Location</div>
                <div className="text-slate-100 font-medium">Kendari, Indonesia</div>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/risqi-apriansah"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800 transition-all group text-left"
            >
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0 group-hover:bg-emerald-500/10 transition-colors">
                <Linkedin size={20} />
              </div>
              <div>
                <div className="text-sm text-slate-500 font-medium mb-1">LinkedIn</div>
                <div className="text-slate-100 font-medium">Risqi Apriansah</div>
              </div>
            </a>

            <a
              href="https://wa.me/6281245620754"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800 transition-all group text-left"
            >
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0 group-hover:bg-emerald-500/10 transition-colors">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-sm text-slate-500 font-medium mb-1">WhatsApp</div>
                <div className="text-slate-100 font-medium">+62 812 4562 0754</div>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
