/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import type { Metadata } from 'next';
import { CompareView } from './CompareView';

import { SiteBreadcrumb, SiteFooter, SiteHeader } from '../../seo';

// CompareView.tsx の MAX_COMPARE と同じ値（クライアント用ファイルの定数はサーバー側では読めないため）。
const MAX_COMPARE = 4;

export const metadata: Metadata = {
  title: '選手比較',
  description: '複数の選手の確認できた情報・経歴を並べて比較できます。',
  robots: { index: false },
};

// 選手の選択はURLの ?slugs= で受け取るため、比較表はブラウザ側（CompareView）で組み立てる
// （全ページを事前生成して静的配信するため、アクセスごとにサーバーで組み立てない）。
export default function ComparePlayersPage() {
  return (
    <main className="jbaListB-page">
      <SiteHeader active="players" />
      <SiteBreadcrumb crumbs={[{ label: '選手一覧', href: '/players' }, { label: '選手比較' }]} />

      <div className="jbaListB-main">
        <div>
          <p className="jbaListB-eyebrow">Compare players</p>
          <h1 className="jbaListB-h1">選手比較</h1>
          <p className="jbaListB-lede">
            選手一覧のチェックボックスで2〜{MAX_COMPARE}人を選ぶと、確認できた情報と経歴を並べて比較できます。
          </p>
        </div>

        <CompareView />
      </div>

      <SiteFooter />
    </main>
  );
}
