import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "content/blog";
const dirs = process.argv[2]
  ? [process.argv[2].replace(/\/$/, "")]
  : readdirSync(root)
      .filter((n) => !n.startsWith(".") && statSync(join(root, n)).isDirectory())
      .map((n) => join(root, n));
const url = process.env.SUPABASE_URL!;
const client = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const types: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", mp4: "video/mp4" };
const langs = ["en", "ptBR"];
const required = ["title", "description", "date", "tag"];

async function publish(dir: string) {
  const slug = dir.split("/").pop()!;
  const media = (p?: string) =>
    p ? `${url}/storage/v1/object/public/blog/${p.startsWith("/blog/") ? p.slice(6) : `${slug}/${p}`}` : null;
  const names = readdirSync(dir).filter((n) => !n.startsWith(".") && statSync(join(dir, n)).isFile());

  const rows = names
    .filter((n) => n.endsWith(".md"))
    .map((name) => {
      const lang = name.replace(/\.md$/, "");
      if (!langs.includes(lang)) throw new Error(`${slug}/${name}: file name must be one of ${langs.join(", ")} + .md`);
      const m = readFileSync(join(dir, name), "utf8").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!m) throw new Error(`bad frontmatter: ${slug}/${name}`);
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
      if (missing.length) throw new Error(`${slug}/${name}: missing ${missing.join(", ")}`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) throw new Error(`${slug}/${name}: date must be YYYY-MM-DD`);
      return {
        slug, lang, title: f.title, description: f.description, published_at: f.date, tag: f.tag,
        image: media(f.image), cover: media(f.cover), video: media(f.video), linkedin: f.linkedin || null, body_md: m[2],
      };
    });
  if (!rows.length) throw new Error(`no en.md or ptBR.md in ${dir}`);

  const listed = await client.storage.from("blog").list(slug, { limit: 1000 });
  if (listed.error) throw new Error(`list ${slug}: ${listed.error.message}`);
  const stored = new Map(listed.data.map((o) => [o.name, o.metadata?.eTag]));
  for (const name of names.filter((n) => !n.endsWith(".md"))) {
    const type = types[name.split(".").pop()!.toLowerCase()];
    if (!type) throw new Error(`unsupported media type: ${slug}/${name}`);
    const bytes = readFileSync(join(dir, name));
    if (stored.get(name) === `"${createHash("md5").update(bytes).digest("hex")}"`) continue;
    const { error } = await client.storage.from("blog").upload(`${slug}/${name}`, bytes, { upsert: true, contentType: type });
    if (error) throw new Error(`upload ${slug}/${name}: ${error.message}`);
  }

  const { error } = await client.schema("portfolio").from("posts").upsert(rows, { onConflict: "slug,lang" });
  if (error) throw new Error(`${slug}: ${error.message}`);
  console.log(slug, rows.map((r) => `${r.lang} ${r.published_at}`).join(", "));
}

const failed: string[] = [];
for (const dir of dirs) {
  try {
    await publish(dir);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    failed.push(dir);
  }
}
if (failed.length) {
  console.error(`failed: ${failed.join(", ")}`);
  process.exit(1);
}
