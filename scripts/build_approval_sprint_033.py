#!/usr/bin/env python3
"""Build the Human Approval packet for Approval Sprint 033.

Scope (docs/ROSTER_EXPANSION_PLAN.md): batch_048, new persons from the
2026-27 B.NEXT rosters (Yuichi, 2026-12-01). Same Tier logic as Approval
Sprint 010 (this file was derived from build_approval_sprint_010.py).

Tier proposal is automatic (docs/APPROVAL_TIERING_PROPOSAL_V0.1.md); Yuichi
confirms Tier and gives the approval himself. This script never writes
data/master/*.csv and never records an approval.
"""

from __future__ import annotations

import csv
import subprocess
from collections import defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "data/verified/approval_sprint_033"
VERIFIED_COMMIT = "aaf55d3"
CREATED_AT = "2026-12-01"
TODAY = date(2026, 12, 1)
B32 = [ROOT / "data/verified" / "batch_048_wave_01"]
OFFICIAL_MARKERS = ("B.LEAGUE", "公式")
ESCALATE = {
    "ORG_NAME_HISTORY": "改称した組織（クラブ・学校）の同一性判断を含む",
    "ENROLLED_STUDENT": "高校「在学中」の表記があり在籍状況の確認が必要",
    "NON_SCHOOL_ENTRY": "出身校欄に学校以外（クラブチーム）の記載がある",
    "SCHOOL_NAME_UNREADABLE": "学校名の一部が読めず未登録の項目がある",
    "DATE_CONFLICT": "資料間で年の食い違いがある",
}


