#!/usr/bin/env python3
"""Build the weekly_pipeline spec for players who left B.LEAGUE (B1/B2), wave 1.

Yuichi (2026-12-01):「引退した選手（NBL・bjリーグ時代）」→ 在籍5シーズン以上の120名から /
公式資料だけならTier 1扱い / 出身校も調べてから登録. Plan: claude/past-players-expansion.md
(project doc) and data/raw/research/bleague_past_players_targets_2026-12-01.tsv.

Inputs (RAW, stored verbatim):
- bleague_profiles_past_players_wave1_2026-12-01.txt: B.LEAGUE official profiles. For these
  players the profile shows only the クラブ所属履歴 (birth date and schools are blank).
- past_players_wave1_wikipedia_2026-12-01.tsv: Wikipedia (ja) infobox values with revision IDs.
  Identity was checked by comparing each article with the official history (all clubs matched for
  all 40) and each article has footnotes. Values that appear only inside {{要出典範囲}} are HOLD.

Club Careers come only from the official history (jba_lib.bleague_history: standings resolve the
abbreviation to the TeamID / Organization). Birth dates and school Careers come from Wikipedia and
carry the note 「公式未確認：Wikipedia日本語版…」, so the whole wave is Tier 2 (escalation: a READY
value whose only source is not official). The page never says 「引退」; it shows the last season.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from jba_lib.bleague_history import RAW, Resolver, all_organizations, parse_history, season_label, stints  # noqa: E402

CURRENT_SEASON = 2026
INFOBOX = "基礎情報"

# Schools per player, decided from the Wikipedia revision recorded in WIKI.
# (name of the school as registered, existing Organization ID or None for a new one, where it is written)
SCHOOLS_W1: dict[str, list[tuple[str, str | None, str]]] = {
    "10822": [("徳島市立高等学校", None, "高校"), ("筑波大学", "ORG000166", "大学")],
    "8518": [("福岡大学附属大濠高等学校", "ORG000127", "高校"), ("早稲田大学", "ORG000136", "大学")],
    "8536": [("兵庫県立川西緑台高等学校", None, "高校"), ("甲南大学", None, "大学")],
    "8580": [("北陸高等学校", "ORG000120", "高校"), ("東海大学", "ORG000015", "大学")],
    "8677": [("福島工業高校", None, "高校"), ("東北学院大学", None, "大学")],
    "8684": [("尽誠学園高等学校", "ORG000156", "本文 > 経歴：2008年4月、尽誠学園高校に進学")],
    "9032": [("日本大学山形高等学校", "ORG000471", "高校"), ("日本大学", "ORG000121", "大学")],
    "15757": [("新潟県立長岡大手高等学校", None, "高校"), ("駒澤大学", "ORG000212", "大学")],
    "8449": [("東海大学付属札幌高等学校", "ORG000243", "高校（東海大学付属第四高等学校）"), ("東海大学", "ORG000015", "大学")],
    "8590": [("興南高等学校", "ORG000272", "高校（興南高校）"), ("国際武道大学", "ORG000404", "大学")],
    "9310": [("福岡大学附属大濠高等学校", "ORG000127", "高校"), ("明治大学", "ORG000124", "大学")],
    "8479": [("日本大学東北高等学校", None, "高校")],
    "8565": [("柏市立柏高等学校", "ORG000275", "本文 > 経歴：2000年4月、千葉県の柏市立柏高等学校に進学"), ("日本大学", "ORG000121", "出身")],
    "8588": [],  # 東海大四高・中央大学 appear only inside {{要出典範囲}} → HOLD
    "8614": [("静岡県立清水東高等学校", None, "高校"), ("筑波大学", "ORG000166", "大学")],
    "8662": [("秋田県立能代工業高等学校", "ORG000159", "高校"), ("東海大学", "ORG000015", "大学")],
    "8739": [("大阪府立八尾高等学校", None, "高校"), ("筑波大学", "ORG000166", "大学")],
    "9347": [("高知中央高等学校", "ORG000475", "高校"), ("日本体育大学", "ORG000020", "大学")],
    "8452": [("ウィリス高等学校", None, "高校"), ("フェニックス・カレッジ", None, "大学"), ("ゴンザガ大学", "ORG000158", "大学")],
    "8542": [("青森県立弘前高等学校", None, "高校"), ("岩手大学", None, "大学")],
    "8446": [("明成高等学校", "ORG000147", "本文：明成高、青山学院大学でいずれも主将を務める"), ("青山学院大学", "ORG000030", "本文：明成高、青山学院大学でいずれも主将を務める")],
    "8451": [("大阪商業大学高等学校", "ORG000439", "高校"), ("関西大学", "ORG000301", "大学")],
    "8476": [("新潟県立新潟商業高等学校", "ORG000348", "高校"), ("東海大学", "ORG000015", "大学")],
    "8478": [("仙台市立仙台高等学校", "ORG000133", "高校"), ("白鷗大学", "ORG000093", "大学")],
    "8509": [("三重県立四日市工業高等学校", "ORG000131", "高校"), ("愛知学泉大学", "ORG000354", "大学")],
    "8528": [("新潟市立高志高等学校", None, "高校"), ("明治大学", "ORG000124", "大学")],
    "8531": [("日本大学豊山高等学校", "ORG000232", "高校"), ("日本大学", "ORG000121", "大学")],
    "8535": [("育英高等学校", "ORG000477", "高校"), ("拓殖大学", "ORG000031", "大学")],
    "8604": [("福岡市立福翔高等学校", None, "高校"), ("日本体育大学", "ORG000020", "大学")],
    "8671": [("日本大学山形高等学校", "ORG000471", "高校"), ("新潟経営大学", "ORG000105", "大学")],
    "8681": [("神奈川県立霧が丘高等学校", None, "高校"), ("神奈川大学", "ORG000210", "大学")],
    "8688": [("大阪府立岸和田高等学校", None, "高校"), ("天理大学", "ORG000168", "大学")],
    "9030": [("京北高等学校", "ORG000293", "高校"), ("慶應義塾大学", "ORG000185", "大学")],
    "9352": [("北海道大麻高等学校", None, "本文：北海道大麻高等学校、青山学院大学を経て"), ("青山学院大学", "ORG000030", "本文：北海道大麻高等学校、青山学院大学を経て")],
    "10881": [("洛南高等学校", "ORG000119", "高校"), ("日本大学", "ORG000121", "大学")],
    "8526": [("秋田県立能代工業高等学校", "ORG000159", "高校"), ("筑波大学", "ORG000166", "大学")],
    "8537": [("大阪府立豊島高等学校", None, "高校"), ("京都産業大学", "ORG000188", "大学")],
    "8547": [("秋田県立能代工業高等学校", "ORG000159", "高校"), ("駒澤大学", "ORG000212", "大学")],
    "8557": [("福岡大学附属大濠高等学校", "ORG000127", "高校"), ("筑波大学", "ORG000166", "大学")],
    "20025": [("横須賀学院高等学校", None, "高校"), ("青山学院大学", "ORG000030", "大学")],
}
HOLDS_W1 = {
    "8684": ("近畿大学の在籍", "Wikipediaでは{{要出典範囲}}の中にだけ記載がある", "近畿大学・関西学生連盟の資料、クラブの加入発表で確認"),
    "8588": ("東海大学付属第四高等学校・中央大学の在籍", "Wikipediaでは基礎情報と{{要出典範囲}}の中にだけ記載があり、出典の脚注がない", "クラブの加入発表・大会記録で確認"),
    "8479": ("大学", "Wikipediaに「高校卒業後はクラブチームでプレー」とあり、大学の記載なし（登録しない）", ""),
}

# Wave 2 (2026-12-04): players 41-80 of the targets list. Template keys here are 誕生日・高校・大学・出身
# ({{バスケットボール選手}}); when the infobox has no school, the sentence in the article body is used
# (never a sentence inside {{要出典範囲}}).
SCHOOLS_W2: dict[str, list[tuple[str, str | None, str]]] = {
    "20036": [("土浦日本大学高等学校", "ORG000134", "高校"), ("日本大学", "ORG000121", "大学")],
    "8598": [("新田高等学校", "ORG000406", "高校"), ("大阪商業大学", "ORG000479", "大学")],
    "8767": [("明徳義塾高等学校", "ORG000300", "高校"), ("天理大学", "ORG000168", "大学")],
    "8512": [("東海大学付属札幌高等学校", "ORG000243", "高校（東海大学付属第四高等学校）"), ("日本体育大学", "ORG000020", "大学")],
    "8550": [("茨城県立取手松陽高等学校", None, "高校"), ("日本大学", "ORG000121", "大学")],
    "8729": [("土浦日本大学高等学校", "ORG000134", "高校"), ("青山学院大学", "ORG000030", "大学")],
    "10299": [("秋田県立能代工業高等学校", "ORG000159", "高校（能代工業高等学校）"), ("八戸学院大学", None, "大学")],
    "8569": [("埼玉県立春日部高等学校", None, "高校（春日部高校）"), ("筑波大学", "ORG000166", "大学")],
    "8606": [("宮崎県立都城農業高等学校", None, "高校"), ("関東学院大学", "ORG000236", "大学")],
    "8643": [("明成高等学校", "ORG000147", "本文 > 来歴：2007年に明成高等学校に進学"),
             ("青山学院大学", "ORG000030", "本文 > 来歴：2010年4月、青山学院大学に進学")],
    "8653": [("作新学院高等学校", None, "本文 > 来歴：作新学院高校から専修大学に進み"),
             ("専修大学", "ORG000018", "本文 > 来歴：作新学院高校から専修大学に進み")],
    "8673": [("沖縄県立美来工科高等学校", None, "高校（沖縄県立中部工業高等学校）"), ("専修大学", "ORG000018", "大学")],
    "8721": [("岩手県立盛岡南高等学校", "ORG000261", "高校")],
    "8731": [("北海道大麻高等学校", "ORG000760", "高校（大麻高校）"), ("大阪商業大学", "ORG000479", "大学")],
    "8744": [("前橋育英高等学校", "ORG000215", "高校"), ("新潟医療福祉大学", "ORG000451", "大学")],
    "22486": [("メリノール高等学校(USA-Hawai)", "ORG000313", "高校（メリノール・スクール）")],
    "9319": [("安城学園高等学校", "ORG000407", "高校"), ("筑波大学", "ORG000166", "大学")],
    "9330": [("秋田県立能代工業高等学校", "ORG000159", "出身（能代工業高校）"), ("IMGアカデミー", "ORG000505", "出身")],
    "22394": [("東海大学付属札幌高等学校", "ORG000243", "高校（東海大学付属第四高等学校）"), ("東海大学", "ORG000015", "大学")],
    "8472": [("アラヌイ高等学校", None, "高校（アラヌイ高校、ニュージーランド）")],
    "9268": [("延岡学園高等学校", "ORG000194", "本文 > 来歴：2004年に延岡学園高校に進学"),
             ("鹿屋体育大学", "ORG000250", "本文 > 来歴：2007年、鹿屋体育大学に進学")],
    "9311": [("福岡大学附属大濠高等学校", "ORG000127", "高校"), ("慶應義塾大学", "ORG000185", "大学")],
    "10871": [("福岡市立福翔高等学校", "ORG000757", "高校"), ("東海大学九州", "ORG000095", "大学（東海大学九州キャンパス）")],
    "8836": [("北陸高等学校", "ORG000120", "高校"), ("大東文化大学", "ORG000128", "大学")],
    "9313": [("中村学園三陽高等学校", "ORG000393", "高校"), ("福岡大学", "ORG000449", "大学")],
    "10262": [("東山高等学校", "ORG000195", "本文 > 来歴：東山高校を経て、東海大学卒業"),
              ("東海大学", "ORG000015", "本文 > 来歴：東山高校を経て、東海大学卒業")],
    "10883": [("北陸高等学校", "ORG000120", "本文：北陸高等学校卒業後、中央大学に進学"),
              ("中央大学", "ORG000016", "本文：北陸高等学校卒業後、中央大学に進学")],
    "8450": [("島根県立松江東高等学校", None, "本文 > 来歴：島根県立松江東高等学校から青山学院大学を経て"),
             ("青山学院大学", "ORG000030", "本文 > 来歴：島根県立松江東高等学校から青山学院大学を経て")],
    "8459": [("秋田県立能代工業高等学校", "ORG000159", "本文 > 経歴：2000年4月、秋田県立能代工業高等学校に入学")],
}
NO_ARTICLE = "Wikipedia日本語版に記事がなく、出身校・生年月日の資料が見つからない（B.LEAGUE公式プロフィールも空欄）"
HOLDS_W2 = {
    "8459": ("東海大学の在籍", "Wikipediaでは{{要出典範囲}}の中にだけ記載がある", "東海大学・関東学生連盟の資料、クラブの加入発表で確認"),
    "8721": ("大学", "Wikipediaに「高校卒業後の2005年、オーエスジーフェニックスに入団」とあり、大学の記載なし（登録しない）", ""),
    "9330": ("大学", "WikipediaにIMGアカデミー卒業後は大学に進学せず帰国とあり、大学の記載なし（登録しない）", ""),
    "9321": ("生年月日・出身校（エル・カミノ・カレッジ）", "Wikipediaの記事に出典の脚注が1件もないため使わない", "クラブの加入発表で確認"),
    "8621": ("生年月日・出身校", "Wikipediaの「高橋祐二」は別人（B.LEAGUE公式の所属クラブが本文に出てこない）。ほかに資料が見つからない", "クラブの加入発表で確認"),
    **{pid: ("生年月日・出身校", NO_ARTICLE, "クラブの加入発表で確認")
       for pid in ("8618", "8742", "9220", "9221", "9413", "10836", "12658", "30461", "5100000037")},
}
NO_WIKI_W2 = {"9321", "8621", "8618", "8742", "9220", "9221", "9413", "10836", "12658", "30461", "5100000037"}

WAVES = {
    1: dict(DATE="2026-12-01", BATCH="049", SPRINT="034", PREFIX="B49W1", FIRST=(593, 3198, 743),
            PROFILES=RAW / "bleague_profiles_past_players_wave1_2026-12-01.txt",
            WIKI=RAW / "past_players_wave1_wikipedia_2026-12-01.tsv",
            OUT=RAW / "past_players_spec_wave1_2026-12-01.json", SCHOOLS=SCHOOLS_W1, HOLDS=HOLDS_W1, NO_WIKI=set(),
            TITLE="B.LEAGUE（B1・B2）での所属が終わった選手 第1弾（在籍5シーズン以上、40名）"),
    2: dict(DATE="2026-12-04", BATCH="050", SPRINT="035", PREFIX="B50W2", FIRST=(633, 3424, 763),
            PROFILES=RAW / "bleague_profiles_past_players_wave2_2026-12-04.txt",
            WIKI=RAW / "past_players_wave2_wikipedia_2026-12-04.tsv",
            OUT=RAW / "past_players_spec_wave2_2026-12-04.json", SCHOOLS=SCHOOLS_W2, HOLDS=HOLDS_W2, NO_WIKI=NO_WIKI_W2,
            TITLE="B.LEAGUE（B1・B2）での所属が終わった選手 第2弾（在籍5〜7シーズン、40名）"),
}


def main() -> None:
    W = WAVES[int(sys.argv[1]) if len(sys.argv) > 1 else 1]
    DATE, BATCH, SPRINT, PREFIX = W["DATE"], W["BATCH"], W["SPRINT"], W["PREFIX"]
    FIRST_PERSON, FIRST_CAREER, FIRST_ORG = W["FIRST"]
    PROFILES, WIKI, OUT, SCHOOLS, HOLDS, NO_WIKI = W["PROFILES"], W["WIKI"], W["OUT"], W["SCHOOLS"], W["HOLDS"], W["NO_WIKI"]
    orgs = all_organizations(exclude=(f"batch_{BATCH}",))
    resolver = Resolver(orgs)
    wiki = {}
    for line in WIKI.read_text(encoding="utf-8").splitlines():
        if line and not line.startswith("#"):
            c = line.split("\t")
            wiki[c[0]] = {"title": c[2], "revid": c[3], "url": c[4], "birth": c[5]}
    profiles = []
    for line in PROFILES.read_text(encoding="utf-8").splitlines():
        if line and not line.startswith("#"):
            c = line.split("|")
            profiles.append({"pid": c[0], "rname": c[4], "title": c[5], "hist": c[10]})

    spec = {"batch": BATCH, "sprint": SPRINT, "date": DATE, "prefix": PREFIX,
            "title": W["TITLE"],
            "tier": "Tier 2",
            "tier_reason": "生年月日・出身校の根拠がWikipedia日本語版（公式以外）だけのため（エスカレーション条件）。クラブ所属はB.LEAGUE公式の所属履歴"
                           + ("。Wikipediaを使わない選手（B.LEAGUE公式の所属履歴だけ）はTier 1（Yuichi 2026-12-01：公式資料だけならTier 1扱い）" if NO_WIKI else ""),
            "sources": {}, "new_persons": [], "new_orgs": [], "careers": [], "holds": []}
    new_org_ids: dict[str, str] = {}
    pseq, cseq, oseq = FIRST_PERSON, FIRST_CAREER, FIRST_ORG
    unresolved = []
    for p in profiles:
        use_wiki = p["pid"] not in NO_WIKI
        w = wiki.get(p["pid"]) if use_wiki else None
        pid = f"P{pseq:06d}"; pseq += 1
        if NO_WIKI:
            spec.setdefault("tier_by_person", {})[pid] = "Tier 2" if use_wiki else "Tier 1"
        prof, wk = f"prof_{p['pid']}", f"wiki_{p['pid']}"
        spec["sources"][prof] = {"title": f"{p['title']} 選手プロフィール", "publisher": "B.LEAGUE",
                                 "url": f"https://www.bleague.jp/roster_detail/?PlayerID={p['pid']}"}
        if w:
            spec["sources"][wk] = {"title": f"Wikipedia日本語版「{w['title']}」（版ID {w['revid']}）", "publisher": "Wikipedia",
                                   "url": w["url"]}
            note = f"公式未確認：Wikipedia日本語版「{w['title']}」（版ID {w['revid']}）"
        m = re.search(r"(\d{4})\|(\d{1,2})\|(\d{1,2})", w["birth"]) if w else None
        person = {"person_id": pid, "name": p["rname"], "source": prof, "locator": f"基本情報 > 選手名：{p['title']}"}
        if m:
            person.update({"birth_date": f"{m[1]}-{int(m[2]):02d}-{int(m[3]):02d}", "birth_source": wk,
                           "birth_locator": f"{INFOBOX} > 生年月日：{m[1]}年{int(m[2])}月{int(m[3])}日",
                           "birth_summary": "Wikipedia日本語版の基礎情報で生年月日を確認（B.LEAGUE公式プロフィールは空欄）",
                           "birth_note": note})
        spec["new_persons"].append(person)
        # Clubs (official history)
        resolved = []
        for y, ab in parse_history(p["hist"]):
            r = resolver.resolve(y, ab)
            if not r or not r["org"]:
                unresolved.append(f"{p['rname']} {season_label(y)} {ab}")
                continue
            resolved.append((y, ab, r))
        for org, items in stints(resolved):
            s, last = items[0][0], items[-1][0]
            end = "" if last >= CURRENT_SEASON else str(last + 1)
            rng = f"「{season_label(s)} {items[0][1]}」" + (f"〜「{season_label(last)} {items[-1][1]}」" if len(items) > 1 else "")
            spec["careers"].append({"career_id": f"C{cseq:06d}", "person_id": pid, "organization_id": org, "start": str(s), "end": end,
                                    "source": prof, "locator": f"クラブ所属履歴 > {rng}",
                                    "summary": f"B.LEAGUE公式の所属履歴（略称は公式順位表でTeamID {items[0][2]['tid']}に対応）" +
                                               ("" if end else "。2026-27在籍中")})
            cseq += 1
        # Schools (Wikipedia)
        for name, oid, where in (SCHOOLS[p["pid"]] if w else []):
            if oid is None:
                if name not in new_org_ids:
                    new_org_ids[name] = f"ORG{oseq:06d}"; oseq += 1
                    spec["new_orgs"].append({"organization_id": new_org_ids[name], "name": name})
                oid = new_org_ids[name]
            loc = where if where.startswith("本文") else f"{INFOBOX} > {where}：{name}"
            spec["careers"].append({"career_id": f"C{cseq:06d}", "person_id": pid, "organization_id": oid, "start": "", "end": "",
                                    "source": wk, "locator": loc, "summary": "Wikipedia日本語版で在籍を確認（入学・卒業年は未確認）",
                                    "note": note})
            cseq += 1
        if p["pid"] in HOLDS:
            what, why, nxt = HOLDS[p["pid"]]
            spec["holds"].append({"name": p["rname"], "description": f"{what}：{why}", "next_check": nxt})
    if unresolved:
        raise SystemExit("unresolved club abbreviations: " + "; ".join(unresolved))
    OUT.write_text(json.dumps(spec, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(spec['new_persons'])} persons, {len(spec['careers'])} careers, {len(spec['new_orgs'])} new orgs, "
          f"{len(spec['holds'])} holds; next free P{pseq:06d} C{cseq:06d} ORG{oseq:06d}")


if __name__ == "__main__":
    main()
