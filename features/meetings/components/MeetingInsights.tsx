"use client";

import { useState } from "react";
import { useCompletion } from "@ai-sdk/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MeetingInsightsProps {
  meetingId: string;
}

export function MeetingInsights({ meetingId }: MeetingInsightsProps) {
  const [hasGenerated, setHasGenerated] = useState(false);

  const { completion, isLoading, complete } = useCompletion({
    api: "/api/meetings/insights",
    body: { meetingId },
  });

  async function handleGenerate() {
    setHasGenerated(true);
    await complete("");
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>AI インサイト</CardTitle>
          <Button onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? "生成中..." : "インサイト生成"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {hasGenerated && completion ? (
          <div className="prose prose-sm max-w-none whitespace-pre-wrap">
            {completion}
          </div>
        ) : (
          <p className="text-muted-foreground">
            「インサイト生成」をクリックすると、AIが商談準備のポイントを提案します。
          </p>
        )}
      </CardContent>
    </Card>
  );
}
