#!/usr/bin/env python3
"""Master correction（承認後に実行）：ORG000571「コザ中学校」を
ORG000524「沖縄市立コザ中学校」に統合する。

提案：data/master/corrections/2026-12-21_org000571_org000524.md
前例：scripts/correct_org000017_org000019_dedup.py（ORG000017→ORG000019）

- career.csv：organization_id が ORG000571 の Career（C002893 並里成、C002913 ジャン・ローレンス・ハーパージュニア）を ORG000524 に付け替える
- evidence.csv：その Career の organization_id の根拠行の値を ORG000524 にする。source_locator（資料の表記「コザ中学校」）はそのまま残す
- organization.csv：ORG000571 の行を削除する
- data/candidate・data/verified の過去スナップショットは変更しない
"""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from jba_lib.csv_io import read_csv, write_csv  # noqa: E402
from jba_lib.organizations import load_organizations  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
MASTER = ROOT / "data" / "master"

RETIRED_ID = "ORG000571"
CANONICAL_ID = "ORG000524"
EXPECTED_CAREERS = {"C002893", "C002913"}


def main() -> None:
    organizations = load_organizations(MASTER / "organization.csv")
    if organizations.get(RETIRED_ID) != "コザ中学校" or organizations.get(CANONICAL_ID) != "沖縄市立コザ中学校":
        raise SystemExit("組織名が想定と違うため中止（データが変わっている）")

    career_path = MASTER / "career.csv"
    careers = read_csv(career_path)
    targets = {row["career_id"] for row in careers if row["organization_id"] == RETIRED_ID}
    if targets != EXPECTED_CAREERS:
        raise SystemExit(f"付け替え対象のCareerが想定と違うため中止：{sorted(targets)}")
    for row in careers:
        if row["organization_id"] == RETIRED_ID:
            row["organization_id"] = CANONICAL_ID
    write_csv(career_path, ["career_id", "person_id", "organization_id", "role", "start", "end"], careers)

    evidence_path = MASTER / "evidence.csv"
    evidence = read_csv(evidence_path)
    headers = list(evidence[0].keys())
    changed: list[str] = []
    for row in evidence:
        if row["entity_type"] == "Career" and row["field_name"] == "organization_id" and row["candidate_value"] == RETIRED_ID:
            row["candidate_value"] = CANONICAL_ID
            changed.append(row["record_id"])
        elif row["entity_type"] == "Organization" and row["entity_id"] == RETIRED_ID:
            row["entity_id"] = CANONICAL_ID
            changed.append(row["record_id"])
    write_csv(evidence_path, headers, evidence)

    organization_path = MASTER / "organization.csv"
    rows = read_csv(organization_path)
    remaining = [row for row in rows if row["organization_id"] != RETIRED_ID]
    if len(remaining) != len(rows) - 1:
        raise SystemExit(f"{RETIRED_ID} の行をちょうど1行削除できなかった")
    write_csv(organization_path, list(rows[0].keys()), remaining)

    print(f"Career付け替え（{RETIRED_ID}→{CANONICAL_ID}）：{sorted(targets)}")
    print(f"Evidence更新：{changed}")
    print(f"Organization削除：{RETIRED_ID}")


if __name__ == "__main__":
    main()
