import {
  buildRanking,
  RANKING_META,
  type RankingKind,
} from './rankings/ranking-data';
import { rankingTitle } from './rankings/RankingPage';
import {
  buildExtraRanking,
  type ExtraRanking,
  type RankingLink,
} from './rankings/extra-rankings';
import { buildRouteRanking, ROUTE_PATH, ROUTE_TITLE } from './rankings/route-data';
import { buildOneClubRanking, ONE_CLUB_PATH, ONE_CLUB_TITLE } from './rankings/one-club-data';

// 組織ページ・選手ページに「関連ランキング」セクションを表示するための、表示専用の索引。
// - 既存の各ランキング集計関数（ranking-data.ts / extra-rankings.ts / route-data.ts /
//   one-club-data.ts）をそのまま呼び出して結果を読むだけで、集計ロジックには一切手を加えない。
// - 「実際にそのランキングに載っている（0人・圏外ではない）」ことを確認できた場合だけリンクする。
// - 組織ページ・選手ページは静的生成（generateStaticParams）で多数のページを生成するため、
//   呼び出しのたびに全ランキングを再集計しないよう、slugをキーにしたMapへ一度だけ集約する。

export type RelatedRanking = { readonly label: string; readonly href: string; readonly note?: string };

const BASE_RANKING_KINDS: readonly RankingKind[] = [
  'high-school',
  'university',
  'premier-high-school',
  'premier-university',
  'bone-high-school',
  'bone-university',
];

function slugFromHref(prefix: '/organizations/' | '/players/', href: string | undefined): string | undefined {
  return href?.startsWith(prefix) ? href.slice(prefix.length) : undefined;
}

function pushTo(index: Map<string, RelatedRanking[]>, slug: string | undefined, ranking: RelatedRanking): void {
  if (!slug) return;
  index.set(slug, [...(index.get(slug) ?? []), ranking]);
}

// club-high-school-alumni・high-school-to-pro共通：name/subに現れる組織（クラブ・学校）を拾う。
function addOrgEntriesFromLink(
  index: Map<string, RelatedRanking[]>,
  link: RankingLink | undefined,
  ranking: RelatedRanking,
): void {
  pushTo(index, slugFromHref('/organizations/', link?.href), ranking);
}

// 選手が載っている行のitems（選手へのリンク）を拾う。
function addPlayerEntriesFromItems(
  index: Map<string, RelatedRanking[]>,
  items: readonly RankingLink[],
  rankingFor: (item: RankingLink) => RelatedRanking,
): void {
  for (const item of items) {
    pushTo(index, slugFromHref('/players/', item.href), rankingFor(item));
  }
}

type Indexes = { readonly organizations: Map<string, RelatedRanking[]>; readonly players: Map<string, RelatedRanking[]> };

