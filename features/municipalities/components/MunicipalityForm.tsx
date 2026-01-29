"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createMunicipality } from "../actions";

export function MunicipalityForm() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    setError(null);

    const result = await createMunicipality(formData);

    setIsPending(false);

    if (result.error) {
      setError(typeof result.error === "string" ? result.error : "Validation error");
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>新規自治体登録</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">自治体名</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prefecture">都道府県</Label>
              <Input id="prefecture" name="prefecture" required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="portalCount">ポータル数</Label>
              <Input id="portalCount" name="portalCount" type="number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="returnGiftCount">返礼品数</Label>
              <Input id="returnGiftCount" name="returnGiftCount" type="number" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="listedBusinessCount">掲載事業者数</Label>
              <Input id="listedBusinessCount" name="listedBusinessCount" type="number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="localBusinessCount">域内事業者数</Label>
              <Input id="localBusinessCount" name="localBusinessCount" type="number" />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? "登録中..." : "登録"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
