// Submits published sitemap URLs to IndexNow. The key is the public file at /{key}.txt;
// this script needs no secrets. Run after a production deploy (GitHub Actions on main).
// Local and pull-request builds do not ping unless INDEXNOW_PING=1.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { INDEXNOW_HOST, INDEXNOW_KEY, INDEXNOW_KEY_PATH } from "../lib/indexnow.ts";

const ORIGIN = `https://${INDEXNOW_HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const ROOT = fileURLToPath(new URL("..", import.meta.url));

function fail(message) {
  console.error(`indexnow: ${message}`);
  process.exit(1);
}

function locsFrom(xml) {
  return [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
}

export function indexNowPayload(root = "out") {
  const keyFile = join(root, `${INDEXNOW_KEY}.txt`);
  if (!existsSync(keyFile)) {
    throw new Error(`missing ${keyFile}`);
  }
  const keyBody = readFileSync(keyFile, "utf8").trim();
  if (keyBody !== INDEXNOW_KEY) {
    throw new Error(`${keyFile} does not contain the IndexNow key`);
  }
  const files = ["sitemap-scenes.xml", "sitemap-categories.xml", "sitemap-drinks.xml"];
  const urls = [];
  for (const file of files) {
    const path = join(root, file);
    if (!existsSync(path)) {
      throw new Error(`missing ${path}`);
    }
    urls.push(...locsFrom(readFileSync(path, "utf8")));
  }
  const unique = [...new Set(urls)].filter((url) => url.startsWith(`${ORIGIN}/`));
  if (unique.length === 0) {
    throw new Error("no sitemap URLs to submit");
  }
  return {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${ORIGIN}${INDEXNOW_KEY_PATH}`,
    urlList: unique,
  };
}

export function selfTestIndexNow() {
  const keyFile = join(ROOT, "public", `${INDEXNOW_KEY}.txt`);
  if (!existsSync(keyFile) || readFileSync(keyFile, "utf8").trim() !== INDEXNOW_KEY) {
    throw new Error("public IndexNow key file is missing or does not match lib/indexnow.ts");
  }
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(INDEXNOW_KEY)) {
    throw new Error("IndexNow key is not 8–128 letters, digits, or hyphens");
  }
  if (INDEXNOW_KEY_PATH !== `/${INDEXNOW_KEY}.txt`) {
    throw new Error("IndexNow key path is not /{key}.txt");
  }
}

async function ping(payload) {
  const body = JSON.stringify(payload);
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body,
  });
  const text = await response.text();
  // IndexNow: 200 OK, 202 Accepted. 4xx is a real failure.
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`POST ${ENDPOINT} returned ${response.status}${text ? `: ${text.slice(0, 300)}` : ""}`);
  }
  return response.status;
}

function shouldPing(argv) {
  if (argv.includes("--dry-run")) {
    return false;
  }
  if (process.env.INDEXNOW_PING === "1" || argv.includes("--ping")) {
    return true;
  }
  return false;
}

function selfTestPayloadShape() {
  selfTestIndexNow();
  const sample = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${ORIGIN}${INDEXNOW_KEY_PATH}`,
    urlList: [`${ORIGIN}/`],
  };
  const encoded = JSON.stringify(sample);
  if (!encoded.includes(INDEXNOW_KEY) || !encoded.includes(ORIGIN)) {
    throw new Error("payload self-test failed");
  }
}

selfTestPayloadShape();

const argv = process.argv.slice(2);
const rootFlag = argv.find((arg) => arg.startsWith("--root="));
const root = rootFlag ? rootFlag.slice("--root=".length) : "out";

let payload;
try {
  payload = indexNowPayload(root);
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}

console.log(`indexnow: ${payload.urlList.length} urls, key ${INDEXNOW_KEY_PATH}`);

if (!shouldPing(argv)) {
  console.log("indexnow: skipping ping (set INDEXNOW_PING=1 or pass --ping after a production deploy)");
  process.exit(0);
}

try {
  const status = await ping(payload);
  console.log(`indexnow: ping accepted (${status})`);
} catch (error) {
  // A missed ping must not roll back a finished deploy.
  console.warn(`indexnow: ping failed (${error instanceof Error ? error.message : String(error)})`);
  process.exit(0);
}
