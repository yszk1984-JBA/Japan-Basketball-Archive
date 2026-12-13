/* oxlint-disable next/no-html-link-for-pages -- Hosted Vinext navigation requires full-page links for reliable route changes. */
import type { Metadata } from 'next';
import { baseOpenGraph, breadcrumbJsonLd, JsonLd, SiteBreadcrumb, SiteFooter, SiteHeader } from '../seo';
import { siteUrl, xHandle } from '../site-url';

const title = '引用・データ利用について';
const description =
  'Rosterlineのランキング・表・集計は、出典として「Rosterline」とページへのリンクを付けていただければ、記事・ブログ・SNS・動画・授業などで自由に引用していただけます。引用のひな形と、使うときのお願いをまとめました。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/citation' },
  openGraph: { ...baseOpenGraph, title, description, url: '/citation' },
};

const TEXT_SAMPLE = `出典：Rosterline「B.LEAGUE選手の出身高校ランキング」（2026年12月14日時点）
${siteUrl}/rankings/high-school`;

const HTML_SAMPLE = `出典：<a href="${siteUrl}/rankings/high-school">Rosterline「B.LEAGUE選手の出身高校ランキング」</a>（2026年12月14日時点）`;

const SHORT_SAMPLE = `データ：Rosterline（rosterline.jp）`;

const preStyle = {
  whiteSpace: 'pre-wrap' as const,
  overflowWrap: 'anywhere' as const,
  fontSize: 13,
  padding: '12px 14px',
  borderRadius: 8,
  background: 'rgba(127, 127, 127, 0.1)',
};

export default function CitationPage() {
  return (
    <main className="jbaListB-page">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            breadcrumbJsonLd([
              { name: 'ホーム', path: '/' },
              { name: title, path: '/citation' },
            ]),
          ],
        }}
      />
      <SiteHeader />
      <SiteBreadcrumb crumbs={[{ label: title }]} />

      <div className="jbaListB-main">
        <div>
          <p className="jbaListB-eyebrow">Citation</p>
          <h1 className="jbaListB-h1">{title}</h1>
        </div>

        <section className="jbaListB-section jbaListB-about">
          <p>
            Rosterlineのランキング・表・集計の数字は、<strong>出典として「Rosterline」と、そのページへのリンクを付けていただければ、自由に引用していただけます。</strong>
            事前のご連絡は必要ありません。
          </p>
          <p>
            選手の経歴を出典とともに記録しているサイトとして、バスケットボールを伝える方々に使っていただけることを歓迎しています。
          </p>
        </section>

        <section className="jbaListB-section jbaListB-about">
          <div className="jbaListB-sectionHead">
            <h2>引用していただける場面</h2>
          </div>
          <ul>
            <li>ニュース記事、ブログ、noteなどの記事</li>
            <li>X・Instagramなどの投稿（Rosterlineの画像のシェアを含む）</li>
            <li>動画・ポッドキャスト・配信での紹介（概要欄などに出典を）</li>
            <li>学校の授業、部活動の資料、研究</li>
            <li>ランキングや表の一部を転載して、ご自身の考えや解説を加えること</li>
          </ul>
        </section>

        <section className="jbaListB-section jbaListB-about">
          <div className="jbaListB-sectionHead">
            <h2>引用のひな形</h2>
          </div>
          <p>ページ名と集計日を入れていただくと、読者があとから同じデータを確かめられます。</p>
          <p>
            <strong>文章で書く場合</strong>
          </p>
          <pre style={preStyle}>{TEXT_SAMPLE}</pre>
          <p>
            <strong>ウェブページ（HTML）に書く場合</strong>
          </p>
          <pre style={preStyle}>{HTML_SAMPLE}</pre>
          <p>
            <strong>SNSなど、短く書く場合</strong>
          </p>
          <pre style={preStyle}>{SHORT_SAMPLE}</pre>
          <p>集計日は、各ランキング・コラムのページに書かれている日付をお使いください。</p>
        </section>

        <section className="jbaListB-section jbaListB-about">
          <div className="jbaListB-sectionHead">
            <h2>使うときのお願い</h2>
          </div>
          <ul>
            <li>
              <strong>数字を書き換えた場合や、独自に集計し直した場合</strong>は、「Rosterlineのデータをもとに作成」のように、元のデータと違うことが分かる書き方にしてください。
            </li>
            <li>
              Rosterlineは個人が運営する非公式のサイトです。B.LEAGUE・日本バスケットボール協会・各クラブ・各学校の公式情報であるかのような書き方は避けてください。
            </li>
            <li>選手やご家族、学校を傷つける目的での利用はご遠慮ください。</li>
            <li>サイトの内容をまるごと写して、同じようなサイトを作ることはご遠慮ください。</li>
          </ul>
        </section>

        <section className="jbaListB-section jbaListB-about">
          <div className="jbaListB-sectionHead">
            <h2>データについての注意</h2>
          </div>
          <ul>
            <li>
              ランキングや人数は、<strong>Rosterlineに登録済み（出典を確認済み）の選手だけ</strong>
              を数えたものです。登録されていない選手は含まれません。「〇人しかいない」「いない」という意味ではないことにご注意ください。
            </li>
            <li>データは毎週更新しています。同じページでも、日によって数字が変わることがあります。</li>
            <li>
              各ページの出典（B.LEAGUE公式サイト、クラブの発表など）の文章・画像の権利は、それぞれの発行元にあります。このページでお許ししているのは、Rosterlineが集計・整理したランキング・表・数字の引用です。
            </li>
            <li>
              誤りを見つけた場合は、<a href="/about#corrections">訂正・削除のご依頼</a>からお知らせください。
            </li>
          </ul>
        </section>

        <section className="jbaListB-section jbaListB-about">
          <div className="jbaListB-sectionHead">
            <h2>使っていただいたら</h2>
          </div>
          <p>
            記事や投稿で使っていただいた場合は、Xの
            <a href={`https://x.com/${xHandle}`} target="_blank" rel="noreferrer">
              @{xHandle}
            </a>
            にメンションやダイレクトメッセージでお知らせいただけるとうれしいです（任意です）。データの使い方のご相談も同じ窓口で受け付けています。
          </p>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
