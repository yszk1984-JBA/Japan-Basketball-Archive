/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import { ColumnLayout, columnMetadata } from '../ColumnLayout';
import { OrgLink } from '../OrgLink';

const SLUG = 'university-trends';
export const metadata = columnMetadata(SLUG);

// 2026-12-14時点の確認済み（Master）データから集計した値（ranking-data.ts と同じ条件）。
const TOP_UNIVERSITIES = [
  { rank: 1, name: '東海大学', count: 61, premier: 39, bOne: 22, clubs: 31 },
  { rank: 2, name: '筑波大学', count: 35, premier: 20, bOne: 15, clubs: 26 },
  { rank: 3, name: '青山学院大学', count: 32, premier: 21, bOne: 11, clubs: 25 },
  { rank: 4, name: '日本大学', count: 30, premier: 11, bOne: 19, clubs: 24 },
  { rank: 5, name: '白鷗大学', count: 25, premier: 10, bOne: 15, clubs: 20 },
  { rank: 6, name: '大東文化大学', count: 23, premier: 13, bOne: 10, clubs: 21 },
  { rank: 7, name: '専修大学', count: 22, premier: 12, bOne: 10, clubs: 18 },
  { rank: 8, name: '明治大学', count: 19, premier: 8, bOne: 11, clubs: 14 },
];

const TOKAI_GENERATIONS = [
  { label: '1989年以前生まれ', count: 11 },
  { label: '1990〜1994年生まれ', count: 17 },
  { label: '1995〜1999年生まれ', count: 16 },
  { label: '2000年以降生まれ', count: 17 },
];

