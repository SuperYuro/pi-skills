import { type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

export default function (pi: ExtensionAPI) {
  const SEARXNG_URL = process.env.SEARXNG_URL || "http://localhost:8080";

  pi.registerTool({
    name: "web_search",
    label: "Web Search (SearXNG)",
    description: "SearXNG メタ検索エンジンを使用して、最新の情報、事実、ニュース、または知らない情報を検索します。",
    parameters: Type.Object({
      query: Type.String({ description: "検索したいキーワードや文章" }),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        const url = new URL(`${SEARXNG_URL}/search`);
        url.searchParams.append("q", params.query);
        url.searchParams.append("format", "json");
        url.searchParams.append("language", "ja-JP");

        const response = await fetch(url.toString(), { signal });

        if (!response.ok) {
          return {
            content: [{ type: "text", text: `SearXNG Error: ${response.statusText}` }],
            details: {},
          };
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
          return {
            content: [{ type: "text", text: "検索結果が見つかりませんでした。" }],
            details: {},
          };
        }

        let resultText = "";
        const results = data.results.slice(0, 5);
        
        for (const result of results) {
          resultText += `タイトル: ${result.title}\n`;
          resultText += `URL: ${result.url}\n`;
          resultText += `内容: ${result.content}\n`;
          resultText += `--- \n`;
        }

        return {
          content: [{ type: "text", text: resultText }],
          details: { raw: data },
        };
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `検索に失敗しました: ${error.message}` }],
          details: {},
        };
      }
    },
  });
}
