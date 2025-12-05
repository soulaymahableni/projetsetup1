import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen pb-20">
      <Header />
      <div className="container mx-auto px-4 flex justify-center items-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="glass-panel border-0 overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-primary to-pink-500 w-full"></div>
            <CardHeader className="space-y-1 text-center pb-8">
              <CardTitle className="text-3xl font-display font-bold">Welcome back</CardTitle>
              <CardDescription>Enter your email to sign in to your account</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="m@example.com" className="pl-9 bg-white/50 dark:bg-black/20" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" className="pl-9 bg-white/50 dark:bg-black/20" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 h-11 rounded-lg font-medium text-base">
                Sign In
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                This is a visual demo. No authentication is actually performed.
              </p>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
