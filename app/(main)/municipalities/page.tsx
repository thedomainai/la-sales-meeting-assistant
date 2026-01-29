import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MunicipalityCard, MunicipalityForm } from "@/features/municipalities";
import { getMunicipalities } from "@/features/municipalities/actions";

export default async function MunicipalitiesPage() {
  const { data: municipalities, error } = await getMunicipalities();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b bg-white dark:bg-zinc-900">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">← 戻る</Button>
            </Link>
            <h1 className="text-xl font-bold">自治体管理</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold mb-4">新規登録</h2>
            <MunicipalityForm />
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">登録済み自治体</h2>
            {error ? (
              <p className="text-red-500">{error}</p>
            ) : municipalities && municipalities.length > 0 ? (
              <div className="space-y-4">
                {municipalities.map((municipality) => (
                  <MunicipalityCard key={municipality.id} municipality={municipality} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">まだ自治体が登録されていません。</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
