# B.ONE 週次チェック（2026-12-15）

取得：Claudeのブラウザ（Yuichiの端末）で B.LEAGUE公式の選手一覧（tab=2、c=日本、e=在籍中）を取得し、`data/raw/research/bleague_roster_bone_2026-12-15.tsv` に記録。前回：`data/raw/research/bleague_roster_2026-10-22.tsv`。
この一覧は調べるきっかけ（RAW）で、Masterは変更していない。各項目は選手プロフィール（/roster_detail/?PlayerID=）・クラブの発表で確かめてからCANDIDATEにする。

- 今回の一覧：244名（25クラブ）／前回：235名

## 前回から一覧に新しく載った（10件）

- 渡邉 こはく（PlayerID 51000727、新潟（TeamID 695））：Master未登録
- 平 寿哉（PlayerID 51000389、FE名古屋（TeamID 717））：Master未登録
- 髙木 拓海（PlayerID 51000354、奈良（TeamID 719））：Master未登録
- 色摩 尊（PlayerID 51217、香川（TeamID 722））：Master未登録
- 松本 礼太（PlayerID 51000138、香川（TeamID 722））：P000082 松本 礼太：Masterの現所属は 現所属のCareerなし
- 伊久江 ロイ英輝（PlayerID 51000491、愛媛（TeamID 723））：P000347：Masterの現所属と一致
- 稲田 貫大（PlayerID 51000581、大塚商会（TeamID 745））：Master未登録
- 久岡 幸太郎（PlayerID 18478、金沢（TeamID 750））：P000226：Masterの現所属と一致
- 今野 海輝（PlayerID 51000575、静岡（TeamID 1637））：Master未登録
- 權藤 隼斗（PlayerID 51079、東京U（TeamID 2725））：Master未登録

## 前回から一覧から消えた（退団・移籍・登録抹消の可能性）（1件）

- ファイ パプ月瑠（PlayerID 9400、前回 香川（TeamID 722））

## 前回からクラブが変わった（0件）

- なし

## Masterの現所属と一覧のクラブが違う（1件）

- 松本 礼太（PlayerID 51000138、香川（TeamID 722））：P000082 松本 礼太：Masterの現所属は 現所属のCareerなし

## Masterに未登録（9件）

- 渡邉 こはく（PlayerID 51000727、新潟（TeamID 695））：Master未登録
- 平 寿哉（PlayerID 51000389、FE名古屋（TeamID 717））：Master未登録
- 髙木 拓海（PlayerID 51000354、奈良（TeamID 719））：Master未登録
- 色摩 尊（PlayerID 51217、香川（TeamID 722））：Master未登録
- ジュフ・伴馬（PlayerID 12591、熊本（TeamID 724））：Master未登録
- 稲田 貫大（PlayerID 51000581、大塚商会（TeamID 745））：Master未登録
- 今野 海輝（PlayerID 51000575、静岡（TeamID 1637））：Master未登録
- 宮田 諭（PlayerID 8708、東京U（TeamID 2725））：Master未登録
- 權藤 隼斗（PlayerID 51079、東京U（TeamID 2725））：Master未登録

## 承認待ちの資料に入っている選手（新しく調べる必要なし）（0件）

- なし

## Masterで同名が複数（人物の特定が必要）（0件）

- なし

## 登録しない選手の見直し時期（18歳になった等。プロフィールを確認して登録を検討）（0件）

- なし

## 登録しない選手（weekly_check_excluded.tsv、変化なし）（0件）

- なし

## 注意

- 18歳未満の選手は登録しない（プロフィールの生年月日で確認）。
- 期限付移籍・育成契約は契約区分（contract_type）として扱う。
