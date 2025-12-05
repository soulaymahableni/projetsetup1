import Header from "@/components/Header";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Share2, Heart } from "lucide-react";

export default function Products() {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products/1')
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <Header />
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">Featured Product</h1>
            <p className="text-muted-foreground">Handpicked for you from our catalog</p>
          </div>
          <Badge variant="outline" className="px-3 py-1 border-primary/30 text-primary bg-primary/5">
            API Integration Demo
          </Badge>
        </div>
        
        {loading ? (
          <div className="grid md:grid-cols-2 gap-8 bg-white/50 rounded-3xl p-8">
             <Skeleton className="h-[400px] w-full rounded-2xl" />
             <div className="space-y-4 py-8">
               <Skeleton className="h-10 w-3/4" />
               <Skeleton className="h-6 w-1/4" />
               <Skeleton className="h-24 w-full" />
               <div className="flex gap-2 pt-4">
                 <Skeleton className="h-12 w-32" />
                 <Skeleton className="h-12 w-32" />
               </div>
             </div>
          </div>
        ) : product ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/80 dark:bg-black/40 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-2xl border border-white/20 overflow-hidden"
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="relative group overflow-hidden rounded-2xl bg-gray-100 dark:bg-white/5 aspect-square flex items-center justify-center">
                 <img 
                   src={product.thumbnail} 
                   alt={product.title} 
                   className="object-contain w-full h-full mix-blend-multiply dark:mix-blend-normal group-hover:scale-110 transition-transform duration-700 ease-out" 
                 />
                 <div className="absolute top-4 left-4">
                   <Badge className="bg-black/70 hover:bg-black/80 text-white border-0 backdrop-blur-md">
                     {product.category}
                   </Badge>
                 </div>
              </div>
              
              <div className="flex flex-col h-full justify-center space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                    <span className="uppercase tracking-wider">{product.brand}</span>
                    <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 text-foreground">{product.rating}</span>
                    </div>
                  </div>
                  <h2 className="text-4xl font-display font-bold leading-tight mb-4">{product.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {product.description}
                  </p>
                </div>
                
                <div className="flex items-end gap-4 border-t border-border pt-6">
                  <span className="text-4xl font-bold font-display">${product.price}</span>
                  <span className="text-lg text-muted-foreground line-through mb-2">
                    ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                  </span>
                  <span className="mb-2 text-sm font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded">
                    {product.discountPercentage}% OFF
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button size="lg" className="flex-1 rounded-full h-12 text-base shadow-lg shadow-primary/25 bg-primary hover:bg-primary/90">
                    <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-12 w-12 p-0 border-2">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-12 w-12 p-0 border-2">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
                
                <p className="text-xs text-muted-foreground text-center w-full pt-4">
                  Free shipping on all orders over $50
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="text-center p-12 bg-destructive/10 rounded-xl text-destructive">
            Failed to load product.
          </div>
        )}
      </div>
    </div>
  );
}
