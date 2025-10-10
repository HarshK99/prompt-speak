// pages/index.tsx
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TopicTypeSelector, type TopicType } from "@/components/TopicTypeSelector";
import { MoodSelector, type Mood } from "@/components/MoodSelector";
import { TopicInput } from "@/components/TopicInput";
import { FrameworkResult } from "@/components/FrameworkResult";
import { LoadingState } from "@/components/LoadingState";
import { Sparkles } from "lucide-react";
import axios from "axios";

export default function Home() {
  const [topicType, setTopicType] = useState<TopicType>("abstract");
  const [mood, setMood] = useState<Mood>("funny");
  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [framework, setFramework] = useState<{
    name: string;
    structure: string[];
    openingLine: string;
    closingLine: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

 const handleGenerate = async () => {
  if (!topic.trim()) return;
  setIsGenerating(true);
  setFramework(null);
  setError(null);


  try {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const res = await axios.post("/api/generate", { topic, mood, topicType });
  if (res.data?.ok && res.data?.result) {
    const r = res.data.result;
    setFramework({
      name: r.framework_name ?? r.name ?? "Framework",
      structure: r.structure ?? r.steps ?? [],
      openingLine: r.opening ?? r.openingLine ?? "",
      closingLine: r.closing ?? r.closingLine ?? "",
    });
  } else {
    // API responded but with ok: false
    const apiError = res.data?.error?.message ?? "No usable response from API.";
    setError(apiError);
  }
} catch (unknownErr: unknown) {
    // Narrow the error safely
    let apiError = "Unknown error";
    if (axios.isAxiosError(unknownErr)) {
      const axiosErr = unknownErr;
      apiError = (axiosErr.response?.data?.error?.message as string) ?? axiosErr.message ?? String(axiosErr);
    } else if (unknownErr instanceof Error) {
      apiError = unknownErr.message;
    } else if (typeof unknownErr === "string") {
      apiError = unknownErr;
    }
    setError(apiError);
  } finally {
  setIsGenerating(false);
}

};


  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold">Speaking Framework Generator</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold">
              Generate Your Perfect Speaking Framework
            </h2>
            <p className="text-muted-foreground text-lg">
              AI-powered tool to create structured frameworks with opening and closing lines for any impromptu topic
            </p>
          </div>

          <Card className="p-8">
            <div className="space-y-6">
              <TopicTypeSelector selected={topicType} onSelect={setTopicType} />
              <MoodSelector selected={mood} onSelect={setMood} />
              <TopicInput value={topic} onChange={setTopic} />

              <div className="flex justify-center pt-4">
                <Button
                  onClick={handleGenerate}
                  disabled={!topic.trim() || isGenerating}
                  className="w-full md:w-64 h-14 text-base font-semibold"
                  data-testid="button-generate"
                >
                  <Sparkles className="mr-2 h-3 w-3" />
                  {isGenerating ? "Generating…" : "Generate Framework"}
                </Button>
              </div>
            </div>
          </Card>

          {isGenerating && <LoadingState />}

          {error && <div className="text-center text-sm text-red-600">{error}</div>}

          {framework && !isGenerating && <FrameworkResult framework={framework} />}
        </div>
      </main>

      <footer className="border-t py-6 mt-16">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>AI-powered speaking framework generator for impromptu topics</p>
        </div>
      </footer>
    </div>
  );
}
