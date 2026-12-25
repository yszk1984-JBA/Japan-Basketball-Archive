import type { NextConfig } from 'next';

// 全ページをビルド時に事前生成し、静的ファイルとして配信する（Cloudflare Workersの処理時間を
// アクセスごとに使わないため。2026-12-25、無料プランのCPU時間上限の超過への対策）。
// ページ以外の静的ファイル（sitemap.xml・robots.txt・検索候補など）は scripts/build-static-files.ts で作る。
const nextConfig: NextConfig = { output: 'export' };

export default nextConfig;
