// どのページにも当てはまらないURLに出す404ページ

import type { Metadata } from "next";
import status from "@/lib/content/status";

// タブに出す名前
export const metadata: Metadata = {
  title: status.notFound.label,
};

export { default } from "@/components/status/NotFoundScreen";
