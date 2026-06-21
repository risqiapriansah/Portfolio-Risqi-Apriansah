import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Download } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />

        {/* Download Buttons */}
        <div className="py-10 bg-slate-950">
          <div className="container mx-auto px-6 md:px-12 flex flex-wrap justify-center gap-4">
            <a
              href="https://drive.google.com/file/d/1tB_5UGqNKyDh7Z40Y29LWgGQlaQB7dUV/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition-colors"
            >
              <Download size={18} />
              Project Administration
            </a>
            <a
              href="https://drive.google.com/file/d/1Kl5L5VWjYKZDjtRDpn8t1PiGCYpv5d7R/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-700 text-slate-100 font-semibold hover:bg-slate-800 hover:border-slate-600 transition-colors"
            >
              <Download size={18} />
              Project Creative
            </a>
          </div>
        </div>

        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
