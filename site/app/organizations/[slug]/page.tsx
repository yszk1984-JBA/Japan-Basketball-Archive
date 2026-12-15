/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  getOrganization,
  getOrganizationPlayers,
  getCurrentCareer,
  getOrganizationSourceIds,
  getSources,
  organizationDisplayName,
  organizationSlugAliases,
  organizations,
  playerContext,
  type PublicOrganization,
  type PublicPlayer,
} from '../../public-data';
import {
  clubBreakdown,
  isSchoolOrganization,
  latestClubOf,
  organizationNames,
  schoolBreakdown,
  schoolsOf,
  type OrganizationCount,
} from '../../organization-relations';
import { baseOpenGraph, isOrganizationIndexable, JsonLd, organizationJsonLd, organizationKind, organizationPageMeta, SiteBreadcrumb, SiteFooter, SiteHeader } from '../../seo';
import { relatedRankingsForOrganization } from '../../related-rankings';
import { AffiliateNotice, AffiliateSlot } from '../../affiliate/AffiliateSlot';
import { ShareButtons } from '../../ShareButtons';
import { siteUrl } from '../../site-url';

// この組織での在籍期間（複数回在籍した場合は並べる）。一覧の「現在の所属」ではなく、
// このページの組織との関係を示す。
function periodsAt(player: PublicPlayer, organizationId: string): string {
  const periods = player.careers
    .filter((career) => career.organizationId === organizationId)
    .map((career) => career.period);
  return periods.length > 0 ? `在籍 ${periods.join('、')}` : playerContext(player);
}

// この組織での在籍の最終年（複数回在籍した場合は最も新しい年）。終了年が未登録ならnull。
// クラブ（seasonStart=true）では、終了年のない在籍を開始年のシーズン（開始年＋1年）で数える
// （例：「2016年〜」＝2016-17シーズン＝B.LEAGUE開幕以降）。学校では推定しない。
function lastYearAt(player: PublicPlayer, organizationId: string, seasonStart = false): number | null {
  const years = player.careers
    .filter((career) => career.organizationId === organizationId)
    .map((career) =>
      typeof career.endYear === 'number'
        ? career.endYear
        : seasonStart && typeof career.startYear === 'number'
          ? career.startYear + 1
          : null,
    )
    .filter((year): year is number => year !== null);
  return years.length > 0 ? Math.max(...years) : null;
}

// 在籍の新しい順（最終年の降順）。最終年が未登録の選手は最後、同じ年は名前順。
function sortByRecent(players: readonly PublicPlayer[], organizationId: string, seasonStart = false): PublicPlayer[] {
  return [...players].sort((left, right) => {
    const a = lastYearAt(left, organizationId, seasonStart);
    const b = lastYearAt(right, organizationId, seasonStart);
    if (a !== b) {
      if (a === null) return 1;
      if (b === null) return -1;
      return b - a;
    }
    return left.name.localeCompare(right.name, 'ja');
  });
}

// 学校ページの「在籍した年代」：在籍の最終年を10年ごとにまとめた人数（新しい年代から）。
function decadeCounts(players: readonly PublicPlayer[], organizationId: string) {
  const counts = new Map<number, number>();
  let unknown = 0;
  for (const player of players) {
    const year = lastYearAt(player, organizationId);
    if (year === null) {
      unknown += 1;
    } else {
      const decade = Math.floor(year / 10) * 10;
      counts.set(decade, (counts.get(decade) ?? 0) + 1);
    }
  }
  return { decades: [...counts.entries()].sort((a, b) => b[0] - a[0]), unknown };
}

type RosterGroup = {
  readonly key: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly badge: string;
  readonly current?: boolean;
  readonly players: readonly PublicPlayer[];
};

