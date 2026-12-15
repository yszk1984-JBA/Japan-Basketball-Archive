import {
  masterApprovals,
  masterOrganizationCurrentNames,
  masterOrganizationPrefectures,
  masterPlayers,
  masterPublication,
  masterSources,
} from './master-data';
import { candidatePlayers, candidateSources } from './candidate-data';
import { isSchoolName } from './organization-category';
import { ALL_STAR_2026 } from './all-star';
import { NATIONAL_TEAM_2026 } from './national-team';

export type DataStatus = 'master' | 'candidate';

export type PublicSource = {
  readonly id: string;
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
  readonly location: string;
  readonly accessedAt: string;
  readonly dataStatus: DataStatus;
};

export type PublicPlayer = {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly cardContext: string;
  readonly dataStatus: DataStatus;
  readonly approvalId: string | null;
  // 人物を最初に登録した承認とは別に、経歴を追加した承認（例：深掘りのApproval Sprint 008）。
  readonly enrichmentApprovalIds?: readonly string[];
  readonly facts: readonly {
    readonly label: string;
    readonly value: string;
    readonly context: string;
    readonly sourceIds: readonly string[];
  }[];
  readonly careers: readonly {
    readonly period: string;
    readonly organization: string | null;
    readonly organizationId?: string;
    // 年の数値（Master人物のみ。候補人物のデータには無い）。年表（ガントチャート）表示に使う。
    readonly startYear?: number | null;
    readonly endYear?: number | null;
    readonly detail: string;
    readonly status: string;
    readonly sourceIds: readonly string[];
  }[];
  readonly aliases: readonly {
    readonly period: string;
    readonly label: string;
    readonly value: string;
    readonly sourceIds: readonly string[];
  }[];
  // 人物ごとの出典内位置（共有される出典、例：順位表で他の選手の位置まで並ばないように）。Master人物のみ。
  readonly sourceLocations?: Readonly<Record<string, string>>;
};

export type OrganizationCurrentName = {
  readonly currentName: string;
  // 「現」（改称）または「統合後」（統合による新設校）。
  readonly label: string;
  readonly effectiveDate: string;
  readonly changeType: string;
  // この現在名を承認した日（サイトマップのlastmodに使う）。
  readonly approvedAt: string;
  readonly source: { readonly title: string; readonly publisher: string; readonly url: string };
};

export type PublicOrganization = {
  readonly id: string;
  readonly slug: string;
  // 資料に書かれた当時の名称（Masterのorganization.csv）。
  readonly name: string;
  // 改称・統合した学校の現在の名称（Masterの付随データ。該当しない組織はundefined）。
  readonly currentName?: OrganizationCurrentName;
  // 所在都道府県（Masterの付随データ。出典つき。未登録の組織はundefined）。
  readonly prefecture?: { readonly name: string; readonly sourceId: string };
};

export const players: readonly PublicPlayer[] = [
  ...(masterPlayers as unknown as readonly PublicPlayer[]),
  ...(candidatePlayers as unknown as readonly PublicPlayer[]),
];

const masterSourceIds = new Set<string>(masterSources.map((source) => source.id));
export const sources: readonly PublicSource[] = [
  ...(masterSources as unknown as readonly PublicSource[]),
  ...(candidateSources as unknown as readonly PublicSource[]).filter((source) => !masterSourceIds.has(source.id)),
];

// トップページ「注目選手」の選定方針（2026-10-08、Yuichiと検討の上「ハイブリッド方式」で決定）。
// 固定枠：海外（NBA等）経歴の出典が確認できている、知名度の高い選手を常に先頭に表示。
// 自動枠：固定枠以外のMaster人物から、承認日が新しい順に残り枠を自動で埋める（データが
// 増えるほど新着選手が自然に反映され、手動メンテナンスの手間を抑える）。
// あくまで編集上のスポットライトであり、実力・知名度の順位付けを意図したものではない
// （MONETIZATION_DRAFTの「ランキングで非掲載者の存在を否定しない」方針と同じ考え方）。
const FEATURED_PLAYER_IDS: readonly string[] = [
  'P000064', // 河村勇輝（ロサンゼルス・クリッパーズ）
  'P000104', // 八村塁（ロサンゼルス・クリッパーズ、NBA経歴あり）
  'P000103', // 渡邊雄太（千葉ジェッツ、NBA経歴あり）
  'P000105', // 田臥勇太（宇都宮ブレックス、日本人初のNBA選手）
  'P000106', // 富永啓生（レバンガ北海道）
  'P000107', // 馬場雄大（長崎、NBA経歴あり）
  'P000084', // 比江島慎（宇都宮ブレックス、日本代表）
];

