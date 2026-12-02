import { createClient } from "@supabase/supabase-js";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2]?.replace(/\/$/, "");
if (!dir) throw new Error("usage: bun --env-file=<env> scripts/upsert-post.ts content/blog/<slug>");
const slug = dir.split("/").pop()!;
const url = process.env.SUPABASE_URL!;
const client = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const types: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", mp4: "video/mp4" };
const langs = ["en", "ptBR"];
const required = ["title", "description", "date", "tag"];
const media = (p?: string) =>
  p ? `${url}/storage/v1/object/public/blog/${p.startsWith("/blog/") ? p.slice(6) : `${slug}/${p}`}` : null;
const names = readdirSync(dir).filter((n) => !n.startsWith("."));

const rows = names
  .filter((n) => n.endsWith(".md"))
  .map((name) => {
    const lang = name.replace(/\.md$/, "");
    if (!langs.includes(lang)) throw new Error(`${name}: file name must be one of ${langs.join(", ")} + .md`);
    const m = readFileSync(join(dir, name), "utf8").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) throw new Error(`bad frontmatter: ${name}`);
    const f = Object.fromEntries(
      m[1]
        .split("\n")
        .filter((line) => line.includes(":"))
        .map((line) => {
          const i = line.indexOf(":");
          return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
        }),
    );
    const missing = required.filter((k) => !f[k]);
    if (missing.length) throw new Error(`${name}: missing ${missing.join(", ")}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) throw new Error(`${name}: date must be YYYY-MM-DD`);
    return {
      slug, lang, title: f.title, description: f.description, published_at: f.date, tag: f.tag,
      image: media(f.image), cover: media(f.cover), video: media(f.video), linkedin: f.linkedin || null, body_md: m[2],
    };
  });
if (!rows.length) throw new Error(`no en.md or ptBR.md in ${dir}`);

for (const name of names.filter((n) => !n.endsWith(".md"))) {
  const type = types[name.split(".").pop()!.toLowerCase()];
  if (!type) throw new Error(`unsupported media type: ${name}`);
  const { error } = await client.storage.from("blog").upload(`${slug}/${name}`, readFileSync(join(dir, name)), {
    upsert: true,
    contentType: type,
  });
  if (error) throw new Error(`upload ${name}: ${error.message}`);
}

const { error } = await client.schema("portfolio").from("posts").upsert(rows, { onConflict: "slug,lang" });
if (error) throw new Error(error.message);
console.log(slug, rows.map((r) => `${r.lang} ${r.published_at}`).join(", "));
