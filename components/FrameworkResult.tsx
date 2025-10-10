// components/FrameworkResult.tsx
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Framework {
  name: string;
  structure: string[];
  openingLine: string;
  closingLine: string;
}

interface FrameworkResultProps {
  framework: Framework;
}

export function FrameworkResult({ framework }: FrameworkResultProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h2
            className="text-2xl font-bold text-blue-600"
            data-testid="text-framework-name"
          >
            {framework.name}
          </h2>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                Framework Structure
              </h3>
            </div>

            <ol className="space-y-3">
              {framework.structure.map((step, index) => (
                <li
                  key={index}
                  className="flex gap-3 items-start"
                  data-testid={`text-step-${index}`}
                >
                  <span
                    className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full 
                               bg-blue-600 text-white text-sm font-medium"
                  >
                    {index + 1}
                  </span>
                  <span className="flex-1 pt-0.5 font-mono text-sm">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-l-4 border-blue-600 pl-4 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-muted-foreground">
                Opening Line
              </h3>
            </div>
            <p
              className="italic text-foreground"
              data-testid="text-opening-line"
            >
              &quot;{framework.openingLine}&quot;
            </p>
          </div>

          <div className="border-l-4 border-blue-600 pl-4 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-muted-foreground">
                Closing Line
              </h3>
            </div>
            <p
              className="italic text-foreground"
              data-testid="text-closing-line"
            >
              &quot;{framework.closingLine}&quot;
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