const HOMEPAGE_FEATURED_COUNT = 20;

// 自動枠の並び替え優先度（2026-11-28、Yuichiと検討の上「今年のBリーグでの活躍度合い」の
// 代理指標として採用）。公式スタッツ（得点・出場試合数等）はデータとして持っていないため、
// 日本代表・オールスター選出という「今季の実績が外部から確認できる事実」を優先度に使う。
// 両方選出 > 日本代表のみ > オールスターのみ > どちらでもない、の4段階。各段階の中では
// 従来どおり承認日が新しい順（データが増えるほど新着選手が自然に反映される）。
const nationalTeamIds = new Set(NATIONAL_TEAM_2026.playerIds);
const allStarIds = new Set(ALL_STAR_2026.entries.map((entry) => entry.playerId));

function activityRank(playerId: string): number {
  const inNationalTeam = nationalTeamIds.has(playerId);
  const inAllStar = allStarIds.has(playerId);
  if (inNationalTeam && inAllStar) return 3;
  if (inNationalTeam) return 2;
  if (inAllStar) return 1;
  return 0;
}

export function getHomepagePlayers() {
  const featuredIds = new Set(FEATURED_PLAYER_IDS);
  const fixed = FEATURED_PLAYER_IDS.map((id) => players.find((player) => player.id === id)).filter(
    (player): player is PublicPlayer => player !== undefined,
  );

  const remainingSlots = Math.max(HOMEPAGE_FEATURED_COUNT - fixed.length, 0);
  const autoFilled = players
    .filter((player) => player.dataStatus === 'master' && !featuredIds.has(player.id))
    .sort((left, right) => {
      const rankDiff = activityRank(right.id) - activityRank(left.id);
      if (rankDiff !== 0) return rankDiff;
      // 承認日の新しい順（latestApprovedAtは本ファイル下部で定義、サイトマップのlastmod計算と共通。候補データはnullのため対象外）。
      return (latestApprovedAt(right) ?? '').localeCompare(latestApprovedAt(left) ?? '');
    })
    .slice(0, remainingSlots);

  return [...fixed, ...autoFilled];
}

export function getPlayer(slug: string) {
  return players.find((player) => player.slug === slug || player.id.toLowerCase() === slug);
}

export function getSources(ids: readonly string[]) {
  return sources.filter((source) => ids.includes(source.id));
}

// 既存の手作り組織ページのURLを維持するための別名。新規追加時は基本的に不要
// （organization_idを小文字にしたスラッグが自動で割り当てられる）。
export const organizationSlugAliases: Record<string, string> = {
  'fukuoka-daiichi': 'ORG000010',
  // Merged into the kept ID (data/master/corrections/2026-10-01_org_merge_hakuoh_tomita.md)
  org000208: 'ORG000093',
  org000436: 'ORG000266',
};

function canonicalOrganizationSlug(organizationId: string): string {
  return organizationId.toLowerCase();
}

const organizationNamesById = new Map<string, string>();
for (const player of players) {
  for (const career of player.careers) {
    if (career.organizationId && career.organization && !organizationNamesById.has(career.organizationId)) {
      organizationNamesById.set(career.organizationId, career.organization);
    }
  }
}

export const organizations: readonly PublicOrganization[] = [...organizationNamesById.entries()]
  .map(([id, name]) => {
    const currentName = (masterOrganizationCurrentNames as Record<string, OrganizationCurrentName>)[id];
    const prefecture = (masterOrganizationPrefectures as Record<string, { prefecture: string; sourceId: string }>)[id];
    return {
      id,
      name,
      slug: canonicalOrganizationSlug(id),
      ...(currentName ? { currentName } : {}),
      ...(prefecture ? { prefecture: { name: prefecture.prefecture, sourceId: prefecture.sourceId } } : {}),
    };
  })
  .sort((left, right) => left.name.localeCompare(right.name, 'ja'));

