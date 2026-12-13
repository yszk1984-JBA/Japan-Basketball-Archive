/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import type { Metadata } from 'next';
import { baseOpenGraph, breadcrumbJsonLd, JsonLd, SiteBreadcrumb, SiteFooter, SiteHeader, siteUrl } from '../seo';
import { AffiliateNotice } from '../affiliate/AffiliateSlot';
import { TableWithAffiliate } from '../affiliate/TableWithAffiliate';
import { ShareButtons } from '../ShareButtons';
import {
  activeTopLeaguePlayerCount,
  buildRanking,
  leagueLabel,
  RANKING_META,
  rankingAsOf,
  siblingKind,
  type RankingKind,
  type RankingRow,
} from './ranking-data';

function texts(kind: RankingKind) {
  const { label, league } = RANKING_META[kind];
  if (league) {
    const name = leagueLabel(league);
    const reading = league === 'PREMIER' ? 'Bプレミア' : 'Bワン';
    const clubs = league === 'PREMIER' ? 26 : 25;
    return {
      title: `${name}選手の出身${label}ランキング【2026-27】`,
      description: `2026-27シーズンに${name}（${reading}）の${clubs}クラブでプレーする選手が、どの${label}の出身かを人数の多い順にまとめました。学校ごとに選手名と所属クラブも掲載しています。`,
    };
  }
  const title = `B.LEAGUE選手の出身${label}ランキング`;
  const description = `現在B.PREMIER・B.ONEでプレーする選手の出身${label}を、人数の多い順に掲載しています。本サイトに登録済みの選手から集計し、各選手の経歴は出典つきで確認できます。`;
  return { title, description };
}

// 組織ページ・選手ページから関連ランキングへリンクする際に使うタイトル（related-rankings.ts）。
export function rankingTitle(kind: RankingKind): string {
  return texts(kind).title;
}

export function rankingMetadata(kind: RankingKind): Metadata {
  const { title, description } = texts(kind);
  const { path } = RANKING_META[kind];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title, description, url: path },
  };
}

// シェア文言：「B.LEAGUE選手の出身高校ランキング｜1位は〇〇（現役N人）」。同率1位は「・」でつなぐ。
function shareText(kind: RankingKind, rows: readonly RankingRow[]): string {
  const { title } = texts(kind);
  const leaders = rows.filter((row) => row.rank === 1);
  if (!leaders.length) return title;
  return `${title}｜1位は${leaders.map((row) => row.name).join('・')}（現役${leaders[0].active}人）`;
}

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.slice(0, 10).split('-');
  return `${year}年${Number(month)}月${Number(day)}日`;
}

export function RankingPage({ kind }: { kind: RankingKind }) {
  const { label, path, league } = RANKING_META[kind];
  const { title } = texts(kind);
  const rows = buildRanking(kind);
  const otherKind = siblingKind(kind);
  const leagueName = leagueLabel(league);
  const breadcrumbLabel = league ? `${leagueName}の出身${label}` : `出身${label}`;
  const crumbs = [
    { name: 'ホーム', path: '/' },
    { name: 'ランキング', path: '/rankings' },
    { name: title, path },
  ];

  return (
    <main className="jbaListB-page">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            breadcrumbJsonLd(crumbs),
            {
              '@type': 'ItemList',
              name: title,
              itemListOrder: 'https://schema.org/ItemListOrderDescending',
              numberOfItems: rows.length,
              itemListElement: rows.slice(0, 50).map((row, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: row.name,
                ...(row.slug ? { url: `${siteUrl}/organizations/${row.slug}` } : {}),
              })),
            },
          ],
        }}
      />
      <SiteHeader active="rankings" />

      <SiteBreadcrumb crumbs={[{ label: 'ランキング', href: '/rankings' }, { label: breadcrumbLabel }]} />

      <div className="jbaListB-main">
        <div>
          <p className="jbaListB-eyebrow">Ranking</p>
          <h1 className="jbaListB-h1">{title}</h1>
        </div>

        <div>
          <p className="jbaListB-lede">
            現在{leagueName}のクラブに所属している選手（本サイトに登録済みの{activeTopLeaguePlayerCount(league)}
            人）が、どの{label}の出身かを数えました。{rows.length}校を、現役選手の多い順に掲載しています。
            {league ? '学校名の下に、その学校出身の選手と現在の所属クラブを並べています。' : null}
          </p>
          <ShareButtons url={`${siteUrl}${path}`} text={shareText(kind, rows)} hashtags={['Bリーグ']} />
          <p className="jbaListB-rankOther">
            <a href={RANKING_META[otherKind].path}>
              {league ? `${leagueName}選手の` : ''}出身{RANKING_META[otherKind].label}ランキングを見る →
            </a>
          </p>
        </div>

        <AffiliateNotice pageType="ranking" pageKey={kind} />

        <TableWithAffiliate
          slot="ranking-inline"
          pageType="ranking"
          pageKey={kind}
          header={
          <div className="jbaListB-tableHead jbaListB-rankGrid">
            <div>順位</div>
            <div>{label}</div>
            <div className="jbaListB-rankNum">現役選手</div>
            <div className="jbaListB-rankNum">登録出身者</div>
          </div>
          }
          rows={rows.map((row) => {
            const cells = (
              <>
                <div className="jbaListB-rankPos">{row.rank}</div>
                <div>
                  <div className="jbaListB-rowName">{row.name}</div>
                  {row.currentNameNote ? <div className="jbaListB-rankCurrent">{row.currentNameNote}</div> : null}
                  {league ? (
                    <div className="jbaListB-rankPlayers">
                      {row.activePlayers.map((player) => `${player.name}（${player.club}）`).join('、')}
                    </div>
                  ) : null}
                </div>
                <div className="jbaListB-rankNum">
                  <strong>{row.active}</strong>人
                </div>
                <div className="jbaListB-rankNum jbaListB-rowMuted">{row.total}人</div>
              </>
            );
            return row.slug ? (
              <a href={`/organizations/${row.slug}`} key={row.organizationId} className="jbaListB-row jbaListB-rankGrid">
                {cells}
              </a>
            ) : (
              <div key={row.organizationId} className="jbaListB-row jbaListB-rankGrid">
                {cells}
              </div>
            );
          })}
        />

        <div className="jbaListB-rankNotes">
          <p>集計の前提（{formatDate(rankingAsOf())}時点の登録データ）</p>
          <ul>
            <li>本サイトに登録済み（確認済みのデータ）の選手だけを数えています。登録されていない選手は含まれないため、実際の人数より少ない場合があります。</li>
            <li>「現役選手」は、現在の所属が2026-27シーズンの{leagueName}のクラブである選手です。</li>
            <li>「登録出身者」は、その{label}の在籍記録がある選手の人数で、引退した選手やB3・海外などでプレーする選手も含みます。</li>
            <li>改称や統合をした{label}は、資料に書かれた当時の名称で掲載し、現在の名称を書き添えています。</li>
          <li>
              ランキング・表は、出典を付ければ自由に引用できます（<a href="/citation">引用・データ利用について</a>）。
            </li>
          </ul>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
