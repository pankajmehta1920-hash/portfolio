import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "NEON_DASHBOARD",
    desc: "A futuristic analytics dashboard with real-time data visualization using Recharts and Framer Motion.",
    tags: ["React", "D3.js", "Tailwind"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "CYBER_COMMERCE",
    desc: "E-commerce platform with 3D product previews and WebGL interactions.",
    tags: ["Three.js", "Next.js", "Stripe"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "GLITCH_PORTFOLIO_V1",
    desc: "Experimental portfolio site exploring brutalist typography and heavy motion design.",
    tags: ["GSAP", "WebGL", "HTML5"],
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 }
};

export default function Projects() {
  return (
    <div className="min-h-screen pt-24 px-6 md:px-20 pb-20">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-12"
      >
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 text-white">
          SELECTED_<span className="text-primary">WORKS</span>
        </h2>
        <div className="h-1 w-20 bg-primary" />
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={item}>
            <Card className="bg-black/40 border-primary/20 backdrop-blur-md overflow-hidden group hover:border-primary transition-all duration-500 rounded-none h-full">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-display text-xl tracking-wider text-white group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="border-white/20 text-xs font-mono rounded-none text-gray-400">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-mono text-sm text-gray-400">
                  {project.desc}
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