export function getOrganization(slug: string): PublicOrganization | undefined {
  const resolvedId = organizationSlugAliases[slug] ?? slug.toUpperCase();
  return organizations.find((organization) => organization.id === resolvedId);
}

// 「明成高等学校（現：仙台大学附属明成高等学校）」のように、当時の名称に現在の名称を書き添えた表示名。
export function organizationDisplayName(organization: PublicOrganization): string {
  const current = organization.currentName;
  return current ? `${organization.name}（${current.label}：${current.currentName}）` : organization.name;
}

export function getOrganizationById(organizationId: string): PublicOrganization | undefined {
  return organizations.find((organization) => organization.id === organizationId);
}

export function organizationSlugFor(organizationId: string | undefined): string | undefined {
  if (!organizationId) return undefined;
  return organizations.find((organization) => organization.id === organizationId)?.slug;
}

// 組織ID→選手一覧の索引。getOrganizationPlayers()は組織ページ・出典IDの算出に加えて
// サイトマップ生成（/sitemap.xml）でも組織数（688件）だけ繰り返し呼ばれるため、呼び出しの
// たびにplayers全体をfilter()していると、サイトマップのリクエスト単体で十数ms〜数十msの
// CPU時間がかかる（2026-12のCloudflare Workers CPU時間超過の再発で判明）。モジュール読み込み時
// （Workerの起動時）に1回だけ索引を作り、以降はO(1)で引けるようにする。
const organizationPlayersIndex: ReadonlyMap<string, readonly PublicPlayer[]> = (() => {
  const index = new Map<string, PublicPlayer[]>();
  for (const player of players) {
    const seen = new Set<string>();
    for (const career of player.careers) {
      if (!career.organizationId || seen.has(career.organizationId)) continue;
      seen.add(career.organizationId);
      const list = index.get(career.organizationId);
      if (list) {
        list.push(player);
      } else {
        index.set(career.organizationId, [player]);
      }
    }
  }
  return index;
})();

export function getOrganizationPlayers(organizationId: string): readonly PublicPlayer[] {
  return organizationPlayersIndex.get(organizationId) ?? [];
}

export function getOrganizationSourceIds(organizationId: string): string[] {
  return [
    ...new Set(
      getOrganizationPlayers(organizationId).flatMap((player) =>
        player.careers
          .filter((career) => career.organizationId === organizationId)
          .flatMap((career) => career.sourceIds),
      ),
    ),
  ];
}


// 選手一覧・組織カテゴリー表示のために「現在（または直近）の所属」を1件選ぶ。
// Master人物は生成済みの並び順の最後の1件、候補人物はbuild_site_candidate_data.pyと
// 同じ並び替えロジック（(期間未確認かどうか, period文字列)の昇順で並べて最後の1件）で、
// cardContextの表示と矛盾しない組織を選ぶ。
export function getPrimaryCareer(player: PublicPlayer) {
  if (player.careers.length === 0) return undefined;
  // Master人物の直近（現在）の所属。学校名と判定できる経歴は除いたうえで、次の順で選ぶ。
  // 1. 終了年のない所属（「2018年〜」＝現所属）。複数あれば開始年の新しいもの。
  //    海外へのレンタル移籍（例：比江島慎の宇都宮ブレックス2018年〜とブリスベン・ブレッツ2018–2019年）
  //    のように期間が重なる選手で、並び順の最後の行（レンタル先）を現所属と誤らないため。
  // 2. 期間未確認のクラブ（並び順の最後のもの）。build_site_master_data.pyの方針どおり、
  //    「開始年が未確認の現在の所属」とみなす。
  // 3. 終了年の最も新しいもの（同じなら開始年の新しいもの）。
  // build_site_master_data.pyは海外の学校を学校と判定できず、期間未確認のクラブとして並べることがあるため、
  // 学校名の判定（isSchoolName）で除く。学校しか無い選手は最後の1件。
  if (player.dataStatus === 'master') {
    const indexed = player.careers.map((career, index) => ({ career, index }));
    const clubs = indexed.filter(({ career }) => !isSchoolName(career.organization ?? ''));
    const latestBy = <T extends { index: number }>(items: T[], score: (item: T) => number[]) =>
      items.reduce<T | undefined>((best, item) => {
        if (!best) return item;
        const [a, b] = [score(item), score(best)];
        for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return a[i] > b[i] ? item : best;
        return item.index > best.index ? item : best;
      }, undefined);
    const ongoing = clubs.filter(({ career }) => career.startYear != null && career.endYear == null);
    if (ongoing.length > 0) return latestBy(ongoing, ({ career }) => [career.startYear ?? 0])?.career;
    const undated = clubs.filter(({ career }) => career.startYear == null && career.endYear == null);
    if (undated.length > 0) return undated[undated.length - 1].career;
    if (clubs.length > 0) return latestBy(clubs, ({ career }) => [career.endYear ?? 0, career.startYear ?? 0])?.career;
    return player.careers[player.careers.length - 1];
  }
  const sorted = [...player.careers].sort((left, right) => {
    const leftUnknown = left.period === '期間未確認' ? 1 : 0;
    const rightUnknown = right.period === '期間未確認' ? 1 : 0;
    if (leftUnknown !== rightUnknown) return leftUnknown - rightUnknown;
    return left.period < right.period ? -1 : left.period > right.period ? 1 : 0;
  });
  return sorted[sorted.length - 1];
}

