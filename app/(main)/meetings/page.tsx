import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MeetingCard } from "@/features/meetings";
import { getMeetings } from "@/features/meetings/actions";

export default async function MeetingsPage() {
  const { data: meetings, error } = await getMeetings();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b bg-white dark:bg-zinc-900">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">← 戻る</Button>
            </Link>
            <h1 className="text-xl font-bold">商談管理</h1>
          </div>
          <Link href="/meetings/new">
            <Button>新規商談作成</Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">商談一覧</h2>
          <p className="text-muted-foreground">
            予定されている商談と過去の商談を管理します
          </p>
        </div>

        {error ? (
          <p className="text-red-500">{error}</p>
        ) : meetings && meetings.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {meetings.map((meeting) => (
              <Link key={meeting.id} href={`/meetings/${meeting.id}`}>
                <MeetingCard meeting={meeting} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">まだ商談が登録されていません。</p>
            <Link href="/meetings/new">
              <Button>最初の商談を作成</Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
