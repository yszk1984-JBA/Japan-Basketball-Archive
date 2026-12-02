/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import { ColumnLayout, columnMetadata } from '../ColumnLayout';
import { OrgLink } from '../OrgLink';
import { PlayerLink } from '../PlayerLink';

const SLUG = 'overseas-routes';
export const metadata = columnMetadata(SLUG);

// 2026-12-14時点の確認済み（Master）データ。日本の高校の在籍記録があり、海外の学校・クラブの在籍記録もある選手。
type Row = { readonly name: string; readonly highSchool: string; readonly overseas: string; readonly now: string };

const UNIVERSITY_ROUTE: readonly Row[] = [
  { name: '八村塁', highSchool: '明成高等学校', overseas: 'ゴンザガ大学', now: 'ロサンゼルス・クリッパーズ' },
  { name: '渡邊雄太', highSchool: '尽誠学園高等学校', overseas: 'ジョージ・ワシントン大学', now: '千葉ジェッツ' },
  { name: '田臥勇太', highSchool: '秋田県立能代工業高等学校', overseas: 'ブリガムヤング大学ハワイ校', now: '宇都宮ブレックス' },
  { name: '富永啓生', highSchool: '桜丘高等学校', overseas: 'レンジャー・カレッジ、ネブラスカ大学', now: 'レバンガ北海道' },
  { name: 'テーブス 海', highSchool: '京北高等学校', overseas: 'ノースカロライナ大学ウィルミントン校', now: 'アルバルク東京' },
  { name: '山﨑 一渉', highSchool: '明成高等学校', overseas: 'ノーザンコロラド大学、ラドフォード大学', now: '東京サンロッカーズ' },
  { name: '菅野 ブルース', highSchool: '明成高等学校', overseas: 'ステッソン大学', now: '千葉ジェッツ' },
  { name: '角野 亮伍', highSchool: '藤枝明誠高等学校', overseas: 'サザンニューハンプシャー大学', now: 'シーホース三河' },
  { name: '谷口 大智', highSchool: '洛南高等学校', overseas: 'サウスイースタン・オクラホマ州立大学', now: '群馬クレインサンダーズ' },
  { name: '大橋 大空', highSchool: '洛南高等学校', overseas: 'ブルーフィールド州立大学', now: '横浜エクセレンス' },
  { name: '鍵冨 太雅', highSchool: '福岡大学附属大濠高等学校', overseas: 'ボウドイン大学', now: 'ファイティングイーグルス名古屋' },
  { name: '田渡 凌', highSchool: '京北高等学校', overseas: 'ドミニカン大学カリフォルニア校', now: '愛媛オレンジバイキングス' },
  { name: '山崎 稜', highSchool: '昌平高等学校', overseas: 'タコマ・コミュニティ大学', now: '広島ドラゴンフライズ' },
  { name: '四家 魁人', highSchool: '福島県立福島南高等学校', overseas: 'フェアモント州立大学', now: '越谷アルファーズ' },
  { name: '須藤 タイレル拓', highSchool: '横浜清風高等学校', overseas: 'ガードナー・ウェブ大学', now: '滋賀レイクス' },
  { name: '木村 圭吾', highSchool: '八王子学園八王子高等学校', overseas: 'セントジョセフ大学', now: '神戸ストークス' },
  { name: '酒井 達晶', highSchool: '北陸学院高等学校', overseas: 'セントジョセフ大学、セントトーマス モア スクール', now: '金沢サムライズ' },
  { name: '山口 祐希', highSchool: '仙台市立仙台高等学校', overseas: 'オテロ短期大学、ファイファー大学', now: 'クラブでの所属は終了（最後は富山グラウジーズ）' },
];

const PREP_ROUTE: readonly Row[] = [
  { name: '並里 成', highSchool: '福岡第一高等学校', overseas: 'South Kent School', now: '横浜ビー・コルセアーズ' },
  { name: '崎濱 秀斗', highSchool: '福岡第一高等学校', overseas: 'セントトーマス モア スクール', now: '登録データ上は未確認' },
  { name: 'ホール 百音 アレックス', highSchool: '昌平高等学校', overseas: 'セントトーマス モア スクール', now: '京都ハンナリーズ' },
  { name: '石川 裕大', highSchool: '東京都私立帝京高等学校', overseas: 'Combine Academy', now: 'アースフレンズ東京Z' },
  { name: '猪狩 渉', highSchool: '秋田県立能代工業高等学校', overseas: 'IMGアカデミー（時期は未登録）', now: 'クラブでの所属は終了（最後は青森ワッツ）' },
];

