import { organizationCategory } from '../../organization-category';
import { getCurrentCareer, type PublicPlayer } from '../../public-data';

// 選手ページ冒頭の紹介文。登録済み（Master）の経歴と生年月日だけから組み立てる。
// 推測（引退・移籍の理由・プレーの評価など）は書かない。「引退」という言葉も使わない。
// 文体は人物紹介の常体（〜した／〜している）。主語（選手名）は見出しにあるので書かない。
// 決まり文句の繰り返しを避けるため、学校の数・クラブの数・今の所属の有無で言い回しを変える。

type Career = PublicPlayer['careers'][number];

// 今のシーズン（7月から翌年6月）。ページはビルド時に作られるので、ビルドした日の日付で決まる。
function currentSeasonStart(now = new Date()): number {
  return now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
}

const seasonLabel = (startYear: number) => `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`;

// 文中では「〇〇高等学校」を「〇〇高校」と短く書く（学校ページの名称はそのまま）。
const shortSchool = (name: string) => name.replace(/高等学校$/, '高校');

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

function schoolSentence(schools: readonly string[]): string {
  const names = schools.map(shortSchool);
  if (names.length === 0) return '';
  if (names.length === 1) return `${schools[0].match(/大学|カレッジ|College|University/) ? '大学' : schools[0].match(/中学/) ? '中学' : '高校'}は${names[0]}。`;
  const last = names[names.length - 1];
  const before = names.slice(0, -1);
  if (before.length === 1) return `${before[0]}から${last}へ進んだ。`;
  return `${before.join('、')}を経て${last}へ進んだ。`;
}

export function playerSummary(player: PublicPlayer): string[] {
  if (player.dataStatus !== 'master') return [];
  const named = player.careers.filter((career) => career.organization && career.status !== 'hold');
  const schools = uniqueByOrganization(named.filter((career) => schoolLevel(career.organization ?? '') >= 0))
    .sort(
      (a, b) =>
        schoolLevel(a.organization ?? '') - schoolLevel(b.organization ?? '') ||
        (a.startYear ?? 9999) - (b.startYear ?? 9999),
    )
    .map((career) => career.organization as string);
  const clubStints = named
    .filter((career) => schoolLevel(career.organization ?? '') < 0 && career.startYear != null)
    .sort((a, b) => (a.startYear ?? 0) - (b.startYear ?? 0) || (a.endYear ?? 9999) - (b.endYear ?? 9999));
  const clubs = uniqueByOrganization(clubStints);
  const current = getCurrentCareer(player);
  const season = currentSeasonStart();
  const birthYear = player.facts.find((fact) => fact.label === '生年月日')?.value?.match(/^(\d{4})年/)?.[1];

  const sentences: string[] = [];

  // 生まれ年と学校
  const school = schoolSentence(schools);
  if (birthYear && school) sentences.push(`${birthYear}年生まれ。${school}`);
  else if (birthYear) sentences.push(`${birthYear}年生まれ。`);
  else if (school) sentences.push(school);

  // クラブ
  if (clubs.length === 1) {
    const only = clubs[0];
    const stints = clubStints.filter((career) => career.organizationId === only.organizationId);
    const ongoing = stints.some((career) => career.endYear == null);
    const from = only.startYear as number;
    const lastSeason = ongoing ? season : Math.max(...stints.map((career) => career.endYear as number)) - 1;
    const loyal = lastSeason - from + 1 >= 5; // 5シーズン以上なら「一筋」と書く
    if (ongoing && from >= season) {
      sentences.push(`${seasonLabel(from)}シーズンから${only.organization}でプレーしている。`);
    } else if (ongoing) {
      sentences.push(`${seasonLabel(from)}シーズンから${only.organization}${loyal ? '一筋でプレーを続けている' : 'でプレーしている'}。`);
    } else {
      const seasons = lastSeason - from + 1;
      sentences.push(
        seasons <= 1
          ? `${seasonLabel(from)}シーズンに${only.organization}でプレーした。`
          : `${seasonLabel(from)}シーズンから${seasons}シーズン、${only.organization}${loyal ? '一筋で' : 'で'}プレーした。`,
      );
    }
  } else if (clubs.length > 1) {
    const first = clubs[0];
    const names = clubs.map((career) => career.organization as string);
    const played = current ? 'してきた' : 'した';
    if (clubs.length === 2) {
      sentences.push(`${seasonLabel(first.startYear as number)}シーズンから${names[0]}、${names[1]}の2クラブでプレー${played}。`);
    } else if (clubs.length === 3) {
      sentences.push(`${seasonLabel(first.startYear as number)}シーズンの${first.organization}を皮切りに、${names[1]}、${names[2]}とプレー${played}。`);
    } else {
      sentences.push(`${seasonLabel(first.startYear as number)}シーズンの${first.organization}から数えて、${current ? 'これまでに' : ''}${clubs.length}クラブを渡り歩${current ? 'いている' : 'いた'}。`);
    }
    if (current?.organization) {
      sentences.push(
        current.startYear != null && current.startYear < season
          ? `${current.organization}には${seasonLabel(current.startYear)}シーズンから所属し、今季（${seasonLabel(season)}）も同じユニフォームを着る。`
          : `今季（${seasonLabel(season)}）は${current.organization}に籍を置く。`,
      );
    } else {
      const last = [...clubStints].sort((a, b) => (b.endYear ?? 9999) - (a.endYear ?? 9999))[0];
      // 2〜3クラブを並べた文の最後が最後の所属なら、時期だけを書き足す。
      const listedLast = clubs.length <= 3 && last.organizationId === clubs[clubs.length - 1].organizationId;
      if (last.endYear != null) {
        sentences.push(
          listedLast
            ? `${last.organization}での最後のシーズンは${seasonLabel(last.endYear - 1)}。`
            : `記録にある最後の所属は、${seasonLabel(last.endYear - 1)}シーズンの${last.organization}。`,
        );
      }
    }
  }

  return sentences;
}
