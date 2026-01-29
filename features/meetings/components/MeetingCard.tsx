import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Meeting } from "@/lib/db/schema";

interface MeetingCardProps {
  meeting: Meeting;
}

export function MeetingCard({ meeting }: MeetingCardProps) {
  const statusColors: Record<string, "default" | "secondary" | "outline"> = {
    draft: "secondary",
    scheduled: "default",
    completed: "outline",
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{meeting.title}</CardTitle>
          <Badge variant={statusColors[meeting.status] || "default"}>
            {meeting.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {meeting.scheduledAt && (
          <p className="text-sm text-muted-foreground">
            予定日時: {new Date(meeting.scheduledAt).toLocaleString("ja-JP")}
          </p>
        )}
        {meeting.goals && meeting.goals.length > 0 && (
          <div className="mt-2">
            <p className="text-sm font-medium">ゴール:</p>
            <ul className="text-sm text-muted-foreground list-disc list-inside">
              {meeting.goals.map((goal, index) => (
                <li key={index}>{goal}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
