import { streamText } from "ai";
import { db } from "@/lib/db";
import { meetings, municipalities } from "@/lib/db/schema";
import { defaultModel } from "@/lib/ai/provider";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  const { meetingId } = await request.json();

  // Fetch meeting and municipality data
  const [meeting] = await db
    .select()
    .from(meetings)
    .where(eq(meetings.id, meetingId));

  if (!meeting || !meeting.municipalityId) {
    return new Response("Meeting not found", { status: 404 });
  }

  const [municipality] = await db
    .select()
    .from(municipalities)
    .where(eq(municipalities.id, meeting.municipalityId));

  if (!municipality) {
    return new Response("Municipality not found", { status: 404 });
  }

  const prompt = `
あなたはふるさと納税コンサルティングの営業担当者です。
以下の自治体情報を基に、一次商談の事前準備として重要なポイントと話の進め方を提案してください。

## 自治体情報
- 名前: ${municipality.name}
- 都道府県: ${municipality.prefecture}
- ポータル数: ${municipality.portalCount || "不明"}
- 返礼品数: ${municipality.returnGiftCount || "不明"}
- 主要返礼品: ${municipality.majorReturnGifts?.join(", ") || "不明"}
- 掲載事業者数: ${municipality.listedBusinessCount || "不明"}
- 域内事業者数: ${municipality.localBusinessCount || "不明"}

## 出力形式
1. 商談のゴール設定
2. 確認すべき重要事項
3. 提案のポイント
4. 想定される質問と回答
`;

  const result = streamText({
    model: defaultModel,
    prompt,
  });

  return result.toTextStreamResponse();
}
