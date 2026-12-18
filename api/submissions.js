import { list } from "@vercel/blob";

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).send("Method not allowed\n");
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");

  if (req.method === "HEAD") {
    return res.status(200).end();
  }

  try {
    const allBlobs = [];
    let cursor;
    do {
      const page = await list({ prefix: "submissions/", cursor, limit: 1000 });
      allBlobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);

    allBlobs.sort((a, b) => a.pathname.localeCompare(b.pathname));

    const header = [
      "Tyne Desk — Demo Form Submissions",
      "==================================",
      `Total entries: ${allBlobs.length}`,
      ""
    ].join("\n");

    if (allBlobs.length === 0) {
      return res.status(200).send(`${header}\nNo submissions yet.\n`);
    }

    const lines = await Promise.all(
      allBlobs.map(async (blob) => {
        const resp = await fetch(blob.url, { cache: "no-store" });
        if (!resp.ok) return "";
        return (await resp.text()).trim();
      })
    );

    const body = lines.filter(Boolean).join("\n");
    return res.status(200).send(`${header}\n${body}\n`);
  } catch (err) {
    console.error("Failed to list submissions:", err);
    return res.status(500).send("Unable to load submissions right now.\n");
  }
}
