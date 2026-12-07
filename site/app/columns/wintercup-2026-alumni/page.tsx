/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import { ColumnLayout, columnMetadata } from '../ColumnLayout';
import { OrgLink } from '../OrgLink';
import { PlayerLink } from '../PlayerLink';
import { References } from '../References';
import { WINTERCUP_2026_SCHOOLS } from '../wintercup-2026-alumni-data';

const SLUG = 'wintercup-2026-alumni';
export const metadata = columnMetadata(SLUG);

// 2026-12-07時点の確認済みデータで、B.PREMIER・B.ONEのクラブに所属している選手の数（集計の母数）。
const ACTIVE_TOTAL = 577;

const withAlumni = [...WINTERCUP_2026_SCHOOLS]
  .filter((school) => school.active.length > 0)
  .sort((left, right) => right.active.length - left.active.length || right.total - left.total);
const registeredOnly = WINTERCUP_2026_SCHOOLS.filter((school) => school.active.length === 0 && school.total > 0);
const noData = WINTERCUP_2026_SCHOOLS.filter((school) => school.total === 0);
const activeSum = withAlumni.reduce((sum, school) => sum + school.active.length, 0);
const premierSum = withAlumni.reduce(
  (sum, school) => sum + school.active.filter((player) => player.league === 'B.PREMIER').length,
  0,
);
const clubCount = (school: (typeof WINTERCUP_2026_SCHOOLS)[number]) => new Set(school.active.map((player) => player.club)).size;
const shortName = (name: string) => name.replace(/^県立/, '').replace(/高等学校$/, '');

// 同じ人数の学校は同順位（1, 2, 2, 4…）。
const ranks = withAlumni.map(
  (school) => withAlumni.findIndex((other) => other.active.length === school.active.length) + 1,
);

function School({ school }: { school: (typeof WINTERCUP_2026_SCHOOLS)[number] }) {
  return <OrgLink name={school.org} label={shortName(school.school)} />;
}

