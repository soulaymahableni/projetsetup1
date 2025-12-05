import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Child({ states }: { states: string[] }) {
  return (
    <Card className="mt-6 max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Child Component Data</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-2">
          Data passed from Parent (Home)
        </p>
        <ul className="list-disc pl-5 space-y-1">
          {states.map((state, index) => (
            <li key={index} className="font-medium">{state}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
