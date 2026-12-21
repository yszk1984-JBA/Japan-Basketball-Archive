# B.ONE 週次チェック（2026-12-21）

取得：Claudeのブラウザ（Yuichiの端末）で B.LEAGUE公式の選手一覧（tab=2、c=日本、e=在籍中）を取得し、`data/raw/research/bleague_roster_bone_2026-12-21.tsv` に記録。前回：`data/raw/research/bleague_roster_bone_2026-12-15.tsv`。
この一覧は調べるきっかけ（RAW）で、Masterは変更していない。各項目は選手プロフィール（/roster_detail/?PlayerID=）・クラブの発表で確かめてからCANDIDATEにする。

- 今回の一覧：249名（25クラブ）／前回：244名

## 前回から一覧に新しく載った（5件）

- 柳澤 舜（PlayerID 20795、青森（TeamID 708））：P000799 柳澤 舜：Masterの現所属は 現所属のCareerなし
- 菅野 陸（PlayerID 51000351、福島（TeamID 711））：Master未登録
- 藤田 照瑛（PlayerID 51000733、新潟（TeamID 695））：Master未登録
- 森田 稀羅（PlayerID 33869、FE名古屋（TeamID 717））：Master未登録
- 横山 蒼太（PlayerID 34486、香川（TeamID 722））：P000796 横山 蒼太：Masterの現所属は 現所属のCareerなし

## 前回から一覧から消えた（退団・移籍・登録抹消の可能性）（0件）

- なし

## 前回からクラブが変わった（0件）

- なし

## Masterの現所属と一覧のクラブが違う（2件）

- 柳澤 舜（PlayerID 20795、青森（TeamID 708））：P000799 柳澤 舜：Masterの現所属は 現所属のCareerなし
- 横山 蒼太（PlayerID 34486、香川（TeamID 722））：P000796 横山 蒼太：Masterの現所属は 現所属のCareerなし

## Masterに未登録（3件）

- 菅野 陸（PlayerID 51000351、福島（TeamID 711））：Master未登録
- 藤田 照瑛（PlayerID 51000733、新潟（TeamID 695））：Master未登録
- 森田 稀羅（PlayerID 33869、FE名古屋（TeamID 717））：Master未登録

## 承認待ちの資料に入っている選手（新しく調べる必要なし）（0件）

- なし

## Masterで同名が複数（人物の特定が必要）（0件）

- なし

## 登録しない選手の見直し時期（18歳になった等。プロフィールを確認して登録を検討）（0件）

- なし

## 登録しない選手（weekly_check_excluded.tsv、変化なし）（3件）

- 稲田 貫大（PlayerID 51000581、大塚商会（TeamID 745））：18歳未満（生年月日2009年9月20日、2026-12-15確認）（見直す日 2027-09-20）
- 渡邉 こはく（PlayerID 51000727、新潟（TeamID 695））：18歳未満（生年月日2011年7月5日、2026-12-15確認）（見直す日 2029-07-05）
- 色摩 尊（PlayerID 51217、香川（TeamID 722））：18歳未満（生年月日2011年4月5日、2026-12-15確認）（見直す日 2029-04-05）

## 注意

- 18歳未満の選手は登録しない（プロフィールの生年月日で確認）。
- 期限付移籍・育成契約は契約区分（contract_type）として扱う。
