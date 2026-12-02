// バスケットボール男子日本代表（AKATSUKI JAPAN）の直近の招集メンバー。
//
// 用途（表示専用データ）：
// - 選手一覧の「日本代表」印・絞り込み、選手ページの印
// - トップページ「注目選手」の並び順（日本代表・オールスター選出を優先、2026-11-28 Yuichiと検討）
// - ランキング「日本代表・オールスター選手の出身高校・大学」
//
// 出典：日本バスケットボール協会（JBA）公式
// - 直前合宿招集メンバー（18名）：https://www.japanbasketball.jp/japan/103506 （2026-11-19 掲載の最新版）
// - 11月26日 レバノン戦ロスター（12名）：https://www.japanbasketball.jp/japan/103758
// 18名のうち、境アリーム（白鷗大学）・松本秦（早稲田大学）は本サイト未掲載のため含めていない。
// 新井楽人は国内合宿のみ参加の予定（JBA発表の「♦」）。
//
// 前回（2026年8月・Window4、出典：デイリースポーツ）からの入れ替え：
// 外れた：富樫勇樹・河村勇輝・八村塁・渡邉飛勇（本サイト掲載分）／新たに入った：比江島慎・アレックス・カーク・シェーファー アヴィ 幸樹・
// 川真田紘也・高島紳司・黒川虎徹・小川敦也・新井楽人
//
// これは選手の経歴（Career）に「日本代表」という事実を追加するものではなく、表示専用のキュレーションである。
// Master/Candidateのデータスキーマ（Person/Career/Organization）には一切変更を加えていない。
// 次の招集（Window6など）が発表されたら、このリストを差し替える。
export const NATIONAL_TEAM_2026: {
  readonly label: string;
  readonly shortLabel: string;
  /** 印に添える招集時期（短い表記）。 */
  readonly calledAt: string;
  readonly period: string;
  readonly sourceLabel: string;
  readonly sourceUrl: string;
  /** 直前合宿の招集メンバー（本サイト掲載分）。印・絞り込みの対象。 */
  readonly playerIds: readonly string[];
  /** 試合のロスター（12名）に入った選手。 */
  readonly rosterIds: readonly string[];
} = {
  label: '男子日本代表（AKATSUKI JAPAN）',
  shortLabel: '日本代表',
  calledAt: '2026年11月',
  period: '2026年11月・FIBAバスケットボールワールドカップ2027アジア地区予選 Window5',
  sourceLabel: '日本バスケットボール協会（JBA）公式',
  sourceUrl: 'https://www.japanbasketball.jp/japan/103506',
  playerIds: [
    'P000084', // 比江島慎
    'P000348', // アレックス・カーク
    'P000103', // 渡邊雄太
    'P000343', // ジョシュ・ホーキンソン
    'P000086', // 齋藤拓実
    'P000107', // 馬場雄大
    'P000108', // 佐々木隆成
    'P000109', // シェーファー アヴィ 幸樹
    'P000311', // 吉井裕鷹
    'P000277', // 川真田紘也
    'P000089', // 西田優大
    'P000165', // 高島紳司
    'P000106', // 富永啓生
    'P000373', // 黒川虎徹
    'P000149', // 小川敦也
    'P000248', // 新井楽人（国内合宿のみ）
  ],
  rosterIds: [
    'P000086', // #1 齋藤拓実
    'P000084', // #6 比江島慎
    'P000149', // #9 小川敦也
    'P000107', // #18 馬場雄大
    'P000089', // #19 西田優大
    'P000343', // #24 ジョシュ・ホーキンソン
    'P000106', // #30 富永啓生
    'P000109', // #32 シェーファー アヴィ 幸樹
    'P000108', // #33 佐々木隆成
    'P000165', // #64 高島紳司
    'P000311', // #91 吉井裕鷹
    'P000277', // #99 川真田紘也
  ],
};

const nationalTeamIdSet = new Set(NATIONAL_TEAM_2026.playerIds);
export const isNationalTeamPlayer = (playerId: string) => nationalTeamIdSet.has(playerId);
