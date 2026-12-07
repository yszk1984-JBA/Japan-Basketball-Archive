// ウインターカップ2026 男子出場校（JBA公式の出場校一覧、2026-12-07取得）と、各校のOBのうちB.PREMIER・B.ONEのクラブに所属している選手。
// 2026-12-07時点の確認済み（Master）データから集計して固定した値（記事は公開時点の記録）。出場選手（高校生）の情報は扱わない。
// org：本サイトの組織名（改称・統合した学校は登録データ上の名称）。total：登録済みのOB（引退・B3以下・海外などを含む）。
export type WinterCupSchool = {
  readonly pref: string;
  readonly school: string;
  readonly org: string;
  readonly total: number;
  readonly active: readonly { readonly name: string; readonly club: string; readonly league: 'B.PREMIER' | 'B.ONE' }[];
};

export const WINTERCUP_2026_SCHOOLS: readonly WinterCupSchool[] = [
  {
    "pref": "北海道①",
    "school": "駒澤大学附属苫小牧高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "北海道②",
    "school": "白樺学園高等学校",
    "org": "白樺学園高等学校",
    "total": 1,
    "active": [
      {
        "name": "門馬 圭二郎",
        "club": "岩手ビッグブルズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "青森",
    "school": "八戸学院光星高等学校",
    "org": "八戸学院光星高等学校",
    "total": 1,
    "active": [
      {
        "name": "駒沢 颯",
        "club": "滋賀レイクス",
        "league": "B.PREMIER"
      }
    ]
  },
  {
    "pref": "岩手",
    "school": "県立黒沢尻工業高等学校",
    "org": "岩手県立黒沢尻工業高等学校",
    "total": 1,
    "active": []
  },
  {
    "pref": "宮城",
    "school": "仙台大学附属明成高等学校",
    "org": "明成高等学校",
    "total": 12,
    "active": [
      {
        "name": "安藤誓哉",
        "club": "アルティーリ千葉",
        "league": "B.PREMIER"
      },
      {
        "name": "菅野 ブルース",
        "club": "千葉ジェッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "伊藤 駿",
        "club": "富山グラウジーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "納見 悠仁",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      },
      {
        "name": "山内 ジャヘル琉人",
        "club": "川崎ブレイブサンダース",
        "league": "B.PREMIER"
      },
      {
        "name": "山﨑 一渉",
        "club": "東京サンロッカーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "八村 阿蓮",
        "club": "神戸ストークス",
        "league": "B.PREMIER"
      },
      {
        "name": "白戸 大聖",
        "club": "山形ワイヴァンズ",
        "league": "B.ONE"
      },
      {
        "name": "石川 海斗",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      },
      {
        "name": "蒔苗 勇人",
        "club": "立川ダイス",
        "league": "B.ONE"
      },
      {
        "name": "畠山 俊樹",
        "club": "越谷アルファーズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "秋田",
    "school": "県立能代科学技術高等学校",
    "org": "秋田県立能代工業高等学校",
    "total": 11,
    "active": [
      {
        "name": "内海 慎吾",
        "club": "京都ハンナリーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "満原 優樹",
        "club": "佐賀バルーナーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "田臥勇太",
        "club": "宇都宮ブレックス",
        "league": "B.PREMIER"
      },
      {
        "name": "盛實 海翔",
        "club": "富山グラウジーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "長谷川 技",
        "club": "川崎ブレイブサンダース",
        "league": "B.PREMIER"
      },
      {
        "name": "長谷川 暢",
        "club": "茨城ロボッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "西山 達哉",
        "club": "横浜エクセレンス",
        "league": "B.ONE"
      },
      {
        "name": "野里 惇貴",
        "club": "青森ワッツ",
        "league": "B.ONE"
      },
      {
        "name": "猪狩 渉",
        "club": "青森ワッツ",
        "league": "B.ONE"
      },
      {
        "name": "武藤 修平",
        "club": "鹿児島レブナイズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "山形",
    "school": "羽黒高等学校",
    "org": "羽黒高等学校",
    "total": 2,
    "active": [
      {
        "name": "樋口 蒼生",
        "club": "山形ワイヴァンズ",
        "league": "B.ONE"
      },
      {
        "name": "五十嵐 貴志",
        "club": "香川ファイブアローズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "福島①",
    "school": "福島東稜高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "福島②",
    "school": "県立福島商業高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "茨城",
    "school": "土浦日本大学高等学校",
    "org": "土浦日本大学高等学校",
    "total": 13,
    "active": [
      {
        "name": "平岩 玄",
        "club": "アルバルク東京",
        "league": "B.PREMIER"
      },
      {
        "name": "松脇圭志",
        "club": "琉球ゴールデンキングス",
        "league": "B.PREMIER"
      },
      {
        "name": "陳岡 流羽",
        "club": "茨城ロボッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "杉本 天昇",
        "club": "ファイティングイーグルス名古屋",
        "league": "B.ONE"
      },
      {
        "name": "陳岡 燈生",
        "club": "山形ワイヴァンズ",
        "league": "B.ONE"
      },
      {
        "name": "佐伯 崚介",
        "club": "岩手ビッグブルズ",
        "league": "B.ONE"
      },
      {
        "name": "山崎 凜",
        "club": "岩手ビッグブルズ",
        "league": "B.ONE"
      },
      {
        "name": "松村 竜吾",
        "club": "東京八王子ビートレインズ",
        "league": "B.ONE"
      },
      {
        "name": "本村 亮輔",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      },
      {
        "name": "菅原 暉",
        "club": "越谷アルファーズ",
        "league": "B.ONE"
      },
      {
        "name": "岡田 優介",
        "club": "香川ファイブアローズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "栃木",
    "school": "県立小山南高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "群馬",
    "school": "桐生第一高等学校",
    "org": "桐生第一高等学校",
    "total": 2,
    "active": [
      {
        "name": "髙木 涼",
        "club": "岐阜スゥープス",
        "league": "B.ONE"
      },
      {
        "name": "佐藤 大介",
        "club": "青森ワッツ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "埼玉",
    "school": "埼玉栄高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "千葉",
    "school": "拓殖大学紅陵高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "東京①",
    "school": "八王子学園八王子高等学校",
    "org": "八王子学園八王子高等学校",
    "total": 2,
    "active": [
      {
        "name": "木村 圭吾",
        "club": "神戸ストークス",
        "league": "B.PREMIER"
      },
      {
        "name": "多田 武史",
        "club": "鹿児島レブナイズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "東京②",
    "school": "國學院大學久我山高等学校",
    "org": "國學院大學久我山高等学校",
    "total": 4,
    "active": [
      {
        "name": "ウィタカ ケンタ",
        "club": "横浜ビー・コルセアーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "小野 龍猛",
        "club": "バンビシャス奈良",
        "league": "B.ONE"
      },
      {
        "name": "東 宏輝",
        "club": "東京ユナイテッドバスケットボールクラブ",
        "league": "B.ONE"
      },
      {
        "name": "岡部 雅大",
        "club": "青森ワッツ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "神奈川",
    "school": "湘南工科大学附属高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "山梨①",
    "school": "日本航空高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "山梨②",
    "school": "山梨学院高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "山梨③",
    "school": "自然学園高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "長野",
    "school": "東海大学付属諏訪高等学校",
    "org": "東海大学付属諏訪高等学校",
    "total": 11,
    "active": [
      {
        "name": "黒川 虎徹",
        "club": "アルティーリ千葉",
        "league": "B.PREMIER"
      },
      {
        "name": "ザック・バランスキー",
        "club": "アルバルク東京",
        "league": "B.PREMIER"
      },
      {
        "name": "井上 諒汰",
        "club": "佐賀バルーナーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "福澤 晃平",
        "club": "茨城ロボッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "野溝 利一",
        "club": "ライジングゼファー福岡",
        "league": "B.ONE"
      },
      {
        "name": "鶴田 美勇士",
        "club": "徳島ガンバロウズ",
        "league": "B.ONE"
      },
      {
        "name": "林 瑛司",
        "club": "愛媛オレンジバイキングス",
        "league": "B.ONE"
      },
      {
        "name": "宮本 龍世",
        "club": "東京八王子ビートレインズ",
        "league": "B.ONE"
      },
      {
        "name": "笹倉 怜寿",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      },
      {
        "name": "米山 ジャバ 偉生",
        "club": "福島ファイヤーボンズ",
        "league": "B.ONE"
      },
      {
        "name": "三ツ井 利也",
        "club": "越谷アルファーズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "新潟①",
    "school": "開志国際高等学校",
    "org": "開志国際高等学校",
    "total": 3,
    "active": [
      {
        "name": "小栗 瑛哉",
        "club": "信州ブレイブウォリアーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "介川 アンソニー翔",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      },
      {
        "name": "平良 宗龍",
        "club": "岩手ビッグブルズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "新潟②",
    "school": "帝京長岡高等学校",
    "org": "帝京長岡高等学校",
    "total": 3,
    "active": [
      {
        "name": "星野 曹樹",
        "club": "新潟アルビレックスBB",
        "league": "B.ONE"
      },
      {
        "name": "ブラ ブサナ グロリダ",
        "club": "東京ユナイテッドバスケットボールクラブ",
        "league": "B.ONE"
      },
      {
        "name": "遠藤 善",
        "club": "鹿児島レブナイズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "富山",
    "school": "高岡第一高等学校",
    "org": "高岡第一高等学校",
    "total": 1,
    "active": [
      {
        "name": "本多 純平",
        "club": "バンビシャス奈良",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "石川",
    "school": "北陸学院高等学校",
    "org": "北陸学院高等学校",
    "total": 5,
    "active": [
      {
        "name": "大倉 颯太",
        "club": "アルバルク東京",
        "league": "B.PREMIER"
      },
      {
        "name": "元田 大陽",
        "club": "秋田ノーザンハピネッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "塚本 智裕",
        "club": "福井ブローウィンズ",
        "league": "B.ONE"
      },
      {
        "name": "酒井 達晶",
        "club": "金沢サムライズ",
        "league": "B.ONE"
      },
      {
        "name": "清水 愛葉",
        "club": "金沢サムライズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "福井①",
    "school": "北陸高等学校",
    "org": "北陸高等学校",
    "total": 20,
    "active": [
      {
        "name": "二上 耀",
        "club": "三遠ネオフェニックス",
        "league": "B.PREMIER"
      },
      {
        "name": "西村 文男",
        "club": "千葉ジェッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "高島 紳司",
        "club": "宇都宮ブレックス",
        "league": "B.PREMIER"
      },
      {
        "name": "野本 建吾",
        "club": "川崎ブレイブサンダース",
        "league": "B.PREMIER"
      },
      {
        "name": "松山 駿",
        "club": "川崎ブレイブサンダース",
        "league": "B.PREMIER"
      },
      {
        "name": "篠山 竜青",
        "club": "川崎ブレイブサンダース",
        "league": "B.PREMIER"
      },
      {
        "name": "岡田 泰希",
        "club": "滋賀レイクス",
        "league": "B.PREMIER"
      },
      {
        "name": "松本 健児リオン",
        "club": "長崎ヴェルカ",
        "league": "B.PREMIER"
      },
      {
        "name": "多嶋 朝飛",
        "club": "さいたまブロンコス",
        "league": "B.ONE"
      },
      {
        "name": "中村 ジャズ",
        "club": "岩手ビッグブルズ",
        "league": "B.ONE"
      },
      {
        "name": "五十嵐 圭",
        "club": "新潟アルビレックスBB",
        "league": "B.ONE"
      },
      {
        "name": "柿内 輝心",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      },
      {
        "name": "藤永 佳昭",
        "club": "福井ブローウィンズ",
        "league": "B.ONE"
      },
      {
        "name": "満田 丈太郎",
        "club": "福井ブローウィンズ",
        "league": "B.ONE"
      },
      {
        "name": "小川 翔矢",
        "club": "福島ファイヤーボンズ",
        "league": "B.ONE"
      },
      {
        "name": "大﨑 翔太",
        "club": "立川ダイス",
        "league": "B.ONE"
      },
      {
        "name": "寺嶋 恭之介",
        "club": "青森ワッツ",
        "league": "B.ONE"
      },
      {
        "name": "山本 エドワード",
        "club": "香川ファイブアローズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "福井②",
    "school": "県立福井商業高等学校",
    "org": "福井県立福井商業高等学校",
    "total": 1,
    "active": [
      {
        "name": "森川 正明",
        "club": "長崎ヴェルカ",
        "league": "B.PREMIER"
      }
    ]
  },
  {
    "pref": "岐阜",
    "school": "高山西高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "静岡",
    "school": "藤枝明誠高等学校",
    "org": "藤枝明誠高等学校",
    "total": 6,
    "active": [
      {
        "name": "角野 亮伍",
        "club": "シーホース三河",
        "league": "B.PREMIER"
      },
      {
        "name": "菊地 広人",
        "club": "レバンガ北海道",
        "league": "B.PREMIER"
      },
      {
        "name": "藤井 祐眞",
        "club": "群馬クレインサンダーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "赤間 賢人",
        "club": "茨城ロボッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "石橋 永遠",
        "club": "東京八王子ビートレインズ",
        "league": "B.ONE"
      },
      {
        "name": "富田 一成",
        "club": "金沢サムライズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "愛知①",
    "school": "中部大学第一高等学校",
    "org": "中部大学第一高等学校",
    "total": 13,
    "active": [
      {
        "name": "中村 浩陸",
        "club": "アルバルク東京",
        "league": "B.PREMIER"
      },
      {
        "name": "星野 京介",
        "club": "信州ブレイブウォリアーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "小澤 飛悠",
        "club": "名古屋ダイヤモンドドルフィンズ",
        "league": "B.PREMIER"
      },
      {
        "name": "張本 天傑",
        "club": "名古屋ダイヤモンドドルフィンズ",
        "league": "B.PREMIER"
      },
      {
        "name": "坂本 聖芽",
        "club": "大阪エヴェッサ",
        "league": "B.PREMIER"
      },
      {
        "name": "宇都 直輝",
        "club": "富山グラウジーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "上澤 俊喜",
        "club": "広島ドラゴンフライズ",
        "league": "B.PREMIER"
      },
      {
        "name": "中村 拓人",
        "club": "群馬クレインサンダーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "田中 流嘉州",
        "club": "長崎ヴェルカ",
        "league": "B.PREMIER"
      },
      {
        "name": "ワン ウェイジャ",
        "club": "青森ワッツ",
        "league": "B.ONE"
      },
      {
        "name": "福田 健人",
        "club": "香川ファイブアローズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "愛知②",
    "school": "桜丘高等学校",
    "org": "桜丘高等学校",
    "total": 3,
    "active": [
      {
        "name": "富永啓生",
        "club": "レバンガ北海道",
        "league": "B.PREMIER"
      },
      {
        "name": "松野 遥弥",
        "club": "広島ドラゴンフライズ",
        "league": "B.PREMIER"
      },
      {
        "name": "モッチ ラミン",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "三重",
    "school": "四日市メリノール学院高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "滋賀",
    "school": "光泉カトリック高等学校",
    "org": "光泉高等学校",
    "total": 4,
    "active": [
      {
        "name": "杉本 慶",
        "club": "アルティーリ千葉",
        "league": "B.PREMIER"
      },
      {
        "name": "中東 泰斗",
        "club": "名古屋ダイヤモンドドルフィンズ",
        "league": "B.PREMIER"
      },
      {
        "name": "北川 弘",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      },
      {
        "name": "金本 一真",
        "club": "アースフレンズ東京Z",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "京都①",
    "school": "東山高等学校",
    "org": "東山高等学校",
    "total": 9,
    "active": [
      {
        "name": "西部 秀馬",
        "club": "京都ハンナリーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "川嶋 勇人",
        "club": "京都ハンナリーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "瀬川 琉久",
        "club": "千葉ジェッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "岡田 侑大",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      },
      {
        "name": "米須 玲音",
        "club": "川崎ブレイブサンダース",
        "league": "B.PREMIER"
      },
      {
        "name": "堀田 尚秀",
        "club": "秋田ノーザンハピネッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "藤澤 尚之",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      },
      {
        "name": "堀 陽稀",
        "club": "越谷アルファーズ",
        "league": "B.ONE"
      },
      {
        "name": "頓宮 裕人",
        "club": "香川ファイブアローズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "京都②",
    "school": "京都精華学園高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "大阪",
    "school": "阪南大学高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "兵庫",
    "school": "報徳学園高等学校",
    "org": "報徳学園高等学校",
    "total": 3,
    "active": [
      {
        "name": "中野 司",
        "club": "神戸ストークス",
        "league": "B.PREMIER"
      },
      {
        "name": "宇都宮 陸",
        "club": "ファイティングイーグルス名古屋",
        "league": "B.ONE"
      },
      {
        "name": "丸山 賢人",
        "club": "新潟アルビレックスBB",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "奈良",
    "school": "奈良育英高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "和歌山",
    "school": "高野山高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "鳥取",
    "school": "鳥取城北高等学校",
    "org": "鳥取城北高等学校",
    "total": 2,
    "active": [
      {
        "name": "内山 晴輝",
        "club": "トライフープ岡山",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "島根",
    "school": "出雲北陵高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "岡山①",
    "school": "岡山商科大学附属高等学校",
    "org": "岡山商科大学附属高等学校",
    "total": 1,
    "active": [
      {
        "name": "脇 真大",
        "club": "琉球ゴールデンキングス",
        "league": "B.PREMIER"
      }
    ]
  },
  {
    "pref": "岡山②",
    "school": "岡山理科大学附属高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "広島",
    "school": "県立広島皆実高等学校",
    "org": "広島皆実高等学校",
    "total": 1,
    "active": [
      {
        "name": "三谷 桂司朗",
        "club": "広島ドラゴンフライズ",
        "league": "B.PREMIER"
      }
    ]
  },
  {
    "pref": "山口",
    "school": "誠英高等学校",
    "org": "誠英高等学校",
    "total": 1,
    "active": []
  },
  {
    "pref": "徳島",
    "school": "県立海部高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "香川①",
    "school": "尽誠学園高等学校",
    "org": "尽誠学園高等学校",
    "total": 8,
    "active": [
      {
        "name": "渡邊雄太",
        "club": "千葉ジェッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "上田 隼輔",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      },
      {
        "name": "笠井 康平",
        "club": "トライフープ岡山",
        "league": "B.ONE"
      },
      {
        "name": "若狭 功希",
        "club": "トライフープ岡山",
        "league": "B.ONE"
      },
      {
        "name": "橋本 尚明",
        "club": "ベルテックス静岡",
        "league": "B.ONE"
      },
      {
        "name": "濱田 貴流馬",
        "club": "新潟アルビレックスBB",
        "league": "B.ONE"
      },
      {
        "name": "髙岡 圭汰朗",
        "club": "東京八王子ビートレインズ",
        "league": "B.ONE"
      },
      {
        "name": "松尾 河秋",
        "club": "金沢サムライズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "香川②",
    "school": "県立高松商業高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "愛媛",
    "school": "帝京第五高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "高知",
    "school": "高知中央高等学校",
    "org": "高知中央高等学校",
    "total": 3,
    "active": [
      {
        "name": "中西 良太",
        "club": "神戸ストークス",
        "league": "B.PREMIER"
      },
      {
        "name": "堀内 星夜",
        "club": "新潟アルビレックスBB",
        "league": "B.ONE"
      },
      {
        "name": "佐藤 星来",
        "club": "鹿児島レブナイズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "福岡①",
    "school": "福岡大学附属大濠高等学校",
    "org": "福岡大学附属大濠高等学校",
    "total": 35,
    "active": [
      {
        "name": "渡邉 伶音",
        "club": "アルティーリ千葉",
        "league": "B.PREMIER"
      },
      {
        "name": "西田優大",
        "club": "シーホース三河",
        "league": "B.PREMIER"
      },
      {
        "name": "木林 優",
        "club": "レバンガ北海道",
        "league": "B.PREMIER"
      },
      {
        "name": "湧川 颯斗",
        "club": "三遠ネオフェニックス",
        "league": "B.PREMIER"
      },
      {
        "name": "杉浦 佑成",
        "club": "仙台89ERS",
        "league": "B.PREMIER"
      },
      {
        "name": "金丸晃輔",
        "club": "佐賀バルーナーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "山下 泰弘",
        "club": "佐賀バルーナーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "土家 大輝",
        "club": "信州ブレイブウォリアーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "青木 保憲",
        "club": "大阪エヴェッサ",
        "league": "B.PREMIER"
      },
      {
        "name": "牧 隼利",
        "club": "大阪エヴェッサ",
        "league": "B.PREMIER"
      },
      {
        "name": "泉 登翔",
        "club": "富山グラウジーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "葛原 大智",
        "club": "富山グラウジーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "井上 宗一郎",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      },
      {
        "name": "中村 太地",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      },
      {
        "name": "津山 尚大",
        "club": "川崎ブレイブサンダース",
        "league": "B.PREMIER"
      },
      {
        "name": "山際 爽吾",
        "club": "東京サンロッカーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "西田 陽成",
        "club": "滋賀レイクス",
        "league": "B.PREMIER"
      },
      {
        "name": "岩下 准平",
        "club": "滋賀レイクス",
        "league": "B.PREMIER"
      },
      {
        "name": "村越 圭佑",
        "club": "茨城ロボッツ",
        "league": "B.PREMIER"
      },
      {
        "name": "島﨑 輝",
        "club": "さいたまブロンコス",
        "league": "B.ONE"
      },
      {
        "name": "間山 柊",
        "club": "バンビシャス奈良",
        "league": "B.ONE"
      },
      {
        "name": "大塚 勇人",
        "club": "バンビシャス奈良",
        "league": "B.ONE"
      },
      {
        "name": "針間 大知",
        "club": "ファイティングイーグルス名古屋",
        "league": "B.ONE"
      },
      {
        "name": "平松 克樹",
        "club": "ファイティングイーグルス名古屋",
        "league": "B.ONE"
      },
      {
        "name": "鍵冨 太雅",
        "club": "ファイティングイーグルス名古屋",
        "league": "B.ONE"
      },
      {
        "name": "橋本 竜馬",
        "club": "ベルテックス静岡",
        "league": "B.ONE"
      },
      {
        "name": "増田 啓介",
        "club": "ベルテックス静岡",
        "league": "B.ONE"
      },
      {
        "name": "寒竹 隼人",
        "club": "ライジングゼファー福岡",
        "league": "B.ONE"
      },
      {
        "name": "中田 嵩基",
        "club": "山形ワイヴァンズ",
        "league": "B.ONE"
      },
      {
        "name": "西田 公陽",
        "club": "徳島ガンバロウズ",
        "league": "B.ONE"
      },
      {
        "name": "長谷川 智伸",
        "club": "新潟アルビレックスBB",
        "league": "B.ONE"
      },
      {
        "name": "小林 大祐",
        "club": "横浜エクセレンス",
        "league": "B.ONE"
      },
      {
        "name": "川島 聖那",
        "club": "福井ブローウィンズ",
        "league": "B.ONE"
      },
      {
        "name": "浅井 修伍",
        "club": "青森ワッツ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "福岡②",
    "school": "福岡第一高等学校",
    "org": "福岡第一高等学校",
    "total": 36,
    "active": [
      {
        "name": "松崎 裕樹",
        "club": "レバンガ北海道",
        "league": "B.PREMIER"
      },
      {
        "name": "児玉 ジュニア",
        "club": "三遠ネオフェニックス",
        "league": "B.PREMIER"
      },
      {
        "name": "渡辺 竜之佑",
        "club": "京都ハンナリーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "内尾 聡理",
        "club": "佐賀バルーナーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "轟 琉維",
        "club": "佐賀バルーナーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "鵤 誠司",
        "club": "宇都宮ブレックス",
        "league": "B.PREMIER"
      },
      {
        "name": "ジャン・ローレンス・ハーパージュニア",
        "club": "東京サンロッカーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "並里 成",
        "club": "横浜ビー・コルセアーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "崎濱 秀斗",
        "club": "琉球ゴールデンキングス",
        "league": "B.PREMIER"
      },
      {
        "name": "小川 麻斗",
        "club": "神戸ストークス",
        "league": "B.PREMIER"
      },
      {
        "name": "井手 拓実",
        "club": "アースフレンズ東京Z",
        "league": "B.ONE"
      },
      {
        "name": "土居 光",
        "club": "アースフレンズ東京Z",
        "league": "B.ONE"
      },
      {
        "name": "狩野 祐介",
        "club": "ライジングゼファー福岡",
        "league": "B.ONE"
      },
      {
        "name": "長島 エマニエル",
        "club": "ライジングゼファー福岡",
        "league": "B.ONE"
      },
      {
        "name": "松本 礼太",
        "club": "徳島ガンバロウズ",
        "league": "B.ONE"
      },
      {
        "name": "古野 拓巳",
        "club": "愛媛オレンジバイキングス",
        "league": "B.ONE"
      },
      {
        "name": "クベマ スティーブ",
        "club": "東京八王子ビートレインズ",
        "league": "B.ONE"
      },
      {
        "name": "大城 侑朔",
        "club": "東京八王子ビートレインズ",
        "league": "B.ONE"
      },
      {
        "name": "キエキエ トピー アリ",
        "club": "横浜エクセレンス",
        "league": "B.ONE"
      },
      {
        "name": "遥 天翼",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      },
      {
        "name": "秋山 皓太",
        "club": "立川ダイス",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "福岡③",
    "school": "八女学院高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "佐賀",
    "school": "県立佐賀北高等学校",
    "org": "佐賀県立佐賀北高等学校",
    "total": 2,
    "active": [
      {
        "name": "角田 太輝",
        "club": "佐賀バルーナーズ",
        "league": "B.PREMIER"
      },
      {
        "name": "白濱僚祐",
        "club": "島根スサノオマジック",
        "league": "B.PREMIER"
      }
    ]
  },
  {
    "pref": "長崎",
    "school": "県立長崎工業高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "熊本",
    "school": "九州学院高等学校",
    "org": "九州学院高等学校",
    "total": 1,
    "active": [
      {
        "name": "澤邉 圭太",
        "club": "熊本ヴォルターズ",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "大分",
    "school": "柳ヶ浦高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "宮崎",
    "school": "県立宮崎工業高等学校",
    "org": "宮崎県立宮崎工業高等学校",
    "total": 1,
    "active": [
      {
        "name": "相馬 卓弥",
        "club": "バンビシャス奈良",
        "league": "B.ONE"
      }
    ]
  },
  {
    "pref": "鹿児島",
    "school": "れいめい高等学校",
    "org": "",
    "total": 0,
    "active": []
  },
  {
    "pref": "沖縄",
    "school": "県立沖縄水産高等学校",
    "org": "",
    "total": 0,
    "active": []
  }
];