export default function Page() {
  return (
    <ColumnLayout
      slug={SLUG}
      related={[
        { label: 'B.LEAGUE選手の出身高校ランキング', href: '/rankings/high-school' },
        { label: 'B.PREMIER選手の出身高校ランキング', href: '/rankings/premier-high-school' },
        { label: 'B.ONE選手の出身高校ランキング', href: '/rankings/bone-high-school' },
        { label: 'B.LEAGUE選手を多く輩出する高校の共通点', href: '/columns/high-school-trends' },
        { label: '高校から大学を経ずにプロへ：その道は増えているのか', href: '/columns/high-school-to-pro' },
      ]}
    >
      <section>
        <p>
          高校バスケの冬の全国大会、SoftBank ウインターカップ2026（第79回全国高等学校バスケットボール選手権大会）が、12月23日から29日まで東京で開かれます。男子の出場校は60校です。
        </p>
        <p>
          この60校の卒業生は、いまどこでプレーしているのでしょうか。Rosterlineに登録済みの選手で調べると、出場校のうち{withAlumni.length}
          校に、B.PREMIERまたはB.ONEのクラブに所属しているOBがいました。その数は<strong>合計{activeSum}人</strong>
          。登録済みでこの2リーグに所属している選手{ACTIVE_TOTAL}人の<strong>約3分の1</strong>
          が、今年のウインターカップに出る高校の出身ということになります。
        </p>
        <p>
          この記事では、出場校ごとのOBの人数と、OBが今どのクラブにいるかをまとめます。試合を見ながら「この学校の先輩はどこでプレーしているのか」を確かめるのに使ってください。
        </p>
      </section>

      <section>
        <h2>出場校別：B.PREMIER・B.ONEにいるOBの人数</h2>
        <p>
          人数は、現在B.PREMIERまたはB.ONEのクラブに所属しているOBです。「登録OB」は、本サイトに登録済みの出身者の延べ人数で、B.LEAGUEでの所属が終わった選手や、B3以下・海外でプレーする選手を含みます。
        </p>
        <table className="jbaListB-articleTable">
          <thead>
            <tr>
              <th>順位</th>
              <th>出場校（代表）</th>
              <th style={{ textAlign: 'right' }}>現役OB</th>
              <th style={{ textAlign: 'right' }}>登録OB</th>
            </tr>
          </thead>
          <tbody>
            {withAlumni.map((school, index) => (
              <tr key={school.school}>
                <td>{ranks[index]}</td>
                <td>
                  <School school={school} />（{school.pref}）
                </td>
                <td className="num">{school.active.length}人</td>
                <td className="num">{school.total}人</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {activeSum}人のうち、B.PREMIERのクラブに所属しているのは{premierSum}人、B.ONEは{activeSum - premierSum}人です。
        </p>
      </section>

      <section>
        <h2>目立つ3つのポイント</h2>
        <h3>福岡の2校だけで55人</h3>
        <p>
          最も多いのは<OrgLink name="福岡大学附属大濠高等学校" label="福岡大学附属大濠" />
          の34人で、25のクラブに分かれてプレーしています。2位の<OrgLink name="福岡第一高等学校" label="福岡第一" />
          （21人）と合わせると55人です。今大会は福岡県から3校が出場しており、この2校はどちらも出場します。
        </p>
        <h3>福岡第一は「登録OB」が36人</h3>
        <p>
          福岡第一は、現役のOBが21人に対して、登録済みのOBは36人います。B.LEAGUE開幕前からプロでプレーしてきた世代を含め、卒業生を長く送り出してきた学校であることが分かります。
        </p>
        <h3>統合・改称した学校も</h3>
        <p>
          出場校のなかには、名前が変わった学校があります。仙台大学附属明成は2020年4月に明成高校から改称、光泉カトリックも同じ時期に光泉高校から改称しました。能代科学技術は2021年4月、能代工業を含む学校の統合でできた学校です。本サイトでは、選手が在籍した当時の名称で記録しているため、OBの人数は旧校名のデータ（
          <OrgLink name="明成高等学校" />、<OrgLink name="光泉高等学校" />、
          <OrgLink name="秋田県立能代工業高等学校" />）から数えています。能代工業のOBは統合前の卒業生です。
        </p>
      </section>

      <section>
        <h2>出場校ごとのOBと現在のクラブ</h2>
        <p>学校名を押すと、OBの一覧が開きます（B.PREMIER、B.ONEの順、クラブ名順）。</p>
        {withAlumni.map((school) => (
          <details key={school.school} style={{ margin: '8px 0' }}>
            <summary>
              <strong>{shortName(school.school)}</strong>（{school.pref}）：{school.active.length}人
              {school.active.length >= 2 ? `・${clubCount(school)}クラブ` : ''}
            </summary>
            <ul>
              {school.active.map((player) => (
                <li key={player.name}>
                  <PlayerLink name={player.name} />：{player.club}（{player.league}）
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 13 }}>
              <School school={school} />
              のページでは、B.LEAGUEでの所属が終わった選手を含むすべての登録OBを見られます。
            </p>
          </details>
        ))}
      </section>

      <section>
        <h2>OBが登録されていない出場校</h2>
        {registeredOnly.length > 0 && (
          <p>
            {registeredOnly.map((school, index) => (
              <span key={school.school}>
                {index > 0 && '、'}
                <School school={school} />
              </span>
            ))}
            は、登録済みのOBはいますが、現在B.PREMIER・B.ONEのクラブに所属しているOBはいません。
          </p>
        )}
        <p>
          次の{noData.length}校は、本サイトにまだOBが登録されていません：
          {noData.map((school) => shortName(school.school)).join('、')}。
        </p>
        <p>
          これは「プロ選手がいない」という意味ではありません。本サイトは出典を確認できた選手から順に登録しているため、まだ記録できていないOBがいる可能性があります。大会後に、これらの学校の出身選手から調べていきます。
        </p>
      </section>

      <section>
        <h2>集計の前提</h2>
        <ul>
          <li>出場校は、JBA公式サイトの出場校一覧（男子60校）によります。</li>
          <li>
            OBの人数は、2026年12月7日時点で本サイトに登録済み（確認済み）の選手だけを数えています。登録されていない選手は含まれません。
          </li>
          <li>「現役OB」は、現在B.PREMIERまたはB.ONEのクラブに所属している選手です。</li>
          <li>学校の名称は、選手が在籍していた当時の名称で記録しています。</li>
          <li>出場校の選手（高校生）の情報は、本サイトでは扱いません（18歳未満の方は登録しない方針です）。</li>
        </ul>
      </section>

      <References
        items={[
          {
            label: 'SoftBank ウインターカップ2026 出場校（男子）',
            publisher: '日本バスケットボール協会',
            date: '2026年12月7日確認',
            href: 'https://wintercup2026.japanbasketball.jp/team-list/',
          },
        ]}
      />
    </ColumnLayout>
  );
}