export default function Page() {
  return (
    <ColumnLayout
      slug={SLUG}
      related={[
        { label: 'B.LEAGUE選手の出身大学ランキング', href: '/rankings/university' },
        { label: 'B.PREMIER選手の出身大学ランキング', href: '/rankings/premier-university' },
        { label: 'B.ONE選手の出身大学ランキング', href: '/rankings/bone-university' },
        { label: '高校→大学の進学ルート', href: '/rankings/high-school-to-university' },
        { label: 'コラム：B.LEAGUE選手を多く輩出する高校の共通点', href: '/columns/high-school-trends' },
      ]}
    >
      <section>
        <p>
          B.PREMIERとB.ONEでプレーする選手は、どの大学を経てきたのでしょうか。Rosterlineに登録済みで、現在この2リーグのクラブに所属している選手617人のうち、大学の在籍記録があるのは511人。出身大学は
          <strong>99校</strong>にのぼります。
        </p>
        <p>
          その中で、ひときわ目立つのが<OrgLink name="東海大学" />
          です。出身者は61人で、2位の筑波大学（35人）の約1.7倍。この記事では、出身大学の全体像を見たうえで、東海大学が突出している背景を登録データから探ります。
        </p>
      </section>

      <section>
        <h2>出身大学の上位8校</h2>
        <table className="jbaListB-articleTable">
          <thead>
            <tr>
              <th>順位</th>
              <th>大学</th>
              <th style={{ textAlign: 'right' }}>現役選手</th>
              <th style={{ textAlign: 'right' }}>B.PREMIER</th>
              <th style={{ textAlign: 'right' }}>B.ONE</th>
              <th style={{ textAlign: 'right' }}>所属クラブ数</th>
            </tr>
          </thead>
          <tbody>
            {TOP_UNIVERSITIES.map((university) => (
              <tr key={university.name}>
                <td>{university.rank}</td>
                <td>
                  <OrgLink name={university.name} />
                </td>
                <td className="num">{university.count}人</td>
                <td className="num">{university.premier}人</td>
                <td className="num">{university.bOne}人</td>
                <td className="num">{university.clubs}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          上位5校で183人、上位10校で283人と、出身者は一部の大学に集まっています。一方で、出身者が1〜2人の大学も61校あり、裾野は広く見えます。
        </p>
      </section>

      <section>
        <h2>出身者の7割以上は関東の大学</h2>
        <p>大学の在籍記録がある511人を、大学の所在地で分けると次のようになります。</p>
        <ul>
          <li>
            <strong>関東（1都6県）の大学：364人（71%）</strong>。上位13校はすべて関東の大学です。
          </li>
          <li>関東以外の国内の大学：111人（22%）。天理大学（10人）、大阪学院大学（9人）、日本経済大学（7人）、近畿大学（6人）など。</li>
          <li>海外の大学：36人（7%）。米国の大学が中心で、ほとんどが1校1人です。</li>
        </ul>
        <p>
          高校では福岡や京都の学校に出身者が集まっていました（「
          <a href="/columns/high-school-trends">B.LEAGUE選手を多く輩出する高校の共通点</a>
          」）。全国から選手が集まる高校を出たあと、多くの選手が関東の大学に進み、そこからプロに入る——という流れが、データから浮かび上がります。
        </p>
      </section>

      <section>
        <h2>東海大学はなぜ突出しているのか：データから見える3つの手がかり</h2>
        <p>
          ここからは、東海大学の出身者61人に絞って見ていきます。理由を断定することはできませんが、登録データからは次の3つの手がかりが見えます。
        </p>

        <h3>手がかり1：付属高校からの流れ</h3>
        <p>
          61人の出身高校を見ると、<OrgLink name="東海大学付属札幌高等学校" label="東海大学付属札幌" />
          （7人）、<OrgLink name="東海大学付属諏訪高等学校" label="東海大学付属諏訪" />
          （5人）、<OrgLink name="東海大学付属相模高等学校" label="東海大学付属相模" />
          （2人）と、少なくとも14人（約4人に1人）が系列の付属高校から進んでいます。系列の高校を持つ大学ならではのルートです。
        </p>
        <p>
          ただし、残りの4人に3人は付属以外の高校の出身です。最も多いのは<OrgLink name="福岡第一高等学校" label="福岡第一" />
          （7人）で付属札幌と並び、<OrgLink name="福岡大学附属大濠高等学校" label="福岡大学附属大濠" />
          ・<OrgLink name="洛南高等学校" label="洛南" />・<OrgLink name="北陸高等学校" label="北陸" />
          （各4人）が続きます。出身高校は全部で28校。付属校だけで人数を集めているわけではなく、全国の強豪校から選手が進学していることが分かります。
        </p>

        <h3>手がかり2：一時期だけでなく、世代を問わず輩出している</h3>
        <p>61人全員の生年月日が登録されているので、生まれた年で分けてみました。</p>
        <table className="jbaListB-articleTable">
          <thead>
            <tr>
              <th>生まれた年</th>
              <th style={{ textAlign: 'right' }}>現役選手</th>
            </tr>
          </thead>
          <tbody>
            {TOKAI_GENERATIONS.map((generation) => (
              <tr key={generation.label}>
                <td>{generation.label}</td>
                <td className="num">{generation.count}人</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          1983年生まれから2006年生まれまで、20年以上にわたる世代が今も現役でプレーしています。特定の数年に人数が偏っているのではなく、
          <strong>どの世代でもトップリーグに選手を送り出してきた</strong>
          ことが、累計で大きな差になっていると考えられます。
        </p>

        <h3>手がかり3：B.PREMIERに多く、31クラブに散らばる</h3>
        <p>
          東海大学の出身者61人のうち39人（64%）はB.PREMIERのクラブに所属しています。現役選手全体ではB.PREMIERは半分弱（617人中293人）なので、上位リーグの比率が高いといえます。
        </p>
        <p>
          また、61人は<strong>31クラブ</strong>
          に分かれて所属しており、1クラブあたり最大でも3人です。特定のクラブとのつながりで人数が多いのではなく、リーグ全体に広く選手を送り出していることが分かります。
        </p>
      </section>

      <section>
        <h2>大学ごとの違い：B.PREMIERに多い大学、B.ONEに多い大学</h2>
        <p>上位の大学でも、リーグ別に見ると傾向が分かれます。</p>
        <ul>
          <li>
            <strong>B.PREMIERの比率が高い</strong>：東海大学（39人／61人）、青山学院大学（21人／32人）、筑波大学（20人／35人）、大東文化大学（13人／23人）
          </li>
          <li>
            <strong>B.ONEの比率が高い</strong>：中央大学（14人／18人）、日本大学（19人／30人）、白鷗大学（15人／25人）、明治大学（11人／19人）
          </li>
        </ul>
        <p>
          リーグ別のランキングでは、B.PREMIERは1位東海大学・2位青山学院大学・3位筑波大学、B.ONEは1位東海大学・2位日本大学・3位筑波大学と白鷗大学です。どのリーグでも東海大学が1位である点は共通しています。
        </p>
      </section>

      <section>
        <h2>データでは分からないこと</h2>
        <p>
          登録データから分かるのは「どこを経て、どこにいるか」までです。東海大学の強さには、指導体制や練習環境、大学リーグでの実績なども関わっていると考えられますが、それらはこの記事では確かめていません。付属校からの流れや、世代を問わない輩出は、その結果として表れている面もあるはずです。
        </p>
      </section>

      <section>
        <h2>まとめ</h2>
        <ul>
          <li>B.PREMIER・B.ONEの現役選手の出身大学は99校。東海大学（61人）は2位の約1.7倍</li>
          <li>大学の在籍記録がある選手の7割以上は関東の大学の出身</li>
          <li>東海大学は、付属高校からの流れに加えて全国の強豪校からも選手が進み、20年以上の世代にわたってトップリーグに選手を送り出している</li>
        </ul>
        <p>
          大学ごとの出身選手は、<a href="/rankings/university">出身大学ランキング</a>
          や各大学のページで一覧できます。12月には大学の全国大会（インカレ）も行われます。気になる大学の先輩たちが、今どのクラブでプレーしているかをたどってみてください。
        </p>
      </section>

      <section>
        <h2>集計の前提</h2>
        <ul style={{ fontSize: 13, color: '#5B6B7A' }}>
          <li>本サイトに登録済み（確認済みのデータ）の選手だけを数えています。登録されていない選手は含まれません。</li>
          <li>「現役選手」は、現在の所属がB.PREMIER・B.ONEのクラブである選手です。数字は2026年12月14日時点の登録データです。</li>
          <li>
            大学の在籍記録がない選手（106人）には、高校から直接プロに進んだ選手のほか、海外出身の選手や、大学の記録がまだ本サイトに登録されていない選手も含まれます。
          </li>
          <li>複数の大学に在籍した選手は、それぞれの大学で数えています。東海大学九州（5人）は東海大学とは別に数えています。</li>
          <li>大学の地域は、所在地（関東は東京・神奈川・埼玉・千葉・茨城・栃木・群馬）で分けています。所属する大学リーグの区分とは一致しない場合があります。</li>
          <li>出身高校は、登録されている高校の記録から数えています。高校の記録がない選手もいるため、付属高校の出身者は「少なくとも」の人数です。</li>
        </ul>
      </section>
    </ColumnLayout>
  );
}
