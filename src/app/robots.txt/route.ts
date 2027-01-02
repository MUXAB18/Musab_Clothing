import { robotsText } from "@/lib/seo/robots";

export const dynamic = "force-dynamic";
export async function GET() {
  return new Response(await robotsText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
