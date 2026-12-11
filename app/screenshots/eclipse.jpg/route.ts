import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { eclipseThumbnail, eclipseUrl } from "@/lib/constants/site";

// 1日ごとに撮り直す。その間は、撮った画像をそのまま返す
export const dynamic = "force-static";
export const revalidate = 86400;
export const maxDuration = 60;

// 手元のPCで使うブラウザの場所
const localBrowsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];

// 画面のないブラウザを起動する。Vercel では、関数の中で動く Chromium を使う
async function launchBrowser() {
  const { default: puppeteer } = await import("puppeteer-core");

  if (process.env.VERCEL) {
    const { default: chromium } = await import("@sparticuz/chromium");

    return puppeteer.launch({
      args: await puppeteer.defaultArgs({ args: chromium.args, headless: "shell" }),
      executablePath: await chromium.executablePath(),
      headless: "shell",
    });
  }

  const executablePath = localBrowsers.find((file) => existsSync(file));
  if (!executablePath) throw new Error("スクリーンショット用のブラウザが見つかりません");

  return puppeteer.launch({ executablePath, headless: true });
}

// ECLIPSE のTOPページを開いて、JPEG のスクリーンショットを撮る
async function capture() {
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: eclipseThumbnail.width, height: eclipseThumbnail.height });
    await page.goto(`${eclipseUrl}/ja`, { waitUntil: "networkidle2", timeout: 30000 });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return await page.screenshot({ type: "jpeg", quality: 82 });
  } finally {
    await browser.close();
  }
}

// 撮れなかったときに出す、保存済みの画像
function readFallback() {
  return readFile(path.join(process.cwd(), "public", eclipseThumbnail.fallback));
}

function jpeg(image: Uint8Array) {
  return new Response(Buffer.from(image), { headers: { "Content-Type": "image/jpeg" } });
}

// 作品「ECLIPSE」のサムネイル。TOPページの今のスクリーンショットを返す
export async function GET() {
  // 開発中は撮らずに、保存済みの画像を返す
  if (process.env.NODE_ENV === "development") return jpeg(await readFallback());

  try {
    return jpeg(await capture());
  } catch (error) {
    // 公開後の撮り直しで失敗したら、前回の画像を出し続ける
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;

    console.warn("スクリーンショットを撮れなかったため、保存済みの画像を使います", error);

    return jpeg(await readFallback());
  }
}