function RosterSection({
  group,
  organization,
  isSchool,
}: {
  group: RosterGroup;
  organization: PublicOrganization;
  isSchool: boolean;
}) {
  if (group.players.length === 0) return null;
  return (
    <section className="jbaListB-section">
      <div className="jbaListB-sectionHeading">
        <div className="jbaListB-sectionHead">
          <p className="jbaListB-eyebrow">{group.eyebrow}</p>
          <h2>{group.title}</h2>
        </div>
        <span className="jbaListB-note">{group.players.length}人</span>
      </div>
      <div className="jbaListB-rosterList">
        {group.players.map((player) => {
          const relation = relationNote(player, organization, isSchool);
          return (
            <a
              href={`/players/${player.slug}`}
              className={group.current ? 'jbaListB-rosterRow jbaListB-rosterRowCurrent' : 'jbaListB-rosterRow'}
              key={player.id}
            >
              <span className="jbaListB-rosterNumber">{group.badge}</span>
              <div>
                <strong className="jbaListB-rosterName">{player.name}</strong>
                <p className="jbaListB-rosterMeta">{periodsAt(player, organization.id)}</p>
                {relation ? <p className="jbaListB-rosterRelation">{relation}</p> : null}
              </div>
              <ArrowUpRight size={16} />
            </a>
          );
        })}
      </div>
    </section>
  );
}

// 名簿の1行に添える関係情報。クラブページでは出身校、学校ページでは直近の所属クラブ。
function relationNote(player: PublicPlayer, organization: PublicOrganization, isSchool: boolean): string | null {
  if (isSchool) {
    const club = latestClubOf(player);
    if (!club || club.id === organization.id) return null;
    return `${getCurrentCareer(player) ? '現所属' : '直近の所属'}：${organizationNames([club])}`;
  }
  const schools = schoolsOf(player).filter((school) => school.id !== organization.id);
  return schools.length > 0 ? `出身：${organizationNames(schools)}` : null;
}

// 「福岡第一高等学校（3人）、…」のような上位の要約（descriptionに使う）。
function topList(counts: readonly OrganizationCount[], limit = 3): string {
  return counts
    .slice(0, limit)
    .map(({ organization, count }) => `${organization.name}（${count}人）`)
    .join('、');
}

function pageHighlights(organization: PublicOrganization, relatedPlayers: readonly PublicPlayer[]): string | undefined {
  if (isSchoolOrganization(organization)) {
    const { clubs } = clubBreakdown(relatedPlayers);
    return clubs.length > 0 ? `主な所属クラブ：${topList(clubs)}` : undefined;
  }
  if (organizationKind(organization) !== 'club') return undefined;
  const { highSchools, universities } = schoolBreakdown(relatedPlayers, organization.id);
  const parts = [
    highSchools.length > 0 ? `主な出身高校：${topList(highSchools)}` : '',
    universities.length > 0 ? `主な出身大学：${topList(universities)}` : '',
  ].filter(Boolean);
  return parts.length > 0 ? parts.join('。') : undefined;
}

