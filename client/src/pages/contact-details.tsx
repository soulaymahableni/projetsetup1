import Header from "@/components/Header";
import { useRoute } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function ContactDetails() {
  const [, params] = useRoute("/contact/:id");
  const id = params?.id;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 flex flex-col items-center">
        <Card className="w-full max-w-md mt-10 border-primary/20">
          <CardContent className="pt-6 text-center">
            <h1 className="text-2xl font-bold mb-2">Contact Details</h1>
            <div className="text-6xl font-black text-primary/10 my-6">
              #{id}
            </div>
            <p className="text-lg font-medium">
              Viewing contact ID: <span className="text-primary">{id}</span>
            </p>
            
            <div className="mt-8">
              <Link href="/contact">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="h-4 w-4" /> Back to List
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