const PRO_ROUTE: readonly Row[] = [
  { name: '河村 勇輝', highSchool: '福岡第一高等学校', overseas: 'メンフィス・グリズリーズ、シカゴ・ブルズなど', now: 'サンディエゴ・クリッパーズ' },
  { name: '馬場雄大', highSchool: '富山第一高校', overseas: 'テキサス・レジェンズ、メルボルン・ユナイテッド', now: '長崎ヴェルカ' },
  { name: '比江島慎', highSchool: '洛南高等学校', overseas: 'ブリスベン・ブレッツ', now: '宇都宮ブレックス' },
  { name: '安藤誓哉', highSchool: '明成高等学校', overseas: 'ハリファックス・レインメン、メラルコ・ボルツ', now: 'アルティーリ千葉' },
];

function RouteTable({ rows }: { rows: readonly Row[] }) {
  return (
    <table className="jbaListB-articleTable">
      <thead>
        <tr>
          <th>選手</th>
          <th>日本の高校</th>
          <th>海外での所属</th>
          <th>現在</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td>
              <PlayerLink name={row.name} />
            </td>
            <td>
              <OrgLink name={row.highSchool} />
            </td>
            <td>{row.overseas}</td>
            <td>{row.now}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Page() {
  return (
    <ColumnLayout
      slug={SLUG}
      related={[
        { label: 'B.LEAGUE選手の海外チーム・スクール別ランキング', href: '/rankings/overseas' },
        { label: '選手一覧', href: '/players' },
        { label: 'B.LEAGUE選手の出身大学ランキング', href: '/rankings/university' },
        { label: 'コラム：B.LEAGUE選手の出身大学', href: '/columns/university-trends' },
        { label: 'コラム：高校から大学を経ずにプロへ', href: '/columns/high-school-to-pro' },
      ]}
    >
      <section>
        <p>
          八村塁、渡邊雄太、河村勇輝。日本のバスケットボール選手が海外でプレーするのは、もう珍しいことではありません。では、日本の高校から海外に出た選手たちは、どんな道をたどってきたのでしょうか。
        </p>
        <p>
          Rosterlineに登録済みの選手のうち、<strong>日本の高校の在籍記録があり、海外の学校やクラブにも所属した記録がある選手は27人</strong>
          でした。経歴を並べると、海外に出るルートは大きく3つに分かれます。
        </p>
        <ul>
          <li>ルート1：米国の大学に進む（18人）</li>
          <li>ルート2：米国のプレップスクールなどに進む（7人、うち2人はルート1と重複）</li>
          <li>ルート3：プロになってから海外のクラブに挑む（8人、うち4人はルート1と重複）</li>
        </ul>
      </section>

      <section>
        <h2>ルート1：米国の大学に進む（18人）</h2>
        <p>最も多いのが、日本の高校から米国の大学に進むルートです。</p>
        <RouteTable rows={UNIVERSITY_ROUTE} />
        <p>
          大学から直接NBAへ進んだのは、八村塁（ゴンザガ大学）と渡邊雄太（ジョージ・ワシントン大学）の2人です。田臥勇太、富永啓生も、大学のあとに米国のプロのクラブに所属しています。
        </p>
        <p>
          一方、残る14人には海外のプロのクラブの記録がなく、<strong>米国の大学を経て、日本のクラブでプレーしています</strong>
          。米国の大学は「NBAへの道」だけでなく、大学時代の経験を積んで日本に戻る道としても選ばれていることが分かります。
        </p>
        <p>
          出身高校を見ると、明成高校（3人）、洛南高校（2人）、京北高校（2人）など、全国の強豪校が並びます。一方で、福島南、横浜清風など、出身者が少ない高校から米国の大学に進んだ選手もいます。
        </p>
      </section>

      <section>
        <h2>ルート2：米国のプレップスクールなどに進む（7人）</h2>
        <p>
          プレップスクールは、大学進学の準備として高校卒業後の1年ほどを過ごす米国の学校です。日本の高校の記録に加えて、プレップスクールなど米国の学校の在籍記録がある選手は7人です（ルート1の表にいるテーブス海・酒井達晶を含む）。猪狩渉のIMGアカデミーは在籍の時期が登録されておらず、高校卒業直後かどうかは確認できていません。
        </p>
        <RouteTable rows={PREP_ROUTE} />
        <p>
          並里成は、福岡第一高校からSouth Kent Schoolを経て、宇都宮ブレックスでプロのキャリアを始めています。セントトーマス モア スクールには、崎濱秀斗、ホール百音アレックス、酒井達晶の3人の記録があり、登録データの中では最も多いプレップスクールです。
        </p>
      </section>

      <section>
        <h2>ルート3：プロになってから海外のクラブへ（8人）</h2>
        <p>
          日本でプロになってから海外のクラブに移ったのは、河村勇輝、馬場雄大、比江島慎、安藤誓哉の4人です（米国の大学から米国のプロに進んだ八村塁・渡邊雄太・田臥勇太・富永啓生を加えると8人）。
        </p>
        <RouteTable rows={PRO_ROUTE} />
        <ul>
          <li>
            <strong>河村勇輝</strong>：福岡第一高校から三遠ネオフェニックス、横浜ビー・コルセアーズを経て、2024年にメンフィス・グリズリーズへ。
          </li>
          <li>
            <strong>馬場雄大</strong>：筑波大学からアルバルク東京を経て、2019年からテキサス・レジェンズ（Gリーグ）、メルボルン・ユナイテッド（オーストラリア）でプレー。2023年に長崎ヴェルカへ。
          </li>
          <li>
            <strong>比江島慎</strong>：青山学院大学からシーホース三河、宇都宮ブレックスを経て、2018年にオーストラリアのブリスベン・ブレッツへ。その後、宇都宮ブレックスに戻っています。
          </li>
          <li>
            <strong>安藤誓哉</strong>：明治大学からカナダのハリファックス・レインメンへ進み、2015年に宇都宮ブレックスへ。フィリピンのメラルコ・ボルツの記録もあります。
          </li>
        </ul>
        <p>
          4人とも、海外のあと日本のクラブに戻るか、海外で続けるかを選んでいます。日本でプロの実績を積んでから挑戦するルートは、高校や大学の段階で海外に出るルートとは違う選択肢です。
        </p>
      </section>

      <section>
        <h2>27人は今どこにいるか</h2>
        <p>
          27人のうち22人は、現在B.PREMIERかB.ONEのクラブに所属しています。海外でプレーを続けているのは八村塁と河村勇輝の2人です。山口祐希と猪狩渉はB.LEAGUEのクラブでの所属が終わっており、崎濱秀斗は登録データ上で現在の所属を確認できていません。
        </p>
        <p>
          つまり、海外に出た選手の多くは、<strong>その経験を持って日本のリーグに戻ってきている</strong>
          ことになります。海外経験は、日本のトップリーグでプレーする選手の経歴の一部として、すでに定着しつつあるといえそうです。
        </p>
      </section>

      <section>
        <h2>まとめ</h2>
        <ul>
          <li>日本の高校を経て海外の学校・クラブに所属した登録選手は27人</li>
          <li>最も多いのは米国の大学に進むルート（18人）で、そのうち14人は海外のプロを経ずに日本のクラブでプレーしている</li>
          <li>プレップスクールを経るルート、日本でプロになってから海外に挑むルートもある</li>
          <li>27人のうち22人は、現在B.PREMIER・B.ONEでプレーしている</li>
        </ul>
        <p>
          それぞれの選手の経歴は、出典つきで選手ページにまとめています。気になる選手のページから、海外での所属の前後をたどってみてください。
        </p>
      </section>

      <section>
        <h2>集計の前提</h2>
        <ul style={{ fontSize: 13, color: '#5B6B7A' }}>
          <li>本サイトに登録済み（確認済みのデータ）の選手だけを数えています。登録されていない選手や、海外での所属が登録されていない選手は含まれません。数字は2026年12月14日時点の登録データです。</li>
          <li>対象は、日本の高校の在籍記録と、海外の学校・クラブの在籍記録の両方がある選手です。海外で育った選手や、日本の高校の記録がない選手は含めていません。</li>
          <li>海外での所属のうち、時期が登録されていない記録もあります。そのため、表の「海外での所属」は時期の順に並んでいるとは限りません。</li>
          <li>「現在」は、本サイトに登録されている直近の所属です。</li>
        </ul>
      </section>
    </ColumnLayout>
  );
}