// 出身校・所属クラブの内訳（人数つきのリンク一覧）。
function BreakdownList({ title, counts }: { title: string; counts: readonly OrganizationCount[] }) {
  if (counts.length === 0) return null;
  return (
    <div className="jbaListB-breakdown">
      <h3 className="jbaListB-breakdownTitle">{title}</h3>
      <ul className="jbaListB-breakdownList">
        {counts.map(({ organization, count }) => (
          <li key={organization.id}>
            <a href={`/organizations/${organization.slug}`} className="jbaListB-breakdownItem">
              <span>{organizationDisplayName(organization)}</span>
              <span className="jbaListB-breakdownCount">{count}人</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatYearMonth(value: string): string {
  const [year, month] = value.split('-');
  return month ? `${year}年${Number(month)}月` : `${year}年`;
}

export function generateStaticParams() {
  return [
    ...organizations.map((organization) => ({ slug: organization.slug })),
    ...Object.keys(organizationSlugAliases).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const organization = getOrganization(slug);

  if (!organization) return {};

  const relatedPlayers = getOrganizationPlayers(organization.id);
  const playerCount = relatedPlayers.length;
  const currentCount = relatedPlayers.filter(
    (player) => player.dataStatus === 'master' && getCurrentCareer(player)?.organizationId === organization.id,
  ).length;
  const { title, description } = organizationPageMeta(
    organization,
    playerCount,
    pageHighlights(organization, relatedPlayers),
    currentCount,
  );

  return {
    title,
    description,
    alternates: { canonical: `/organizations/${organization.slug}` },
    ...(isOrganizationIndexable(playerCount) ? {} : { robots: { index: false, follow: true } }),
    openGraph: { ...baseOpenGraph, title, description, url: `/organizations/${organization.slug}` },
  };
}

export default async function OrganizationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const organization = getOrganization(slug);
  if (!organization) notFound();
  if (slug !== organization.slug) permanentRedirect(`/organizations/${organization.slug}`);

  const relatedPlayers = getOrganizationPlayers(organization.id);
  const allMasterPlayers = relatedPlayers.filter((player) => player.dataStatus === 'master');
  // クラブページでは、今このクラブに所属している選手（終了年のない在籍）を先に分けて表示する。
  const isCurrentHere = (player: PublicPlayer) => getCurrentCareer(player)?.organizationId === organization.id;
  const currentPlayers = allMasterPlayers.filter(isCurrentHere);
  const masterPlayers = allMasterPlayers.filter((player) => !isCurrentHere(player));
  const candidatePlayers = relatedPlayers.filter((player) => player.dataStatus === 'candidate');
  const organizationSources = getSources(getOrganizationSourceIds(organization.id));
  const isSchool = isSchoolOrganization(organization);
  // 学校ページ：現役（今クラブに所属）／クラブでの所属が終わった選手／クラブ所属の記録がない選手。
  // クラブページ：現在の所属選手／過去の在籍者（B.LEAGUE開幕＝2016-17シーズン以降・それ以前・時期未確認）。
  // いずれも在籍の新しい順。区別は本サイトに登録済みの経歴による。
  const rosterGroups: RosterGroup[] = isSchool
    ? [
        {
          key: 'active',
          eyebrow: 'Active',
          title: '現役の選手（クラブに所属中）',
          badge: '現',
          current: true,
          players: sortByRecent(allMasterPlayers.filter((player) => getCurrentCareer(player)), organization.id),
        },
        {
          key: 'former',
          eyebrow: 'Former',
          title: 'クラブでの所属が終わった選手',
          badge: 'OB',
          players: sortByRecent(
            allMasterPlayers.filter((player) => !getCurrentCareer(player) && latestClubOf(player)),
            organization.id,
          ),
        },
        {
          key: 'other',
          eyebrow: 'Other',
          title: 'クラブ所属の記録がない選手',
          badge: '—',
          players: sortByRecent(
            allMasterPlayers.filter((player) => !getCurrentCareer(player) && !latestClubOf(player)),
            organization.id,
          ),
        },
      ]
    : [
        { key: 'current', eyebrow: 'Current roster', title: '現在の所属選手', badge: '現', current: true, players: sortByRecent(currentPlayers, organization.id, true) },
        {
          key: 'past-b',
          eyebrow: 'Former players',
          title: currentPlayers.length > 0 ? '過去に在籍した選手（B.LEAGUE開幕以降）' : '在籍した選手（B.LEAGUE開幕以降）',
          badge: 'OB',
          players: sortByRecent(
            masterPlayers.filter((player) => (lastYearAt(player, organization.id, true) ?? 0) >= 2017),
            organization.id,
            true,
          ),
        },
        {
          key: 'past-pre',
          eyebrow: 'Before B.LEAGUE',
          title: currentPlayers.length > 0 ? '過去に在籍した選手（B.LEAGUE開幕前）' : '在籍した選手（B.LEAGUE開幕前）',
          badge: 'OB',
          players: sortByRecent(
            masterPlayers.filter((player) => {
              const year = lastYearAt(player, organization.id, true);
              return year !== null && year < 2017;
            }),
            organization.id,
            true,
          ),
        },
        {
          key: 'past-unknown',
          eyebrow: 'Period unknown',
          title: currentPlayers.length > 0 ? '過去に在籍した選手（在籍時期が未確認）' : '在籍した選手（在籍時期が未確認）',
          badge: 'OB',
          players: masterPlayers
            .filter((player) => lastYearAt(player, organization.id, true) === null)
            .sort((left, right) => left.name.localeCompare(right.name, 'ja')),
        },
      ];
  // 在籍の年が分かる選手が半分に満たない学校（大学に多い）では、年代別の人数は出さない。
  const decadeData = isSchool ? decadeCounts(allMasterPlayers, organization.id) : null;
  const decades = decadeData && decadeData.unknown * 2 <= allMasterPlayers.length ? decadeData : null;
  const isClub = organizationKind(organization) === 'club';
  const schools = isClub ? schoolBreakdown(relatedPlayers, organization.id) : null;
  const clubs = isSchool ? clubBreakdown(relatedPlayers) : null;
  const relatedRankings = relatedRankingsForOrganization(organization.slug);

  return (
    <main className="jbaListB-page">
      <JsonLd data={organizationJsonLd(organization)} />
      <SiteHeader active="organizations" />
      <SiteBreadcrumb crumbs={[{ label: '組織一覧', href: '/organizations' }, { label: organization.name }]} />

      <div className="jbaListB-main">
        <header className="jbaListB-detailHeader">
          <p className="jbaListB-eyebrow">Organization · {organization.id}</p>
          <h1 className="jbaListB-detailTitle">{organization.name}</h1>
          {organization.currentName ? (
            <p className="jbaListB-currentName">
              {organization.currentName.label}：<strong>{organization.currentName.currentName}</strong>
              （{formatYearMonth(organization.currentName.effectiveDate)}
              {organization.currentName.changeType === 'SCHOOL_MERGER' ? 'に統合により開校' : 'に改称'}。出典：
              <a href={organization.currentName.source.url} target="_blank" rel="noreferrer">
                {organization.currentName.source.publisher}
              </a>
              ）。このページでは、資料に書かれた当時の名称で掲載しています。
            </p>
          ) : null}
          {organization.prefecture ? (
            <p className="jbaListB-currentName">
              {organizationKind(organization) === 'university' ? '本部の所在地' : '所在地'}：<strong>{organization.prefecture.name}</strong>（出典：
              {(() => {
                const source = getSources([organization.prefecture.sourceId])[0];
                return source ? (
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.publisher}「学校コード」一覧
                  </a>
                ) : (
                  '文部科学省「学校コード」一覧'
                );
              })()}
              ）。
              <a href={organizationKind(organization) === 'university' ? '/rankings/prefecture-university' : '/rankings/prefecture-high-school'}>
                都道府県別ランキング
              </a>
            </p>
          ) : null}
          <AffiliateNotice pageType="organization" pageKey={organization.slug} />
          <ShareButtons
            url={`${siteUrl}/organizations/${organization.slug}`}
            text={organizationPageMeta(organization, relatedPlayers.length).title}
          />
        </header>

        {schools && schools.playersWithSchool > 0 ? (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHeading">
              <div className="jbaListB-sectionHead">
                <p className="jbaListB-eyebrow">Schools</p>
                <h2>出身校</h2>
              </div>
              <span className="jbaListB-note">
                {relatedPlayers.length}人中{schools.playersWithSchool}人の出身校を収録
              </span>
            </div>
            <BreakdownList title="出身高校" counts={schools.highSchools} />
            <BreakdownList title="出身大学・その他の学校" counts={schools.universities} />
          </section>
        ) : null}

        {clubs && clubs.playersWithClub > 0 ? (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHeading">
              <div className="jbaListB-sectionHead">
                <p className="jbaListB-eyebrow">Clubs</p>
                <h2>直近の所属クラブ</h2>
              </div>
              <span className="jbaListB-note">
                {relatedPlayers.length}人中{clubs.playersWithClub}人の所属を収録
              </span>
            </div>
            <BreakdownList title="クラブ別の人数" counts={clubs.clubs} />
          </section>
        ) : null}

        {decades && decades.decades.length > 0 ? (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHeading">
              <div className="jbaListB-sectionHead">
                <p className="jbaListB-eyebrow">By decade</p>
                <h2>在籍した年代</h2>
              </div>
              <span className="jbaListB-note">在籍の最後の年で数えています</span>
            </div>
            <ul className="jbaListB-breakdownList">
              {decades.decades.map(([decade, count]) => (
                <li key={decade}>
                  <span className="jbaListB-breakdownItem">
                    <span>{decade}年代</span>
                    <span className="jbaListB-breakdownCount">{count}人</span>
                  </span>
                </li>
              ))}
              {decades.unknown > 0 ? (
                <li>
                  <span className="jbaListB-breakdownItem">
                    <span>年が未確認</span>
                    <span className="jbaListB-breakdownCount">{decades.unknown}人</span>
                  </span>
                </li>
              ) : null}
            </ul>
          </section>
        ) : null}

        {rosterGroups.map((group) => (
          <RosterSection key={group.key} group={group} organization={organization} isSchool={isSchool} />
        ))}

        {candidatePlayers.length > 0 ? (
          <section className="jbaListB-section">
            <div className="jbaListB-sectionHeading">
              <div className="jbaListB-sectionHead">
                <p className="jbaListB-eyebrow">Candidate records</p>
                <h2>確認中の選手（承認前）</h2>
              </div>
              <span className="jbaListB-note">{candidatePlayers.length}人</span>
            </div>
            <div className="jbaListB-rosterList">
              {candidatePlayers.map((player) => {
                const relation = relationNote(player, organization, isSchool);
                return (
                  <a href={`/players/${player.slug}`} className="jbaListB-rosterRow" key={player.id}>
                    <span className="jbaListB-rosterNumber">{player.facts.find((fact) => fact.label === '背番号')?.value ?? '—'}</span>
                    <div>
                      <strong className="jbaListB-rosterName">{player.name}</strong>
                      <p className="jbaListB-rosterMeta">{periodsAt(player, organization.id)}</p>
                      {relation ? <p className="jbaListB-rosterRelation">{relation}</p> : null}
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                );
              })}
            </div>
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
            <h2>参照資料</h2>
          </div>
          <div className="jbaListB-sourceList">
            {organizationSources.map((source) => (
              <a href={source.url} target="_blank" rel="noreferrer" className="jbaListB-sourceRow" key={source.id}>
                <span className="jbaListB-sourceId">{source.id}</span>
                <div>
                  <strong className="jbaListB-sourceTitle">{source.title}</strong>
                  <p className="jbaListB-sourceMeta">{source.publisher} · {source.dataStatus === 'master' ? 'Master' : '候補'}</p>
                </div>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
          <p className="jbaListB-reviewNote">
            この一覧は{organization.name}とのCareerが収録済みの人物だけを表示します。全関係者を示す名簿ではありません。
            {isClub ? '出身校・人数は、本サイトに登録済みの経歴から集計したものです。' : null}
            {isSchool ? '直近の所属クラブは、本サイトに登録済みの経歴のうち最も新しい所属です。現在の所属と異なる場合があります。' : null}
            現役・所属終了の区別と在籍の年は、本サイトに登録済みの経歴によります（「生年月日からの推定」と書いた年を含みます）。
          </p>
        </section>

        <AffiliateSlot slot="organization-end" pageType="organization" pageKey={organization.slug} />
      </div>

      <SiteFooter />
    </main>
  );
}