function buildIndexes(): Indexes {
  const organizations = new Map<string, RelatedRanking[]>();
  const players = new Map<string, RelatedRanking[]>();

  // 1. 出身校ランキング（高校・大学／B.PREMIER・B.ONE別、計6種）。組織ページ用。
  //    選手個人はここには載らない（学校単位の集計のため）。
  for (const kind of BASE_RANKING_KINDS) {
    for (const row of buildRanking(kind)) {
      pushTo(organizations, row.slug, {
        label: rankingTitle(kind),
        href: RANKING_META[kind].path,
        note: `${row.rank}位（現役${row.active}人）`,
      });
    }
  }

  // 2. B.LEAGUE開幕から同じクラブ一筋。組織ページ（クラブ）・選手ページ両方。
  for (const row of buildOneClubRanking()) {
    pushTo(organizations, row.clubSlug, {
      label: ONE_CLUB_TITLE,
      href: ONE_CLUB_PATH,
      note: `${row.rank}位（${row.players.length}人）`,
    });
    for (const player of row.players) {
      pushTo(players, player.slug, { label: ONE_CLUB_TITLE, href: ONE_CLUB_PATH, note: row.clubName });
    }
  }

  // 3. 高校→大学の進学ルート。組織ページ（高校・大学）・選手ページ両方。
  for (const row of buildRouteRanking()) {
    const note = `${row.highSchool.name}→${row.university.name}`;
    pushTo(organizations, row.highSchool.slug, { label: ROUTE_TITLE, href: ROUTE_PATH, note });
    pushTo(organizations, row.university.slug, { label: ROUTE_TITLE, href: ROUTE_PATH, note });
    for (const player of row.players) {
      pushTo(players, player.slug, { label: ROUTE_TITLE, href: ROUTE_PATH, note });
    }
  }

  // 4〜8. 追加ランキング5種（extra-rankings.ts）。row.name / row.sub は組織またはプレーンな
  //       ラベル、row.itemsは通常選手（oldest-activeのみクラブ）。hrefの有無・プレフィックスで
  //       組織／選手どちらのリンクかを判別する。
  const alumni: ExtraRanking = buildExtraRanking('club-high-school-alumni');
  for (const row of alumni.rows) {
    const ranking = (note: string): RelatedRanking => ({ label: alumni.title, href: alumni.path, note });
    addOrgEntriesFromLink(organizations, row.name, ranking(`${row.rank}位（${row.sub?.label}出身${row.count}人）`));
    addOrgEntriesFromLink(organizations, row.sub, ranking(`${row.rank}位（${row.name.label}に${row.count}人）`));
    addPlayerEntriesFromItems(players, row.items, () => ranking(`${row.name.label}×${row.sub?.label}`));
  }

  const toPro: ExtraRanking = buildExtraRanking('high-school-to-pro');
  for (const row of toPro.rows) {
    const ranking: RelatedRanking = { label: toPro.title, href: toPro.path };
    addOrgEntriesFromLink(organizations, row.name, ranking);
    addPlayerEntriesFromItems(players, row.items, () => ranking);
  }

  const generation: ExtraRanking = buildExtraRanking('generation');
  for (const row of generation.rows) {
    addPlayerEntriesFromItems(players, row.items, () => ({
      label: generation.title,
      href: generation.path,
      note: `${row.name.label}・${row.rank}位（${row.count}人）`,
    }));
  }

  const oldestActive: ExtraRanking = buildExtraRanking('oldest-active');
  for (const row of oldestActive.rows) {
    pushTo(players, slugFromHref('/players/', row.name.href), {
      label: oldestActive.title,
      href: oldestActive.path,
      note: `${row.rank}位（${row.count}歳）`,
    });
    // row.items[0] は現在の所属クラブ（組織）。クラブページ側から見た「最年長選手が所属」は
    // 個々の選手の属性であり、クラブ自体の順位ではないため、組織ページへはリンクしない。
  }

  const mostClubs: ExtraRanking = buildExtraRanking('most-clubs');
  for (const row of mostClubs.rows) {
    pushTo(players, slugFromHref('/players/', row.name.href), {
      label: mostClubs.title,
      href: mostClubs.path,
      note: `${row.rank}位（${row.count}クラブ）`,
    });
  }

  const juniorHigh: ExtraRanking = buildExtraRanking('junior-high');
  for (const row of juniorHigh.rows) {
    addOrgEntriesFromLink(
      organizations,
      row.name,
      { label: juniorHigh.title, href: juniorHigh.path, note: `${row.rank}位（${row.count}人）` },
    );
    addPlayerEntriesFromItems(players, row.items, () => ({
      label: juniorHigh.title,
      href: juniorHigh.path,
      note: `${row.name.label}・${row.rank}位`,
    }));
  }

  const prefectureHighSchool: ExtraRanking = buildExtraRanking('prefecture-high-school');
  for (const row of prefectureHighSchool.rows) {
    for (const item of row.items) {
      addOrgEntriesFromLink(organizations, item, {
        label: prefectureHighSchool.title,
        href: prefectureHighSchool.path,
        note: `${row.name.label}・${row.rank}位（${row.count}人）`,
      });
    }
  }

  const prefectureUniversity: ExtraRanking = buildExtraRanking('prefecture-university');
  for (const row of prefectureUniversity.rows) {
    for (const item of row.items) {
      addOrgEntriesFromLink(organizations, item, {
        label: prefectureUniversity.title,
        href: prefectureUniversity.path,
        note: `${row.name.label}・${row.rank}位（${row.count}人）`,
      });
    }
  }

  const starPlayersSchools: ExtraRanking = buildExtraRanking('star-players-schools');
  for (const row of starPlayersSchools.rows) {
    addOrgEntriesFromLink(
      organizations,
      row.name,
      { label: starPlayersSchools.title, href: starPlayersSchools.path, note: `${row.rank}位（${row.count}人）` },
    );
    addPlayerEntriesFromItems(players, row.items, () => ({
      label: starPlayersSchools.title,
      href: starPlayersSchools.path,
      note: `${row.name.label}・${row.rank}位`,
    }));
  }

  const overseas: ExtraRanking = buildExtraRanking('overseas');
  for (const row of overseas.rows) {
    addOrgEntriesFromLink(
      organizations,
      row.name,
      { label: overseas.title, href: overseas.path, note: `${row.rank}位（${row.count}人）` },
    );
    addPlayerEntriesFromItems(players, row.items, () => ({
      label: overseas.title,
      href: overseas.path,
      note: `${row.name.label}・${row.rank}位`,
    }));
  }

  return { organizations, players };
}

// buildIndexes()は全16ランキングを集計するため数十ms単位のコストがある。組織・選手ページは
// サイトで最もアクセスが多いページ種別のため、リクエストのたびに（あるいは初回アクセス時に
// 遅延評価で）計算すると、Cloudflare WorkersのリクエストごとのCPU時間上限に達する
//（2026-12、無料枠のCPU時間超過インシデントで発覚）。モジュール読み込み時（Workerの起動時）に
// 1回だけ計算することで、コストをリクエスト処理ではなくWorker起動側に寄せる。
const cache: Indexes = buildIndexes();

export function relatedRankingsForOrganization(slug: string | undefined): readonly RelatedRanking[] {
  if (!slug) return [];
  return cache.organizations.get(slug) ?? [];
}

export function relatedRankingsForPlayer(slug: string): readonly RelatedRanking[] {
  return cache.players.get(slug) ?? [];
}
