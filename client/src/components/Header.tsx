import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Header() {
  const [location] = useLocation();
  
  const links = [
    { href: "/", label: "Home" },
    { href: "/login", label: "Login" },
    { href: "/contact", label: "Contact" },
    { href: "/products", label: "Products" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/60 backdrop-blur-md dark:bg-black/40 dark:border-white/10 mb-8">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center text-white font-bold font-display">
            N
          </div>
          <span className="font-display font-bold text-xl tracking-tight">NgNext</span>
        </div>
        
        <nav className="flex items-center gap-1">
          {links.map((link) => {
            const isActive = location === link.href || (link.href !== "/" && location.startsWith(link.href));
            return (
              <Link key={link.href} href={link.href}>
                <div className={cn(
                  "relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}>
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
