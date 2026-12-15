import { organizationCategory } from '../../organization-category';
import { getCurrentCareer, type PublicPlayer } from '../../public-data';

// 選手ページ冒頭の紹介文。登録済み（Master）の経歴と生年月日だけから機械的に組み立てる。
// 推測（引退・移籍の理由・ポジションの評価など）は書かない。「引退」という言葉も使わない。
// 学校は在籍の確認できたものを中学→高校→大学の順に、クラブは開始年の順に並べる。

type Career = PublicPlayer['careers'][number];

// 今のシーズン（7月から翌年6月）。ページはビルド時に作られるので、ビルドした日の日付で決まる。
function currentSeasonStart(now = new Date()): number {
  return now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
}

const seasonLabel = (startYear: number) => `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`;

function schoolLevel(name: string): number {
  const category = organizationCategory(name);
  if (category === 'jhs') return 0;
  if (category === 'hs') return 1;
  if (category === 'univ') return 2;
  if (/中学校|中学/.test(name)) return 0;
  if (/高等学校|高校|High School|ハイスクール/.test(name)) return 1;
  if (/大学|短期大学|カレッジ|College|University/.test(name)) return 2;
  return -1;
}

function uniqueByOrganization(careers: readonly Career[]): Career[] {
  const seen = new Set<string>();
  return careers.filter((career) => {
    const key = career.organizationId ?? career.organization ?? '';
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function playerSummary(player: PublicPlayer): string[] {
  if (player.dataStatus !== 'master') return [];
  const named = player.careers.filter((career) => career.organization && career.status !== 'hold');
  const schools = uniqueByOrganization(named.filter((career) => schoolLevel(career.organization ?? '') >= 0)).sort(
    (a, b) =>
      schoolLevel(a.organization ?? '') - schoolLevel(b.organization ?? '') || (a.startYear ?? 9999) - (b.startYear ?? 9999),
  );
  const clubStints = named
    .filter((career) => schoolLevel(career.organization ?? '') < 0 && career.startYear != null)
    .sort((a, b) => (a.startYear ?? 0) - (b.startYear ?? 0) || (a.endYear ?? 9999) - (b.endYear ?? 9999));
  const clubs = uniqueByOrganization(clubStints);
  const current = getCurrentCareer(player);
  const birth = player.facts.find((fact) => fact.label === '生年月日')?.value?.replace(/（.*）$/, '');

  const sentences: string[] = [];
  const name = player.name;

  // 1文目：生年月日と出身校（在学中の選手もいるので「在籍記録があります」と書く）
  const schoolNames = schools.map((career) => career.organization as string);
  if (schoolNames.length > 0) {
    sentences.push(`${name}は${birth ? `${birth}生まれ。` : '、'}${schoolNames.join('、')}の在籍記録があります。`);
  } else if (birth) {
    sentences.push(`${name}は${birth}生まれのバスケットボール選手です。`);
  }

  // 2・3文目：所属クラブ。主語は、1文目がないときだけ名前を付ける。
  const subject = sentences.length === 0 ? `${name}は、` : '';
  const season = currentSeasonStart();
  if (clubs.length === 1) {
    const only = clubs[0];
    const stints = clubStints.filter((career) => career.organizationId === only.organizationId);
    const lastEnd = stints.some((career) => career.endYear == null) ? null : Math.max(...stints.map((career) => career.endYear as number));
    if (lastEnd == null) {
      sentences.push(`${subject}${seasonLabel(only.startYear as number)}シーズンから${only.organization}に所属しています（登録済みの所属クラブはこの1クラブ）。`);
    } else {
      const from = seasonLabel(only.startYear as number);
      const to = seasonLabel(lastEnd - 1);
      sentences.push(`${subject}${from === to ? `${from}シーズンに` : `${from}シーズンから${to}シーズンまで`}${only.organization}に所属していました（登録済みの所属クラブはこの1クラブ）。`);
    }
  } else if (clubs.length > 1) {
    const first = clubs[0];
    sentences.push(`${subject}登録済みの記録では${seasonLabel(first.startYear as number)}シーズンの${first.organization}が最初の所属で、これまでに${clubs.length}つのクラブに所属しています。`);
    if (current?.organization) {
      const since = current.startYear != null && current.startYear < season ? `（${seasonLabel(current.startYear)}シーズンから）` : '';
      sentences.push(`${seasonLabel(season)}シーズンは${current.organization}に所属しています${since}。`);
    } else {
      const last = [...clubStints].sort((a, b) => (b.endYear ?? 9999) - (a.endYear ?? 9999))[0];
      if (last.endYear != null) {
        sentences.push(`登録済みの記録で最後の所属は、${seasonLabel(last.endYear - 1)}シーズンまでの${last.organization}です。`);
      }
    }
  }

  if (sentences.length === 0) return [];
  sentences.push('各項目は出典で確認できたものだけを掲載しており、確認できていない経歴は含まれません。');
  return sentences;
}
