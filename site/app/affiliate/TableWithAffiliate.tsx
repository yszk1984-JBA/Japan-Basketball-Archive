// ランキングの表の途中（上位 after 行の後ろ）に広告枠を入れる。
// 表示できる広告が無いときは、これまでどおり1つの表のまま描画する（見た目は変わらない）。
import type { ReactNode } from 'react';
import { AffiliateSlot } from './AffiliateSlot';
import { affiliateData } from './data';
import { selectSlot, todayJst } from './select';
import type { PageType } from './types';

export function TableWithAffiliate({
  slot,
  pageType,
  pageKey,
  header,
  rows,
  after = 20,
}: {
  slot: string;
  pageType: PageType;
  pageKey: string;
  header: ReactNode;
  rows: readonly ReactNode[];
  after?: number;
}) {
  const hasAd = selectSlot(affiliateData, { slot, pageType, pageKey, today: todayJst() }) !== null;
  const ad = <AffiliateSlot slot={slot} pageType={pageType} pageKey={pageKey} />;
  if (!hasAd) {
    return (
      <div className="jbaListB-table">
        {header}
        {rows}
      </div>
    );
  }
  if (rows.length <= after) {
    return (
      <>
        <div className="jbaListB-table">
          {header}
          {rows}
        </div>
        {ad}
      </>
    );
  }
  return (
    <>
      <div className="jbaListB-table">
        {header}
        {rows.slice(0, after)}
      </div>
      {ad}
      <div className="jbaListB-table">{rows.slice(after)}</div>
    </>
  );
}
