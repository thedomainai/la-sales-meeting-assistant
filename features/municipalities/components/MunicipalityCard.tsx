import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Municipality } from "@/lib/db/schema";

interface MunicipalityCardProps {
  municipality: Municipality;
}

export function MunicipalityCard({ municipality }: MunicipalityCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{municipality.name}</CardTitle>
          <Badge variant="secondary">{municipality.prefecture}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-2 text-sm">
          {municipality.portalCount && (
            <>
              <dt className="text-muted-foreground">ポータル数</dt>
              <dd>{municipality.portalCount}</dd>
            </>
          )}
          {municipality.returnGiftCount && (
            <>
              <dt className="text-muted-foreground">返礼品数</dt>
              <dd>{municipality.returnGiftCount}</dd>
            </>
          )}
          {municipality.listedBusinessCount && (
            <>
              <dt className="text-muted-foreground">掲載事業者数</dt>
              <dd>{municipality.listedBusinessCount}</dd>
            </>
          )}
          {municipality.localBusinessCount && (
            <>
              <dt className="text-muted-foreground">域内事業者数</dt>
              <dd>{municipality.localBusinessCount}</dd>
            </>
          )}
        </dl>
        {municipality.majorReturnGifts && municipality.majorReturnGifts.length > 0 && (
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-2">主要返礼品</p>
            <div className="flex flex-wrap gap-1">
              {municipality.majorReturnGifts.map((gift, index) => (
                <Badge key={index} variant="outline">
                  {gift}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
