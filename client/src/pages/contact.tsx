import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
  const contacts = [
    { id: 123, name: "Alice Johnson", role: "Product Manager", initials: "AJ" },
    { id: 456, name: "Bob Smith", role: "Lead Developer", initials: "BS" },
    { id: 789, name: "Carol White", role: "Designer", initials: "CW" },
  ];

  return (
    <div className="min-h-screen pb-20">
      <Header />
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-4">Get in Touch</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We'd love to hear from you. Choose a specific contact below or send us a general inquiry.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
           <Card className="glass-panel border-0 hover:-translate-y-1 transition-transform duration-300">
             <CardContent className="pt-6 flex flex-col items-center text-center">
               <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                 <Phone className="w-6 h-6" />
               </div>
               <h3 className="font-bold mb-1">Phone</h3>
               <p className="text-sm text-muted-foreground">+1 (555) 000-0000</p>
             </CardContent>
           </Card>
           <Card className="glass-panel border-0 hover:-translate-y-1 transition-transform duration-300">
             <CardContent className="pt-6 flex flex-col items-center text-center">
               <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-4">
                 <Mail className="w-6 h-6" />
               </div>
               <h3 className="font-bold mb-1">Email</h3>
               <p className="text-sm text-muted-foreground">hello@ngnext.demo</p>
             </CardContent>
           </Card>
           <Card className="glass-panel border-0 hover:-translate-y-1 transition-transform duration-300">
             <CardContent className="pt-6 flex flex-col items-center text-center">
               <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-4">
                 <MapPin className="w-6 h-6" />
               </div>
               <h3 className="font-bold mb-1">Office</h3>
               <p className="text-sm text-muted-foreground">123 Demo St, Cloud City</p>
             </CardContent>
           </Card>
        </div>
        
        <h2 className="text-2xl font-display font-bold mb-6 px-2">Team Directory</h2>
        <div className="grid gap-4">
          {contacts.map((contact, i) => (
            <motion.div 
              key={contact.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/contact/${contact.id}`}>
                <div className="group relative bg-white/60 dark:bg-white/5 hover:bg-white/90 border border-white/20 rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all shadow-sm hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-200 text-primary font-bold">
                        {contact.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{contact.name}</h3>
                      <p className="text-sm text-muted-foreground">{contact.role}</p>
                    </div>
                  </div>
                  <div className="pr-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="text-primary" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
