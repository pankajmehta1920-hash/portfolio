import { motion } from "framer-motion";

const skills = [
  { category: "FRONTEND", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"] },
  { category: "BACKEND", items: ["Node.js", "Express", "PostgreSQL", "Prisma", "Python"] },
  { category: "DESIGN", items: ["Figma", "Blender", "Adobe CC", "UI/UX Principles"] },
  { category: "TOOLS", items: ["Git", "Docker", "VS Code", "Linux", "Vercel"] },
];

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "University of Technology",
    year: "2020 - 2023",
    desc: "Focused on software engineering principles, data structures, and web development fundamentals."
  },
  {
    degree: "Full Stack Development Bootcamp",
    school: "Tech Academy",
    year: "2023",
    desc: "Intensive training in modern MERN stack development."
  }
];

export default function About() {
  return (
    <div className="min-h-screen pt-24 px-6 md:px-20 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* SKILLS SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-display font-bold mb-8 text-white border-b border-primary/30 pb-4 inline-block">
            // TECHNICAL_ARSENAL
          </h2>
          
          <div className="space-y-10">
            {skills.map((skillGroup, index) => (
              <div key={index}>
                <h3 className="text-primary font-mono text-xl mb-4 tracking-widest">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3 py-1 border border-white/20 bg-white/5 text-gray-300 font-mono text-sm hover:border-primary hover:text-primary hover:bg-primary/10 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* EDUCATION & EXPERIENCE */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-4xl font-display font-bold mb-8 text-white border-b border-secondary/30 pb-4 inline-block">
            // DATA_LOGS
          </h2>

          <div className="space-y-12">
            <div>
              <h3 className="text-secondary font-mono text-xl mb-6 tracking-widest">EDUCATION_HISTORY</h3>
              <div className="relative border-l border-white/10 ml-3 pl-8 space-y-10">
                {education.map((edu, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-black border-2 border-secondary" />
                    <h4 className="text-white font-display text-lg font-bold">{edu.degree}</h4>
                    <div className="text-secondary text-sm font-mono mb-2">{edu.school} | {edu.year}</div>
                    <p className="text-gray-400 font-mono text-sm leading-relaxed">{edu.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
               <h3 className="text-secondary font-mono text-xl mb-6 tracking-widest mt-12">STATUS</h3>
               <div className="p-6 border border-white/10 bg-white/5 font-mono text-sm text-gray-300">
                  <p>CURRENTLY_OPEN_FOR_WORK = <span className="text-primary">TRUE</span>;</p>
                  <p>LOCATION = "Remote / Worldwide";</p>
                  <p>MOOD = "Ready to code";</p>
               </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
