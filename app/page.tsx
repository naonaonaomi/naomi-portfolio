// 作品とプロフィールを表示するトップページ

import type { Metadata } from "next";
import Profile from "@/components/profile/Profile";
import Works from "@/components/work/Works";
import { homePath } from "@/lib/constants/site";
import common from "@/lib/content/common";
import { pageMetadata } from "@/lib/utils/metadata";

// トップページの検索結果とSNS共有用の情報
export const metadata: Metadata = pageMetadata({ path: homePath });

export default function Home() {
  return (
    <>
      <h1 className="sr-only">{common.title}</h1>

      <Works />
      <Profile />
    </>
  );
}
