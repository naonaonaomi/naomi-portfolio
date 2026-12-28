// 作品「ECLIPSE」の詳細ページ

import type { Metadata } from "next";
import Works from "@/components/work/202612_eclipse/Works";
import { eclipsePath } from "@/lib/site";
import eclipse from "@/lib/content/202612_eclipse/eclipse";
import { pageMetadata } from "@/lib/metadata";

// 詳細ページの検索結果とSNS共有用の情報
export const metadata: Metadata = pageMetadata({ path: eclipsePath, title: eclipse.title });

export default function EclipsePage() {
  return <Works />;
}
