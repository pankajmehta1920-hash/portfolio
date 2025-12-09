import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Navbar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "HOME" },
    { href: "/projects", label: "PROJECTS" },
    { href: "/about", label: "ABOUT" },
    { href: "/contact", label: "CONTACT" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-primary/20 bg-black/50">
      <Link href="/">
        {/* wouter's Link clones the child and adds href/onClick. We use a span or div to avoid nested anchors if Link renders one, 
            but usually Link expects a generic clickable or an anchor. 
            Safe bet: just style the Link if possible, or use a span inside. 
            Actually, best practice with wouter is <Link href="/"><a className="..."></a></Link> IF Link doesn't render an anchor itself.
            If Link DOES render an anchor, then we get <a><a></a></a>.
            In wouter v3, Link renders an anchor.
        */}
        <div className="text-2xl font-display font-bold text-white hover:text-primary transition-colors tracking-tighter cursor-pointer">
          PM<span className="text-primary">.DEV</span>
        </div>
      </Link>

      <div className="hidden md:flex gap-8">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            <div className="relative group cursor-pointer">
              <span
                className={`font-mono text-sm tracking-widest hover:text-primary transition-colors ${
                  location === link.href ? "text-primary" : "text-gray-400"
                }`}
              >
                {link.label}
              </span>
              {location === link.href && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary shadow-[0_0_10px_var(--color-primary)]"
                />
              )}
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile Menu Button (Simple implementation for now) */}
      <div className="md:hidden text-primary font-mono text-xs border border-primary px-2 py-1">
        MENU
      </div>
    </nav>
  );
}
