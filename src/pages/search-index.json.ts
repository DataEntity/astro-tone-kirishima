import { excerpt, getPublishedWriting, writingPath } from "../lib/content";

const snippetLimit = 600;

function searchSnippet(body: string | undefined) {
  const text = excerpt(body ?? "", snippetLimit);
  return text.length > snippetLimit ? text.slice(0, snippetLimit) : text;
}

export async function GET() {
  const entries = await getPublishedWriting();
  return new Response(
    JSON.stringify(
      entries.map((entry) => ({
        url: writingPath(entry),
        title: entry.data.title,
        description: entry.data.description,
        tags: entry.data.tags,
        excerpt: searchSnippet(entry.body),
      })),
    ),
    { headers: { "Content-Type": "application/json; charset=utf-8" } },
  );
}
