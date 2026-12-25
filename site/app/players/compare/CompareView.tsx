'use client';
/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ComparePlayer } from '../../search-index';

// 選手詳細ページのfactsで実際に使われているラベル（表示専用の並び順）。
const FACT_LABELS = ['英字表記', '生年月日', '身長', '体重', 'ポジション'] as const;

export const MAX_COMPARE = 4;

function parseSlugs(search: string): string[] {
  const value = new URLSearchParams(search).get('slugs');
  if (!value) return [];
  return [...new Set(value.split(',').map((slug) => slug.trim()).filter(Boolean))].slice(0, MAX_COMPARE);
}

function compareColsClass(count: number): string {
  if (count === 3) return ' jbaListB-compareCols3';
  if (count >= 4) return ' jbaListB-compareCols4';
  return '';
}

type State =
  | { readonly status: 'loading' }
  | { readonly status: 'error' }
  | { readonly status: 'ready'; readonly players: readonly ComparePlayer[]; readonly missingCount: number };

// URLの ?slugs= で指定された選手を、/compare-data.json から読み込んで並べる。
export function CompareView() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const requested = parseSlugs(window.location.search);
    let active = true;
    fetch('/compare-data.json')
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<ComparePlayer[]>;
      })
      .then((all) => {
        if (!active) return;
        const bySlug = new Map(all.map((player) => [player.slug, player]));
        const players = requested.flatMap((slug) => {
          const player = bySlug.get(slug);
          return player ? [player] : [];
        });
        setState({ status: 'ready', players, missingCount: requested.length - players.length });
      })
      .catch(() => {
        if (active) setState({ status: 'error' });
      });
    return () => {
      active = false;
    };
  }, []);

  if (state.status === 'loading') {
    return <p className="jbaListB-note">読み込み中…</p>;
  }

  if (state.status === 'error') {
    return <p className="jbaListB-note">比較データを読み込めませんでした。時間をおいて再度お試しください。</p>;
  }

  const { players, missingCount } = state;
  const colsClass = compareColsClass(players.length);

  if (players.length < 2) {
    return (
      <div className="jbaListB-filterCard">
        <p className="jbaListB-note">
          比較するには選手を2人以上選ぶ必要があります。
          {missingCount > 0 && '（指定された選手の一部が見つかりませんでした）'}
        </p>
        <a href="/players" className="jbaListB-textLink" style={{ marginTop: 12 }}>
          <ArrowLeft size={14} /> 選手一覧に戻って選び直す
        </a>
      </div>
    );
  }

  return (
    <>
      {missingCount > 0 && (
        <p className="jbaListB-note">※ 指定された選手のうち{missingCount}人が見つかりませんでした。</p>
      )}

      <section className="jbaListB-section">
        <div className="jbaListB-sectionHead">
          <p className="jbaListB-eyebrow">Source-based facts</p>
          <h2>確認できた情報</h2>
        </div>
        <div className="jbaListB-compareTable">
          <div className={`jbaListB-compareRow jbaListB-compareHead${colsClass}`}>
            <div className="jbaListB-compareRowLabel" />
            {players.map((player) => (
              <div key={player.slug} className="jbaListB-compareCol">
                <a href={`/players/${player.slug}`} className="jbaListB-timelineOrg">{player.name}</a>
                <span
                  className={`jbaListB-pill ${player.dataStatus === 'master' ? 'jbaListB-statusMaster' : 'jbaListB-statusCandidate'}`}
                >
                  {player.dataStatus === 'master' ? '承認済み' : '確認中'}
                </span>
              </div>
            ))}
          </div>
          {FACT_LABELS.map((label) => (
            <div key={label} className={`jbaListB-compareRow${colsClass}`}>
              <div className="jbaListB-compareRowLabel">{label}</div>
              {players.map((player) => (
                <div key={player.slug} className="jbaListB-compareCol">
                  {player.facts[label] ?? '—'}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="jbaListB-section">
        <div className="jbaListB-sectionHead">
          <p className="jbaListB-eyebrow">Career snapshot</p>
          <h2>経歴</h2>
        </div>
        <div className={`jbaListB-compareCareers${colsClass}`}>
          {players.map((player) => (
            <div key={player.slug} className="jbaListB-compareCareerCol">
              <h3 className="jbaListB-compareCareerName">{player.name}</h3>
              <div className="jbaListB-timeline">
                {player.careers.map((career, index) => (
                  <div className="jbaListB-timelineRow" key={`${index}-${career.period}-${career.organization ?? career.detail}`}>
                    <span className="jbaListB-timelineYear">{career.period}</span>
                    <div className="jbaListB-timelineDotCol">
                      <span className={`jbaListB-timelineDot ${career.status === 'hold' ? 'jbaListB-timelineDotMuted' : ''}`} />
                    </div>
                    <div className="jbaListB-timelineBody">
                      {career.organization ? (
                        career.organizationSlug ? (
                          <a href={`/organizations/${career.organizationSlug}`} className="jbaListB-timelineOrg">{career.organization}</a>
                        ) : (
                          <strong className="jbaListB-timelineOrg">{career.organization}</strong>
                        )
                      ) : (
                        <strong className="jbaListB-timelineHold">確認中</strong>
                      )}
                      <p className="jbaListB-timelineDetail">{career.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
