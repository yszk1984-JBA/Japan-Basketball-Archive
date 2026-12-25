// ビルドの前に、public/ に静的なファイルを書き出す（package.jsonの build / dev から実行）。
// サイトは全ページを事前生成して静的ファイルとして配信する（Cloudflare Workersの処理時間を使わない）。
// ページ以外の次のファイルも、ここでファイルとして作っておく。
// - sitemap.xml / robots.txt：内容は app/sitemap-data.ts・app/robots-data.ts で決める
// - search-index.json：サイト内検索の候補（検索ボックスが使われたときに読み込む）
// - compare-data.json：選手比較ページのデータ（比較ページを開いたときに読み込む）
// - _redirects：組織ページの旧URL（統合・改称前のURL）から新URLへの301転送
// これらは生成物なので git には含めない（site/.gitignore）。
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { organizations, organizationSlugAliases } from '../app/public-data';
import { buildRobots } from '../app/robots-data';
import { buildCompareData, buildSearchEntries } from '../app/search-index';
import { buildSitemap } from '../app/sitemap-data';

const publicDir = join(import.meta.dirname, '..', 'public');
mkdirSync(publicDir, { recursive: true });

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function toIsoDate(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : value;
}

function writeSitemap() {
  const entries = buildSitemap();
  const body = entries
    .map((entry) => {
      const lastmod = entry.lastModified ? `\n<lastmod>${escapeXml(toIsoDate(entry.lastModified))}</lastmod>` : '';
      return `<url>\n<loc>${escapeXml(entry.url)}</loc>${lastmod}\n</url>`;
    })
    .join('\n');
  writeFileSync(
    join(publicDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
  );
  return entries.length;
}

function writeRobots() {
  const robots = buildRobots();
  const rules = Array.isArray(robots.rules) ? robots.rules : [robots.rules];
  const lines: string[] = [];
  for (const rule of rules) {
    for (const agent of [rule.userAgent ?? '*'].flat()) lines.push(`User-Agent: ${agent}`);
    for (const allow of [rule.allow ?? []].flat()) lines.push(`Allow: ${allow}`);
    for (const disallow of [rule.disallow ?? []].flat()) lines.push(`Disallow: ${disallow}`);
    lines.push('');
  }
  for (const sitemap of [robots.sitemap ?? []].flat()) lines.push(`Sitemap: ${sitemap}`);
  writeFileSync(join(publicDir, 'robots.txt'), `${lines.join('\n')}\n`);
}

function writeRedirects() {
  const lines = Object.entries(organizationSlugAliases).flatMap(([alias, organizationId]) => {
    const organization = organizations.find((item) => item.id === organizationId);
    return organization && organization.slug !== alias
      ? [`/organizations/${alias} /organizations/${organization.slug} 301`]
      : [];
  });
  writeFileSync(join(publicDir, '_redirects'), `${lines.join('\n')}\n`);
  return lines.length;
}

const sitemapCount = writeSitemap();
writeRobots();
const searchEntries = buildSearchEntries();
writeFileSync(join(publicDir, 'search-index.json'), JSON.stringify(searchEntries));
const compareData = buildCompareData();
writeFileSync(join(publicDir, 'compare-data.json'), JSON.stringify(compareData));
const redirectCount = writeRedirects();

console.log(
  `[static-files] sitemap.xml ${sitemapCount}件, search-index.json ${searchEntries.length}件, compare-data.json ${compareData.length}件, _redirects ${redirectCount}件`,
);