def read(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as h:
        return list(csv.DictReader(h))


def write(name: str, headers: list[str], rows: list[dict[str, str]]) -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with (OUTPUT / name).open("w", encoding="utf-8", newline="") as h:
        w = csv.DictWriter(h, fieldnames=headers, lineterminator="\n", extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)


def main() -> None:
    paths = [str(p.relative_to(ROOT)) for d in B32 for p in sorted(d.glob("*")) if p.is_file()]
    if subprocess.run(["git", "diff", "--quiet", VERIFIED_COMMIT, "--", *paths], cwd=ROOT).returncode:
        raise SystemExit("VERIFIED snapshot changed after promotion")

    master_people = {r["person_id"]: r["name"] for r in read(ROOT / "data/master/person.csv")}
    master_orgs = {r["organization_id"]: r["name"] for r in read(ROOT / "data/master/organization.csv")}
    as009_orgs: set[str] = set()

    persons, careers, orgs, evidence, sources, issues = {}, [], {}, [], {}, []
    origin = {}
    for d in B32:
        label = "Batch 33 " + d.name[-7:].replace("wave_", "Wave ")
        keep = (lambda pid: True)
        for r in read(d / "person_verified.csv"):
            if keep(r["person_id"]):
                persons[r["person_id"]] = r["name"]
                origin[r["person_id"]] = label
        cs = [c for c in read(d / "career_verified.csv") if keep(c["person_id"])]
        careers += [{**c, "verified_batch": label} for c in cs]
        cids = {c["career_id"] for c in cs}
        for r in read(d / "organization_verified.csv"):
            orgs.setdefault(r["organization_id"], r["name"])
        for s in read(d / "source_references.csv"):
            sources.setdefault(s["source_id"], {**s, "verified_batch": label})
        ev = [e for e in read(d / "evidence_records.csv") if e["entity_id"] in cids or (e["entity_type"] == "Person" and keep(e["entity_id"]))]
        evidence += [{**e, "verified_batch": label} for e in ev]
        for i in read(d / "issue_dispositions.csv"):
            if any(keep(p) and (p in persons or d in B32) for p in i["person_id"].split("|")):
                issues.append({**i, "verified_batch": label})
    used_orgs = {c["organization_id"] for c in careers}
    used_sources = {e["source_id"] for e in evidence}

    by_person = defaultdict(list)
    for c in careers:
        by_person[c["person_id"]].append(c)
    issues_by_person = defaultdict(list)
    for i in issues:
        for p in i["person_id"].replace(",", "|").split("|"):
            issues_by_person[p].append(i)
    ev_by_entity = defaultdict(list)
    for e in evidence:
        ev_by_entity[(e["entity_id"], e["field_name"])].append(e)
    birth = {e["entity_id"]: e["candidate_value"] for e in evidence if e["field_name"] in ("birth_date", "date_of_birth")}

    person_review, tiers = [], defaultdict(int)
    for pid in sorted(persons):
        reasons = []
        types = {i["issue_type"] for i in issues_by_person[pid]}
        reasons += [text for t, text in ESCALATE.items() if t in types]
        # Official-source check: every VERIFIED field must have at least one official Source.
        weak = []
        for c in by_person[pid]:
            for f in ("organization_id", "start", "end"):
                if not c[f] and f != "organization_id":
                    continue
                evs = ev_by_entity[(c["career_id"], f)]
                if evs and not any(any(m in sources[e["source_id"]]["publisher"] for m in OFFICIAL_MARKERS) for e in evs):
                    weak.append(f"{c['career_id']}.{f}")
        if weak:
            reasons.append("公式資料ではない出典だけで裏付けている項目がある（" + "、".join(weak[:4]) + ("ほか" if len(weak) > 4 else "") + "）")
        b = birth.get(pid, "")
        if b:
            y, m, d = map(int, b.split("-"))
            if TODAY.year - y - ((TODAY.month, TODAY.day) < (m, d)) < 18:
                reasons.append("18歳未満")
        tier = "Tier 2" if reasons else "Tier 1"
        tiers[tier] += 1
        cs = sorted(by_person[pid], key=lambda c: (c["start"] == "" and 0 or 1, c["start"]))
        person_review.append({
            "verified_batch": origin[pid], "person_id": pid, "name": persons[pid], "birth_date": b,
            "tier_proposal": tier,
            "tier_reasons": "／".join(reasons) or "現役B.LEAGUE選手・公式資料のみ・エスカレーション条件なし",
            "careers": str(len(cs)),
            "career_summary": "、".join(f"{orgs[c['organization_id']]}" + (f"（{c['start']}〜{c['end']}）" if c["start"] else "") for c in cs),
            "other_notes": "／".join(sorted(t for t in types if t not in ESCALATE and t not in ("HIGH_SCHOOL_PERIOD", "UNIVERSITY_PERIOD"))),
            "verified_commit": VERIFIED_COMMIT,
        })

    career_review = [{**c, "name": persons[c["person_id"]], "organization_name": orgs[c["organization_id"]],
                      "evidence_count": str(sum(len(ev_by_entity[(c["career_id"], f)]) for f in ("organization_id", "start", "end", "role"))),
                      "source_ids": "|".join(dict.fromkeys(e["source_id"] for f in ("organization_id", "start", "end") for e in ev_by_entity[(c["career_id"], f)]))}
                     for c in careers]
    organization_review = [{"organization_id": o, "name": orgs[o],
                            "status": "Master既存" if o in master_orgs else
                            "Approval Sprint 009で承認待ち" if o in as009_orgs else "新規（Master未登録）"}
                           for o in sorted(used_orgs)]
    m_careers = read(ROOT / "data/master/career.csv")

    write("person_review.csv", ["verified_batch", "person_id", "name", "birth_date", "tier_proposal", "tier_reasons", "careers", "career_summary", "other_notes", "verified_commit"], person_review)
    write("career_review.csv", ["verified_batch", "name", "career_id", "person_id", "organization_id", "role", "start", "end", "organization_name", "evidence_count", "source_ids"], career_review)
    write("organization_review.csv", ["organization_id", "name", "status"], organization_review)
    write("evidence_review.csv", ["verified_batch", "record_id", "entity_type", "entity_id", "field_name", "candidate_value", "source_id", "source_locator", "evidence_summary", "assessment", "checked_at", "issue_note"], evidence)
    write("source_review.csv", ["verified_batch", "source_id", "title", "publisher", "url", "accessed_at"], [sources[s] for s in sorted(used_sources)])
    write("hold_review.csv", ["verified_batch", "issue_id", "person_id", "related_id", "issue_type", "status", "description", "disposition"], issues)

    errors = []
    if len(persons) != 22:
        errors.append(f"persons: expected 22, got {len(persons)}")
    if set(persons) & set(master_people):
        errors.append("Master既存のPersonが混入")
    if len({c["career_id"] for c in careers}) != len(careers):
        errors.append("Career ID重複")
    if {c["career_id"] for c in careers} & {c["career_id"] for c in m_careers}:
        errors.append("既存Master Career IDと重複")
    for e in evidence:
        if e["assessment"] != "SUPPORTED":
            errors.append(f"{e['record_id']}: SUPPORTEDではない")
        if e["source_id"] not in sources:
            errors.append(f"{e['record_id']}: Sourceなし")
    for o in used_orgs:
        if o in master_orgs and master_orgs[o] != orgs[o]:
            errors.append(f"{o}: Master名と不一致")
    for pid in persons:
        if ("name" not in {e["field_name"] for e in evidence if e["entity_id"] == pid}):
            errors.append(f"{pid}: 氏名の根拠なし")
    seen = defaultdict(int)
    for c in careers:
        seen[(c["person_id"], c["organization_id"], c["start"])] += 1
    errors += [f"同じ人物・所属・開始年のCareerが重複 {k}" for k, v in seen.items() if v > 1]

    new_orgs = [o for o in organization_review if o["status"] != "Master既存"]
    (OUTPUT / "validation_report.md").write_text("\n".join([
        "# Approval Sprint 033 検証レポート", "", f"作成日：{CREATED_AT}", "",
        f"- 検証：{'PASS' if not errors else 'FAIL'}", f"- エラー：{len(errors)}件",
        f"- 対象人物：{len(persons)}名（Tier 1案 {tiers['Tier 1']}名、Tier 2案 {tiers['Tier 2']}名）",
        f"- Career：{len(careers)}件", f"- Organization：{len(organization_review)}件（うちMaster未登録{len(new_orgs)}件）",
        f"- Evidence：{len(evidence)}件", f"- Source：{len(used_sources)}件", f"- HOLD Issue：{len(issues)}件", "", "## エラー", "",
        *([f"- {e}" for e in errors] or ["- なし"])]) + "\n", encoding="utf-8")
    if errors:
        for e in errors[:20]:
            print(e)
        raise SystemExit("Approval Sprint 033 validation failed")

    t2 = [p for p in person_review if p["tier_proposal"] == "Tier 2"]
    reason_count = defaultdict(int)
    for p in t2:
        for r in p["tier_reasons"].split("／"):
            reason_count[r.split("（")[0]] += 1
    reason_lines = "\n".join(f"- {r}：{n}名" for r, n in sorted(reason_count.items(), key=lambda x: -x[1]))
    as009 = [o for o in organization_review if o["status"].startswith("Approval Sprint 009")]
    brand_new = [o for o in organization_review if o["status"] == "新規（Master未登録）"]
    (OUTPUT / "README.md").write_text(f"""# Approval Sprint 033

作成日：{CREATED_AT}

状態：HUMAN APPROVAL待ち。MASTER未反映・公開未実施。2段階承認。

## 対象

B.NEXT 2026-27のロスター起点の横展開（batch_048、`docs/ROSTER_EXPANSION_PLAN.md`）。

- 新規人物 **{len(persons)}名**（{min(persons)}〜{max(persons)}）、Career {len(careers)}件、SUPPORTED Evidence {len(evidence)}件
- VERIFIED snapshot commit：`{VERIFIED_COMMIT}`
- Organization：{len(organization_review)}件（Master既存{len(organization_review) - len(as009) - len(brand_new)}件、Master未登録{len(brand_new)}件（batch_048で作成））

**順序**：他の承認待ちのSprintには依存しない。

## Tier判定案（自動検証による案。確定はYuichi）

- Tier 1（簡易確認）案：{tiers['Tier 1']}名
- Tier 2（丁寧確認）案：{tiers['Tier 2']}名

Tier 2の理由（重複あり）：

{reason_lines}

判定案と理由は`person_review.csv`の`tier_proposal`・`tier_reasons`列。

## 判断範囲

`evidence_review.csv`のSUPPORTED Evidenceに対応するPerson・Career・Organizationが承認候補。`hold_review.csv`の{len(issues)}件は対象外。

## 確認してほしい点

- 登録していない2名：佐藤凰臥（三重、公式プロフィールに生年月日・出身校の表示なし）、井手優希（山口、Master登録済みのP000075と同一人物。生年月日1996年5月26日・福岡第一高校・現所属の山口パッツファイブが一致。PlayerIDの記録は別途）
- 表記の寄せ先：関西大学北陽高校→関西大学北陽高等学校、私立安城学園高等学校→安城学園高等学校、祐誠高校→祐誠高等学校、私立育英高等学校→育英高等学校（兵庫）、白鴎大学→白鷗大学（ORG000093、2026-10-01の統合どおり）
- 「東海大学 札幌キャンパス」は、東海大学九州と同じく東海大学とは別のOrganizationとして登録した
- 「海星高等学校」（三重）と「九州産業大学付属九州高等学校」は、既存の「海星学院高等学校」「九州産業大学付属九州産業高等学校」とは別の学校として登録した

この資料の作成はHuman Approvalではない。Yuichiが対象版・範囲・Tierを明示して承認した後に限り、Masterへ反映できる。
""", encoding="utf-8")
    (OUTPUT / "approval_request.md").write_text(f"""# Human Approval確認文（ドラフト・未使用）

この確認文は、Yuichiが資料を確認した後に、Yuichi自身の言葉で使用するための「たたき台」である。AIによる代筆・事前入力はしない。

> 対象：Approval Sprint 033（batch_048の新規{len(persons)}名・Career {len(careers)}件）。対象版：VERIFIED snapshot `{VERIFIED_COMMIT}`。Tier：判定案どおり（Tier 1 {tiers['Tier 1']}名／Tier 2 {tiers['Tier 2']}名）で確定。範囲：SUPPORTED Evidenceに対応するPerson・Career・Organization。判断：対象範囲をMasterへ反映してよい。`hold_review.csv`の全{len(issues)}件は対象外。

Tierの変更、除外したい人物・Careerがあれば、あわせて伝えてほしい。
""", encoding="utf-8")
    print(f"Approval Sprint 033: {len(persons)} persons (T1 {tiers['Tier 1']}, T2 {tiers['Tier 2']}), {len(careers)} careers, "
          f"{len(organization_review)} orgs ({len(new_orgs)} not in Master), {len(evidence)} evidence, {len(issues)} holds")
    print(reason_lines)


if __name__ == "__main__":
    main()
