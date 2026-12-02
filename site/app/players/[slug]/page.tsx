/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  getPlayer,
  getSources,
  masterApprovals,
  masterPublication,
  organizationDisplayName,
  organizationSlugFor,
  playerContext,
  players,
  getCurrentCareer,
} from '../../public-data';
import { schoolmatesOf, schoolsOf, teammatesOf } from '../../organization-relations';
import { isNationalTeamPlayer, NATIONAL_TEAM_2026 } from '../../national-team';
import { CareerGantt } from './CareerGantt';
import { playerSummary } from './summary';
import { baseOpenGraph, JsonLd, playerJsonLd, playerPageMeta, SiteBreadcrumb, SiteFooter, SiteHeader, isPlayerIndexable } from '../../seo';
import { relatedRankingsForPlayer } from '../../related-rankings';
import { ShareButtons } from '../../ShareButtons';
import { siteUrl } from '../../site-url';

export function generateStaticParams() {
  return players.map((player) => ({ slug: player.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const player = getPlayer(slug);

  if (!player) return {};

  const sourceCount = new Set([
    ...player.facts.flatMap((fact) => fact.sourceIds),
    ...player.careers.flatMap((career) => career.sourceIds),
    ...player.aliases.flatMap((alias) => alias.sourceIds),
  ]).size;
  const { title, description } = playerPageMeta(player, sourceCount);

  return {
    title,
    description,
    alternates: { canonical: `/players/${player.slug}` },
    ...(isPlayerIndexable(player) ? {} : { robots: { index: false, follow: true } }),
    openGraph: { ...baseOpenGraph, title, description, url: `/players/${player.slug}`, type: 'profile' },
  };
}

// 同じ出身校の選手として、1校あたりに表示する人数（残りは学校ページへのリンクで案内する）。
const SCHOOLMATES_PER_SCHOOL = 6;
// 今のチームメイトとして表示する人数（残りはクラブページへのリンクで案内する）。
const TEAMMATES_LIMIT = 12;

function EvidenceLinks({ sourceIds }: { sourceIds: readonly string[] }) {
  const evidence = getSources(sourceIds);
  if (!evidence.length) return null;
  return (
    <div className="jbaListB-evidenceLinks" aria-label="この項目の出典">
      {evidence.map((source) => (
        <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>
          出典 {source.id} <ArrowUpRight size={12} />
        </a>
      ))}
    </div>
  );
}

export default async function PlayerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const player = getPlayer(slug);
  if (!player) notFound();
  if (slug !== player.slug) permanentRedirect(`/players/${player.slug}`);

  const sourceIds = [...new Set([
    ...player.facts.flatMap((fact) => fact.sourceIds),
    ...player.careers.flatMap((career) => career.sourceIds),
    ...player.aliases.flatMap((alias) => alias.sourceIds),
  ])];
  const playerSources = getSources(sourceIds);
  const currentCareer = getCurrentCareer(player);
  const currentSlug = currentCareer ? organizationSlugFor(currentCareer.organizationId) : undefined;
  const schoolmateGroups = schoolsOf(player)
    .map((school) => ({ school, schoolmates: schoolmatesOf(player, school) }))
    .filter(({ schoolmates }) => schoolmates.length > 0);
  const { club: currentClub, teammates } = teammatesOf(player);
  const relatedRankings = relatedRankingsForPlayer(player.slug);
  const summary = playerSummary(player);

  return (
    <main className="jbaListB-page">
      <JsonLd data={playerJsonLd(player, organizationSlugFor)} />
      <SiteHeader active="players" />
      <SiteBreadcrumb crumbs={[{ label: '選手一覧', href: '/players' }, { label: player.name }]} />

      <div className="jbaListB-main">
        <header className="jbaListB-detailHeader">
          <p className="jbaListB-eyebrow">Person · {player.id}</p>
          <h1 className="jbaListB-detailTitle">{player.name}</h1>
          {currentCareer?.organization ? (
            <p className="jbaListB-currentClub">
              <span className="jbaListB-currentBadge">現所属</span>
              {currentSlug ? (
                <a href={`/organizations/${currentSlug}`} className="jbaListB-currentClubName">{currentCareer.organization}</a>
              ) : (
                <strong className="jbaListB-currentClubName">{currentCareer.organization}</strong>
              )}
              <span className="jbaListB-currentClubPeriod">{currentCareer.period}</span>
            </p>
          ) : null}
          <div className="jbaListB-statusRow">
            {isNationalTeamPlayer(player.id) ? (
              <a
                href="/players?team=national"
                className="jbaListB-pill jbaListB-nationalBadge"
                style={{ marginLeft: 0, marginRight: 6 }}
                title={`${NATIONAL_TEAM_2026.period}の招集メンバー（出典：${NATIONAL_TEAM_2026.sourceLabel}）`}
              >
                日本代表（{NATIONAL_TEAM_2026.calledAt}招集）
              </a>
            ) : null}
            <span className={`jbaListB-pill ${player.dataStatus === 'master' ? 'jbaListB-statusMaster' : 'jbaListB-statusCandidate'}`}>
              {player.dataStatus === 'master' ? `Master・承認済み・${player.approvalId}` : '候補データ・出典あり・正式承認前'}
            </span>
          </div>
          <ShareButtons url={`${siteUrl}/players/${player.slug}`} text={playerPageMeta(player, playerSources.length).title} />
        </header>

        {summary.length > 0 && (
          <section className="jbaListB-section jbaListB-about">
            <div className="jbaListB-sectionHead">
              <p className="jbaListB-eyebrow">Summary</p>
              <h2>経歴の概要</h2>
            </div>
            <p>{summary.join('')}</p>
            <p className="jbaListB-ganttUndated">出典で確認できた経歴だけをもとにまとめています。</p>
          </section>
        )}

        <section className="jbaListB-section">
          <div className="jbaListB-sectionHead">
            <p className="jbaListB-eyebrow">Source-based facts</p>
            <h2>確認できた情報</h2>
          </div>
          <div className="jbaListB-factGrid">
            {player.facts.map((fact) => (
              <article className="jbaListB-factCard" key={`${fact.label}-${fact.context}`}>
                <span className="jbaListB-factLabel">{fact.label}</span>
                <strong className="jbaListB-factValue">{fact.value}</strong>
                <p className="jbaListB-factContext">{fact.context}</p>
                <EvidenceLinks sourceIds={fact.sourceIds} />
              </article>
            ))}
          </div>
        </section>

        {player.aliases.length > 0 && (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHead">
              <p className="jbaListB-eyebrow">Name history</p>
              <h2>登録名の履歴</h2>
            </div>
            <div className="jbaListB-factGrid">
              {player.aliases.map((alias) => (
                <article className="jbaListB-aliasCard" key={`${alias.period}-${alias.value}`}>
                  <span className="jbaListB-aliasMeta">{alias.period} · {alias.label}</span>
                  <strong className="jbaListB-aliasValue">{alias.value}</strong>
                  <p className="jbaListB-aliasNote">過去の氏名は上書きせず、時点別に表示しています。</p>
                  <EvidenceLinks sourceIds={alias.sourceIds} />
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="jbaListB-section">
          <div className="jbaListB-sectionHead">
            <p className="jbaListB-eyebrow">Career snapshot</p>
            <h2>経歴</h2>
          </div>
          <CareerGantt careers={player.careers} />
          <div className="jbaListB-timeline">
            {player.careers.map((career) => {
              const organizationSlug = organizationSlugFor(career.organizationId);
              return (
                <div
                  className={`jbaListB-timelineRow ${career === currentCareer ? 'jbaListB-timelineRowCurrent' : ''}`}
                  key={`${career.period}-${career.organization ?? career.detail}`}
                >
                  <span className="jbaListB-timelineYear">{career.period}</span>
                  <div className="jbaListB-timelineDotCol">
                    <span className={`jbaListB-timelineDot ${career.status === 'hold' ? 'jbaListB-timelineDotMuted' : ''}`} />
                  </div>
                  <div className="jbaListB-timelineBody">
                    {career.organization ? (
                      organizationSlug ? (
                        <a href={`/organizations/${organizationSlug}`} className="jbaListB-timelineOrg">{career.organization}</a>
                      ) : (
                        <strong className="jbaListB-timelineOrg">{career.organization}</strong>
                      )
                    ) : (
                      <strong className="jbaListB-timelineHold">確認中</strong>
                    )}
                    {career === currentCareer ? <span className="jbaListB-currentBadge">現所属</span> : null}
                    <p className="jbaListB-timelineDetail">{career.detail}</p>
                    <EvidenceLinks sourceIds={career.sourceIds} />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="jbaListB-ganttUndated">クラブ名は現在の登録名で表示しています。改称前の名称（例：サンロッカーズ渋谷、西宮ストークス）は、在籍当時の表記と異なる場合があります。</p>
        </section>

        {currentClub && teammates.length > 0 ? (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHead">
              <p className="jbaListB-eyebrow">Teammates</p>
              <h2>今のチームメイト</h2>
            </div>
            <div className="jbaListB-schoolmates">
              <h3 className="jbaListB-breakdownTitle">
                <a href={`/organizations/${currentClub.slug}`}>{organizationDisplayName(currentClub)}</a>
              </h3>
              <div className="jbaListB-rosterList">
                {teammates.slice(0, TEAMMATES_LIMIT).map((other) => (
                  <a href={`/players/${other.slug}`} className="jbaListB-rosterRow" key={other.id}>
                    <span className="jbaListB-rosterNumber">{other.dataStatus === 'master' ? 'M' : '—'}</span>
                    <div>
                      <strong className="jbaListB-rosterName">{other.name}</strong>
                      <p className="jbaListB-rosterMeta">{playerContext(other)}</p>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
              {teammates.length > TEAMMATES_LIMIT ? (
                <a href={`/organizations/${currentClub.slug}`} className="jbaListB-moreLink">
                  {currentClub.name}の選手をすべて見る（{teammates.length + 1}人）
                </a>
              ) : null}
            </div>
            <p className="jbaListB-reviewNote">
              本サイトに登録済みの選手のうち、登録データ上の直近の所属が同じクラブで、所属の終了が記録されていない選手です。生年の近い選手から順に表示しています。
            </p>
          </section>
        ) : null}

        {schoolmateGroups.length > 0 ? (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHead">
              <p className="jbaListB-eyebrow">Schoolmates</p>
              <h2>同じ出身校の選手</h2>
            </div>
            {schoolmateGroups.map(({ school, schoolmates }) => (
              <div className="jbaListB-schoolmates" key={school.id}>
                <h3 className="jbaListB-breakdownTitle">
                  <a href={`/organizations/${school.slug}`}>{organizationDisplayName(school)}</a>
                </h3>
                <div className="jbaListB-rosterList">
                  {schoolmates.slice(0, SCHOOLMATES_PER_SCHOOL).map((other) => (
                    <a href={`/players/${other.slug}`} className="jbaListB-rosterRow" key={other.id}>
                      <span className="jbaListB-rosterNumber">{other.dataStatus === 'master' ? 'M' : '—'}</span>
                      <div>
                        <strong className="jbaListB-rosterName">{other.name}</strong>
                        <p className="jbaListB-rosterMeta">{playerContext(other)}</p>
                      </div>
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
                {schoolmates.length > SCHOOLMATES_PER_SCHOOL ? (
                  <a href={`/organizations/${school.slug}`} className="jbaListB-moreLink">
                    {school.name}の選手をすべて見る（{schoolmates.length + 1}人）
                  </a>
                ) : null}
              </div>
            ))}
            <p className="jbaListB-reviewNote">
              本サイトに登録済みの選手のうち、同じ学校に在籍記録のある選手です。在籍時期や生年の近い選手から順に表示しています。
            </p>
          </section>
        ) : null}

        {relatedRankings.length > 0 ? (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHead">
              <p className="jbaListB-eyebrow">Rankings</p>
              <h2>関連ランキング</h2>
            </div>
            <ul className="jbaListB-breakdownList">
              {relatedRankings.map((ranking, index) => (
                <li key={`${ranking.href}-${index}`}>
                  <a href={ranking.href} className="jbaListB-breakdownItem">
                    <span>{ranking.label}</span>
                    {ranking.note ? <span className="jbaListB-breakdownCount">{ranking.note}</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="jbaListB-section">
          <div className="jbaListB-sectionHead">
            <p className="jbaListB-eyebrow">Sources</p>
            <h2>この人物に使用した資料</h2>
          </div>
          <div className="jbaListB-sourceList">
            {playerSources.map((source) => (
              <a href={source.url} target="_blank" rel="noreferrer" className="jbaListB-sourceRow" key={source.id}>
                <span className="jbaListB-sourceId">{source.id}</span>
                <div>
                  <strong className="jbaListB-sourceTitle">{source.title}</strong>
                  <p className="jbaListB-sourceMeta">{source.publisher} · {player.sourceLocations?.[source.id] ?? source.location} · 確認日 {source.accessedAt}</p>
                </div>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
          <p className={`jbaListB-reviewNote ${player.dataStatus === 'master' ? 'jbaListB-reviewNoteMaster' : ''}`}>
            {player.dataStatus === 'master'
              ? `このページはGovernance v1.0のHuman approvalを経たMaster Dataです。承認日 ${(masterApprovals as Record<string, { approvedAt: string }>)[player.approvalId ?? '']?.approvedAt ?? masterPublication.approvedAt}${(player.enrichmentApprovalIds ?? []).length > 0 ? `（経歴の追加承認 ${(player.enrichmentApprovalIds ?? []).map((id) => (masterApprovals as Record<string, { approvedAt: string }>)[id]?.approvedAt ?? id).join('、')}）` : ''}。未解決のHOLD項目は掲載していません。`
              : 'このページはCANDIDATE段階のデータです。出典を伴うREADY_FOR_VERIFIED_REVIEW判定の項目のみを表示していますが、Yuichiによる正式承認（Governance v1.0のVERIFIED・Human approvalを経たMaster化）前の情報です。'}
          </p>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
