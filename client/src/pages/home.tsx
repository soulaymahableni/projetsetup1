import Header from "@/components/Header";
import Child from "@/components/Child";
import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, LogIn, Mail } from "lucide-react";

export default function Home() {
  const [states] = useState(['Tozeur', 'Gafsa', 'Tunis']);
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16 pt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase mb-4 border border-primary/20">
            
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 bg-gradient-to-r from-primary via-purple-600 to-pink-500 bg-clip-text text-transparent drop-shadow-sm">
             welcome  <br/> 
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              A modern interpretation of the Angular & Next.js tutorial. 
              Exploring routing, components, properties, and API integrations with style.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                onClick={() => setLocation('/login')} 
                size="lg"
                className="rounded-full px-8 h-12 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all hover:-translate-y-1"
              >
                <LogIn className="mr-2 h-4 w-4" /> Login Demo
              </Button>
              
              <Button 
                onClick={() => setLocation('/contact')} 
                variant="outline"
                size="lg"
                className="rounded-full px-8 h-12 border-primary/20 text-primary hover:bg-primary/5 backdrop-blur-sm"
              >
                <Mail className="mr-2 h-4 w-4" /> Contact Demo
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-2xl mx-auto relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-pink-500 rounded-2xl blur opacity-20"></div>
          <div className="relative bg-white/80 dark:bg-black/80 backdrop-blur-xl rounded-xl border border-white/20 p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
              <h2 className="text-2xl font-display font-bold">Data Flow</h2>
              <span className="text-xs text-muted-foreground font-mono">src/components/Child.tsx</span>
            </div>
            <Child states={states} />
            
            <div className="mt-6 flex justify-end">
               <Button variant="ghost" className="text-muted-foreground hover:text-primary text-sm group" onClick={() => setLocation('/products')}>
                 Check out API Data <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
