import { readFile } from "node:fs/promises";
import path from "node:path";

const SLUG_RE = /^[a-z0-9-]{1,60}$/;

function parseDate(v) {
  const m = /^(\d{4})(\d{2})(\d{2})/.exec(v.trim());
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

function busyRanges(ics) {
  const out = [];
  const unfolded = ics.replace(/\r?\n[ \t]/g, "");
  for (const block of unfolded.split("BEGIN:VEVENT").slice(1)) {
    const start = /DTSTART[^:]*:([^\r\n]+)/.exec(block);
    const end = /DTEND[^:]*:([^\r\n]+)/.exec(block);
    const s = start && parseDate(start[1]);
    const e = end && parseDate(end[1]);
    if (s && e) out.push([s, e]);
  }
  return out;
}

export default async function handler(req, res) {
  const slug = String(req.query.slug || "");
  if (!SLUG_RE.test(slug)) return res.status(400).json({ error: "bad slug" });

  let site;
  try {
    const file = path.join(process.cwd(), "sites", slug, "site.json");
    site = JSON.parse(await readFile(file, "utf8"));
  } catch {
    return res.status(404).json({ error: "not found" });
  }

  const feeds = Array.isArray(site.ical) ? site.ical : [];
  if (!feeds.length) return res.status(200).json({ demo: true, busy: [] });

  const busy = [];
  await Promise.all(
    feeds.map(async (url) => {
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(6000) });
        if (r.ok) busy.push(...busyRanges(await r.text()));
      } catch {}
    })
  );

  res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
  return res.status(200).json({ demo: false, busy });
}
