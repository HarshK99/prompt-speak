import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export function LoadingState() {
  return (
    <Card className="p-12">
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" data-testid="icon-loading" />
        <div className="space-y-2">
          <h3 className="font-medium">Generating Your Framework</h3>
          <p className="text-sm text-muted-foreground">
            Creating a personalized speaking structure for your topic...
          </p>
        </div>
      </div>
    </Card>
  );
}
