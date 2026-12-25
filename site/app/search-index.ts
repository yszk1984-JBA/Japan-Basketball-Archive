import { getOrganizationPlayers, getPrimaryCareer, organizationSlugFor, organizations, players } from './public-data';
import type { TopSearchEntry } from './TopSearch';

// サイト内検索の候補（選手・組織）。/search-index.json として1つのファイルに書き出し、
// 検索ボックスが使われたときにだけ読み込む（全ページに埋め込むとページが数百KB重くなるため）。
export function buildSearchEntries(): TopSearchEntry[] {
  return [
    ...players.map((player) => ({
      kind: 'player' as const,
      name: player.name,
      href: `/players/${player.slug}`,
      meta: getPrimaryCareer(player)?.organization ?? '',
      // 英字表記（JBA公式メンバー表などの英語表記）が確認できている選手は、ローマ字検索にも対応させる。
      altName: player.facts.find((fact) => fact.label === '英字表記')?.value,
    })),
    ...organizations
      .map((organization) => ({ organization, count: getOrganizationPlayers(organization.id).length }))
      .filter(({ count }) => count > 0)
      .map(({ organization, count }) => ({
        kind: 'organization' as const,
        name: organization.name,
        href: `/organizations/${organization.slug}`,
        meta: `在籍記録 ${count}人`,
      })),
  ];
}

// 選手比較ページ（/players/compare）用のデータ。比較ページはURLの ?slugs= で選手を選ぶため、
// ブラウザ側で組み立てる。/compare-data.json として書き出し、比較ページを開いたときにだけ読み込む。
export type CompareCareer = {
  readonly period: string;
  readonly organization?: string;
  readonly organizationSlug?: string;
  readonly detail: string;
  readonly status: string;
};

export type ComparePlayer = {
  readonly slug: string;
  readonly name: string;
  readonly dataStatus: string;
  readonly facts: Readonly<Record<string, string>>;
  readonly careers: readonly CompareCareer[];
};

export const COMPARE_FACT_LABELS = ['英字表記', '生年月日', '身長', '体重', 'ポジション'] as const;

export function buildCompareData(): ComparePlayer[] {
  return players.map((player) => ({
    slug: player.slug,
    name: player.name,
    dataStatus: player.dataStatus,
    facts: Object.fromEntries(
      COMPARE_FACT_LABELS.flatMap((label) => {
        const value = player.facts.find((fact) => fact.label === label)?.value;
        return value ? [[label, value]] : [];
      }),
    ),
    careers: player.careers.map((career) => ({
      period: career.period,
      ...(career.organization ? { organization: career.organization } : {}),
      ...(organizationSlugFor(career.organizationId) ? { organizationSlug: organizationSlugFor(career.organizationId) } : {}),
      detail: career.detail,
      status: career.status,
    })),
  }));
}