// 現在の所属（終了年のないクラブの経歴）。期間が分からない所属や終了した所属は「現在」とは言い切れないため返さない。
export function getCurrentCareer(player: PublicPlayer) {
  const primary = getPrimaryCareer(player);
  if (!primary || player.dataStatus !== 'master') return undefined;
  if (isSchoolName(primary.organization ?? '')) return undefined;
  return primary.startYear != null && primary.endYear == null ? primary : undefined;
}

export { masterApprovals, masterPublication };

// Masterデータの承認日（新着順の並び替え・サイトマップのlastmodに使用）。経歴追加の承認
// （enrichmentApprovalIds）も含めた最新日を採用する。Candidateデータは承認日を持たないためnull。
export function latestApprovedAt(player: PublicPlayer): string | null {
  if (player.dataStatus !== 'master') return null;
  const approvals = masterApprovals as Record<string, { approvedAt: string }>;
  const ids = [player.approvalId, ...(player.enrichmentApprovalIds ?? [])].filter((id): id is string => Boolean(id));
  const dates = ids.map((id) => approvals[id]?.approvedAt).filter((date): date is string => Boolean(date));
  if (dates.length === 0) return masterPublication.approvedAt;
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

// 組織ページの最終更新日：所属するMaster選手の承認日と、現在名の承認日のうち最新のもの。
export function organizationUpdatedAt(organization: PublicOrganization): string | null {
  const dates = getOrganizationPlayers(organization.id)
    .map((player) => latestApprovedAt(player))
    .filter((date): date is string => Boolean(date));
  if (organization.currentName) dates.push(organization.currentName.approvedAt);
  return dates.length ? dates.reduce((latest, date) => (date > latest ? date : latest)) : null;
}

// サイト全体のデータの最終更新日（一覧・ランキング・トップページのlastmodに使用）。
export function siteDataUpdatedAt(): string {
  const dates = players.map((player) => latestApprovedAt(player)).filter((date): date is string => Boolean(date));
  for (const organization of organizations) {
    if (organization.currentName) dates.push(organization.currentName.approvedAt);
  }
  return dates.reduce((latest, date) => (date > latest ? date : latest), masterPublication.approvedAt);
}


// カード・一覧に添える「期間 · 所属」。Master人物は直近の所属（getPrimaryCareer）から作る
// （生成済みのcardContextは並び順の最後の1件から作られており、海外の学校が入ることがあるため）。
export function playerContext(player: PublicPlayer): string {
  if (player.dataStatus !== 'master') return player.cardContext;
  const current = getCurrentCareer(player);
  if (current?.organization) return `現所属 · ${current.organization}（${current.period}）`;
  const primary = getPrimaryCareer(player);
  return primary?.organization ? `${primary.period} · ${primary.organization}` : player.cardContext;
}
