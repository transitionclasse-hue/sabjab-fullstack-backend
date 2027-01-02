"""Convert a UTF-8 spreadsheet CSV to JSON for Add PYQs > Bulk paste. No database access."""
import csv
import json
import sys
from pathlib import Path

FIELDS = set("exam board subject chapter topic subtopic year marks negativeMarks difficulty type question answer explanation ncertRef videoExplanationUrl liveTeacherUrl imageUrl imageAlt".split())


def convert(path):
    result = []
    with Path(path).open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if not reader.fieldnames or "question" not in reader.fieldnames:
            raise ValueError("Include a question column. Use the provided pyq_template.csv headers.")
        for line, raw in enumerate(reader, 2):
            if None in raw:
                raise ValueError(f"Row {line} has extra columns. Check CSV quoting.")
            row = {k: v.strip() for k, v in raw.items() if k in FIELDS and v and v.strip()}
            if not row.get("question"):
                raise ValueError(f"Row {line} needs a question.")
            opts = [(raw.get(letter) or "").strip() for letter in "ABCD"]
            if any(opts) or row.get("type") == "MCQ":
                key = (raw.get("correct") or "").strip().upper()
                if not all(opts) or key not in list("ABCD"):
                    raise ValueError(f"Row {line} needs four options and a correct letter A to D.")
                row.update(type="MCQ", options=opts, correctOptionIndex="ABCD".index(key))
            elif not row.get("answer"):
                raise ValueError(f"Row {line} needs an answer.")
            result.append(row)
    if not 1 <= len(result) <= 100:
        raise ValueError("Use 1 to 100 rows per CSV.")
    return result


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python3 pyq_paste.py questions.csv")
    try:
        print(json.dumps(convert(sys.argv[1]), ensure_ascii=False, indent=2))
    except (OSError, ValueError, csv.Error) as error:
        sys.exit(str(error))
