// コラム（解説記事）の一覧。1本追加するたびに、ここに1件足して app/columns/<slug>/page.tsx を作る。
// 公開日（publishedAt）を未来にすれば予約公開になる。
// 記事中の数字は、dataAsOf 時点の確認済み（Master）データから集計した値で固定している（記事は公開時点の記録）。
export type Column = {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly publishedAt: string;
  readonly updatedAt?: string;
  readonly dataAsOf: string;
  // true にすると一覧・サイトマップから外し、記事ページも404にする（ファイルは残すので、false に戻せば再公開できる）
  // publishedAt を未来の日付にすると、その日（日本時間）まで同じく出さない（予約公開）
  readonly hidden?: boolean;
};

export const COLUMNS: readonly Column[] = [
  {
    slug: 'overseas-routes',
    title: '日本の高校から海外へ：B.LEAGUE選手がたどった3つのルート',
    description:
      '日本の高校を経て、海外の学校やクラブに所属した経歴を持つ登録選手は27人。米国の大学に進む、米国のプレップスクールで1年を過ごす、プロになってから海外のクラブに挑む——3つのルートと、その後どこでプレーしているかを確認済みデータから整理します。',
    publishedAt: '2026-12-16',
    dataAsOf: '2026-12-14',
  },
  {
    slug: 'university-trends',
    title: 'B.LEAGUE選手の出身大学：東海大学61人はなぜ突出しているのか',
    description:
      'B.PREMIER・B.ONEでプレーする選手の出身大学を集計すると、1位の東海大学は61人で、2位の筑波大学（35人）の約1.7倍。出身者の7割以上は関東の大学です。付属高校からの流れ、幅広い世代、リーグ別の違いから、東海大学が突出する背景を確認済みデータで探ります。',
    publishedAt: '2026-12-15',
    dataAsOf: '2026-12-14',
  },
  {
    slug: 'draft-first-year',
    title: 'B.LEAGUEドラフト元年：選べない入口と、新しい保護',
    description:
      '2026年1月に初めて行われたB.LEAGUEドラフトでは、指名は11人。指名されたら行き先を選べず、指名直後に別のクラブへ期限付移籍した選手もいます。一方で、引退後3年間の雇用保障という新しい保護も生まれました。制度と登録データから、選手の立場で整理します。',
    publishedAt: '2026-11-28',
    dataAsOf: '2026-11-26',
  },
  {
    slug: 'salary-cap-first-year-moves',
    title: 'サラリーキャップ元年、選手はどう動いたか：B.PREMIERへの移籍は約2割減',
    description:
      '2026-27シーズンから、B.PREMIERに上限8億円・下限5億円のサラリーキャップが導入されました。登録データで選手の移籍を集計すると、B.PREMIERのクラブへの移籍は約2割減り、B.ONEのクラブへの移籍が増えています。制度の狙いと、選手の立場から見た影響を整理します。',
    publishedAt: '2026-11-28',
    dataAsOf: '2026-11-26',
  },
  {
    slug: 'how-to-research-careers',
    hidden: true, // 2026-11-28 一旦非表示（Yuichi判断）
    title: 'B.LEAGUE選手の経歴の調べ方：情報源の使い分けと、つまずきやすいポイント',
    description:
      '500人以上の選手の経歴を出典つきで記録してきた経験から、B.LEAGUE公式サイト、クラブ公式サイト、JBA・大会の記録の使い分けと、学校やクラブの改称、表記ゆれなど、調べるときにつまずきやすいポイントをまとめました。',
    publishedAt: '2026-11-28',
    dataAsOf: '2026-11-26',
  },
  {
    slug: 'one-club',
    title: 'B.LEAGUE開幕から同じクラブ一筋：11シーズンを1つのクラブで過ごす17人',
    description:
      '移籍が当たり前のB.LEAGUEで、開幕から同じクラブに所属し続ける登録選手は17人。開幕シーズンから現役を続ける129人のうち13%です。クラブ別の内訳、開幕前からの在籍、ほかのクラブから来て根付いた選手を、確認済みデータから見ていきます。',
    publishedAt: '2026-11-28',
    dataAsOf: '2026-11-26',
  },
  {
    slug: 'high-school-to-pro',
    title: '高校から大学を経ずにプロへ：その道は増えているのか',
    description:
      '高校から大学に進まずにB.LEAGUEのクラブに所属した登録選手14人のうち12人は2022年以降。多くは高校在学中に所属が始まっています。それでも主流は大学経由であることも含めて、確認済みデータから読み解きます。',
    publishedAt: '2026-11-28',
    dataAsOf: '2026-11-26',
  },
  {
    slug: 'high-school-trends',
    title: 'B.LEAGUE選手を多く輩出する高校の共通点：登録データで見る3つの傾向',
    description:
      'B.PREMIER・B.ONEでプレーする選手498人の出身高校を集計すると179校。上位校への集中と広い裾野、福岡・京都に出身者が集まる理由（出身中学からの検証）、出身者が多くのクラブに散らばる傾向、高校ごとの進学先のパターンを、確認済みデータから読み解きます。',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    dataAsOf: '2026-11-26',
  },
  {
    slug: 'wintercup-2026-alumni',
    title: 'ウインターカップ2026出場校のOBは今どこに？ B.PREMIER・B.ONEに195人',
    description:
      'ウインターカップ2026に出場する男子60校のうち32校に、B.PREMIER・B.ONEのクラブでプレーするOBがいます。合計195人で、トップリーグの登録選手の約3分の1。出場校ごとのOBの人数と、いま所属しているクラブを、確認済みデータからまとめました。',
    publishedAt: '2026-12-07',
    dataAsOf: '2026-12-07',
  },
];

// 日本時間の今日（YYYY-MM-DD）。publishedAt が未来の記事は、その日の0時（日本時間）まで出さない（予約公開）。
function todayInJapan(now: Date = new Date()): string {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

// 公開中か：非表示でなく、公開日（日本時間）を迎えている。
export function isColumnPublished(column: Column, now: Date = new Date()): boolean {
  return !column.hidden && column.publishedAt <= todayInJapan(now);
}

// 公開中のコラムだけ。一覧ページ・サイトマップはこちらを使う（リクエストのたびに判定する）。
export function getVisibleColumns(now: Date = new Date()): readonly Column[] {
  return COLUMNS.filter((column) => isColumnPublished(column, now));
}

export function getColumn(slug: string): Column {
  const column = COLUMNS.find((item) => item.slug === slug);
  if (!column) throw new Error(`Unknown column: ${slug}`);
  return column;
}

export const columnPath = (slug: string) => `/columns/${slug}`;
