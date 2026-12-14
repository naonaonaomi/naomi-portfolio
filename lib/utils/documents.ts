// lib/documents の txt ファイルを読み込む

import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type WorkDocument = {
  name: string; // タブに出す名前。ファイル名から先頭の番号と .txt を除いたもの
  body: string; // ファイルの中身
};

// txt ファイルを置くフォルダ
const documentsDir = path.join(process.cwd(), "lib", "documents");

// フォルダ内の txt ファイルを、ファイル名の順に並べて返す
export function getWorkDocuments(): WorkDocument[] {
  return readdirSync(documentsDir)
    .filter((name) => name.endsWith(".txt"))
    .sort()
    .map((file) => ({
      name: file.replace(/^\d+_/, "").replace(/\.txt$/, ""),
      body: readFileSync(path.join(documentsDir, file), "utf8").trim(),
    }));
}
