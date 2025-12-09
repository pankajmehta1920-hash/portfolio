import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen pt-24 px-6 md:px-20 pb-20 flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto w-full"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            INITIATE_<span className="text-primary">PROTOCOL</span>
          </h2>
          <p className="font-mono text-gray-400">
            Have a project in mind? Let's build something chaotic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <Card className="bg-black/50 border-primary/20 p-8 rounded-none backdrop-blur-sm">
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-primary tracking-widest">USER_ID</label>
                <Input placeholder="Your Name" className="bg-white/5 border-white/10 text-white font-mono rounded-none focus-visible:ring-primary" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-mono text-primary tracking-widest">EMAIL_ADDRESS</label>
                <Input placeholder="name@example.com" type="email" className="bg-white/5 border-white/10 text-white font-mono rounded-none focus-visible:ring-primary" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-mono text-primary tracking-widest">TRANSMISSION</label>
                <Textarea placeholder="Your message here..." className="bg-white/5 border-white/10 text-white font-mono rounded-none min-h-[150px] focus-visible:ring-primary" />
              </div>

              <Button className="w-full bg-primary text-black hover:bg-white font-mono font-bold rounded-none transition-colors">
                SEND_DATA
              </Button>
            </form>
          </Card>

          <div className="flex flex-col justify-center space-y-8">
            <div className="p-6 border-l-2 border-primary bg-white/5">
              <h3 className="font-display text-2xl text-white mb-2">CONTACT_INFO</h3>
              <p className="font-mono text-gray-400 text-sm mb-6">
                Prefer direct communication? Signal me on these frequencies.
              </p>
              
              <div className="space-y-4">
                <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                  <div className="p-3 border border-white/20 group-hover:border-primary transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-sm">pankaj.mehta@example.com</span>
                </a>
                
                <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                  <div className="p-3 border border-white/20 group-hover:border-primary transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-sm">linkedin.com/in/pankajmehta</span>
                </a>

                <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                  <div className="p-3 border border-white/20 group-hover:border-primary transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-sm">github.com/pankajmehta</span>
                </a>

                <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                  <div className="p-3 border border-white/20 group-hover:border-primary transition-colors">
                    <Twitter className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-sm">@pankaj_dev</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
