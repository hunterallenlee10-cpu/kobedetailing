// The launch guard. A live build must not ship anything unconfirmed.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const DIRS = ["app", "components", "lib"];
const MARKERS = /DRAFT|TODO:\s*swap|lorem ipsum|\[(?:PLACEHOLDER|BOOKING LINK|TBD)\]/i;

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (/\.(tsx?|css|mdx?|json)$/.test(entry.name)) yield path;
  }
}

/** Every unconfirmed item in the source, as "file:line text". */
export function findUnconfirmed(root = process.cwd()) {
  const found = [];
  for (const dir of DIRS) {
    for (const file of files(join(root, dir))) {
      readFileSync(file, "utf8")
        .split("\n")
        .forEach((text, i) => {
          if (/DRAFT/.test(text) || (MARKERS.test(text) && !/DRAFT/i.test(text)))
            found.push({ file: file.slice(root.length + 1), line: i + 1, text: text.trim() });
        });
    }
  }
  return found;
}

export function assertLaunchReady() {
  const problems = findUnconfirmed().map((f) => `  ${f.file}:${f.line}  ${f.text}`);
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  if (!url) problems.push("  NEXT_PUBLIC_SITE_URL is not set");
  if (!problems.length) return;

  // For measuring live mode on this machine only. It is ignored on Vercel and for any public address.
  const localOnly = process.env.LOCAL_LIGHTHOUSE_ONLY_IGNORE_DRAFTS === "1";
  if (localOnly && !process.env.VERCEL && !process.env.CI && /^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(url)) {
    console.warn(`Launch guard: ${problems.length} unconfirmed items ignored for a local Lighthouse run. Do not deploy this build.`);
    return;
  }
  throw new Error(`Launch guard stopped this live build. Clear these first:\n${problems.join("\n")}\n`);
}
