import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 md:px-20 relative z-10 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="font-mono text-primary tracking-widest mb-4 block text-sm md:text-base">
          // WELCOME_TO_THE_MAIN_FRAME
        </span>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black text-white leading-none mb-6 tracking-tighter">
          PANKAJ
          <br />
          <span className="glitch text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500" data-text="MEHTA">
            MEHTA
          </span>
        </h1>

        <p className="font-mono text-gray-400 max-w-xl text-sm md:text-base leading-relaxed mb-10 border-l-2 border-primary pl-4">
          &gt; Creative Developer / UI Engineer
          <br />
          &gt; Specializing in Next.js, React, & 3D Web
          <br />
          &gt; Crafting immersive digital experiences with a dark edge.
        </p>

        <div className="flex gap-4">
          <Link href="/projects">
            <Button 
              size="lg" 
              className="bg-primary text-black hover:bg-white hover:text-black font-mono font-bold rounded-none border-2 border-primary transition-all shadow-[0_0_20px_rgba(0,255,0,0.3)] hover:shadow-[0_0_40px_rgba(0,255,0,0.6)]"
            >
              VIEW_PROJECTS
            </Button>
          </Link>
          <Link href="/contact">
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white/10 hover:text-primary font-mono rounded-none"
            >
              CONTACT_ME
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 right-10 hidden md:block">
         <div className="w-40 h-40 border border-white/20 rounded-full flex items-center justify-center animate-spin-slow">
            <div className="w-32 h-32 border border-primary/30 rounded-full border-dashed" />
         </div>
      </div>
    </div>
  );
}
