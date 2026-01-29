import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b bg-white dark:bg-zinc-900">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">LA Sales Meeting Assistant</h1>
          <nav className="flex gap-4">
            <Link href="/municipalities">
              <Button variant="ghost">自治体</Button>
            </Link>
            <Link href="/meetings">
              <Button variant="ghost">商談</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">ダッシュボード</h2>
          <p className="text-muted-foreground">
            ふるさと納税コンサルティングの一次商談準備を自動化
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>自治体管理</CardTitle>
              <CardDescription>
                商談対象の自治体情報を管理します
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/municipalities">
                <Button className="w-full">自治体一覧へ</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>商談準備</CardTitle>
              <CardDescription>
                AIが商談の事前準備をサポートします
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/meetings">
                <Button className="w-full">商談一覧へ</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>クイックスタート</CardTitle>
              <CardDescription>
                新しい商談準備を開始します
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/meetings/new">
                <Button className="w-full" variant="secondary">
                  新規商談作成
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>一次商談チェックリスト</CardTitle>
              <CardDescription>
                商談前に確認すべき重要項目
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">ゴール設定</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>契約のご状況（次回契約更新時期、スケジュール）</li>
                    <li>ふるさと納税のご状況（寄付額拡大、自治体様負担、地域事業者貢献）</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">事前ヒアリング項目</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>寄付額の推移（5年変遷）</li>
                    <li>ポータル数、返礼品数、主要返礼品</li>
                    <li>掲載事業者様数、域内事業者様数</li>
                    <li>戦略（座組、返礼品強化軸）</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
