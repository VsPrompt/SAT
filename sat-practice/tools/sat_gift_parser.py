#!/usr/bin/env python3
"""SAT-GIFT 1.0 validator/converter. Python 3.9+, standard library only.

Usage:
  python sat_gift_parser.py questions/math-practice-07.gift -o data/math-practice-07.js
  python sat_gift_parser.py questions/math-practice-07.gift -o data/math-practice-07.json --format json
  python sat_gift_parser.py questions/ --out-dir data/

Generated classic JavaScript works with <script src="..."> on file:// and HTTPS.
Base64 answer fields are obfuscation, NOT encryption.
"""

import argparse
import base64
import json
import math
import re
import sys
from pathlib import Path

META = re.compile(r"^\s*//\s*@sat:([a-z][a-z0-9-]*)\s*=\s*(.*?)\s*$")
NAME = re.compile(r"^::(.+?)::$")
WEIGHT_PREFIX = re.compile(r"^%-?\d+(?:\.\d+)?%")

DOMAINS = {
    "Algebra",
    "Advanced Math",
    "Problem-Solving and Data Analysis",
    "Geometry and Trigonometry",
}
TEST_REQUIRED = {"format-version", "test-id", "title", "section", "duration"}
QUESTION_REQUIRED = {"id", "domain", "skill", "difficulty", "type"}
TEST_FIELDS = TEST_REQUIRED | {
    "description",
    "target-score",
    "difficulty",
    "question-count",
    "calculator",
    "version",
    "created",
    "shuffle-questions",
    "shuffle-options",
    "author",
}
QUESTION_FIELDS = QUESTION_REQUIRED | {
    "estimated-time",
    "calculator",
    "tags",
    "source",
    "image",
    "points",
}


class GiftError(ValueError):
    pass


def fail(path, line, message):
    raise GiftError(f"{path}:{line}: {message}")


def read_meta(lines, i, path, allowed):
    result = {}
    while i < len(lines):
        m = META.match(lines[i])
        if m:
            k, v = m.groups()
            if allowed is TEST_FIELDS and k == "id":
                break
            if k in result:
                fail(path, i + 1, f"duplicate metadata: {k}")
            if k not in allowed:
                print(f"WARNING {path}:{i+1}: unknown metadata {k}", file=sys.stderr)
            result[k] = v.strip()
            i += 1
        elif not lines[i].strip() or (
            lines[i].lstrip().startswith("//")
            and not lines[i].lstrip().startswith("// @sat:")
        ):
            i += 1
        else:
            break
    return result, i


def integer(meta, key, path, line, required=False, positive=False):
    if key not in meta:
        if required:
            fail(path, line, f"missing {key}")
        return None
    try:
        n = int(meta[key])
    except ValueError:
        fail(path, line, f"{key} must be an integer")
    if n < (1 if positive else 0):
        fail(path, line, f"{key} must be {'positive' if positive else 'nonnegative'}")
    return n


def parse_numeric_line(text, path, line):
    if not text.startswith("#"):
        fail(path, line, "numeric answer must start with #")
    value, sep_tol, tol = text[1:].partition(":")
    if not sep_tol:
        fail(path, line, "numeric answer requires #value:tolerance")
    try:
        val, tolerance = float(value), float(tol)
        if not (math.isfinite(val) and math.isfinite(tolerance)) or tolerance < 0:
            raise ValueError()
    except ValueError:
        fail(path, line, "invalid numeric answer/tolerance")
    return {"value": value.strip(), "tolerance": tolerance}


def parse(path):
    lines = path.read_text(encoding="utf-8-sig").splitlines()
    test, i = read_meta(lines, 0, path, TEST_FIELDS)

    missing = TEST_REQUIRED - test.keys()
    if missing:
        fail(path, 1, f"missing test metadata: {', '.join(sorted(missing))}")
    if test["format-version"] != "1.0":
        fail(path, 1, "only SAT-GIFT format-version=1.0 supported")
    if test["section"] != "Math":
        fail(path, 1, "this parser currently supports section=Math")

    duration = integer(test, "duration", path, 1, positive=True)
    declared = integer(test, "question-count", path, 1, positive=True)
    for k in ("shuffle-questions", "shuffle-options"):
        if k in test and test[k] not in ("true", "false"):
            fail(path, 1, f"{k} must be true or false")

    questions = []
    seen = set()

    while i < len(lines):
        meta_start = i + 1
        qm, i = read_meta(lines, i, path, QUESTION_FIELDS)
        if i == len(lines):
            if qm:
                fail(path, meta_start, "orphaned question metadata")
            break

        missing = QUESTION_REQUIRED - qm.keys()
        if missing:
            fail(path, meta_start, f"missing question metadata: {', '.join(sorted(missing))}")

        m = NAME.match(lines[i].strip())
        if not m:
            fail(path, i + 1, "expected ::QUESTION-ID:: or ::QUESTION-ID | Title:: after metadata")

        q_id, sep, q_title = m.group(1).partition("|")
        q_id = q_id.strip()
        q_title = q_title.strip()

        if sep and not q_title:
            fail(path, i + 1, "empty question title after |")
        if q_id != qm["id"]:
            fail(path, i + 1, "question name does not match @sat:id")
        if qm["id"] in seen:
            fail(path, i + 1, f"duplicate question ID {qm['id']}")
        seen.add(qm["id"])

        if qm["domain"] not in DOMAINS:
            fail(path, i + 1, "invalid SAT domain")
        if qm["difficulty"] not in ("Easy", "Medium", "Hard"):
            fail(path, i + 1, "invalid difficulty")
        if qm["type"] not in ("mcq", "numeric"):
            fail(path, i + 1, "type must be mcq or numeric")
        for k in ("estimated-time", "points"):
            integer(qm, k, path, i + 1, positive=True)

        i += 1
        prompt = []
        while i < len(lines) and not lines[i].strip().startswith("{"):
            if META.match(lines[i]):
                fail(path, i + 1, "metadata inside question prompt")
            prompt.append(lines[i])
            i += 1

        if i >= len(lines):
            fail(path, i, "missing answer block {")
        prompt = "\n".join(prompt).strip()
        if not prompt:
            fail(path, i + 1, "empty question prompt")

        options, correct_index, numeric, feedback = [], None, None, []
        in_feedback = False
        closed = False

        open_line = lines[i].strip()
        if len(open_line) > 1 and open_line.endswith("}"):
            # Single-line answer block, e.g., {#4:0.01}
            inner = open_line[1:-1].strip()
            if not inner:
                fail(path, i + 1, "empty answer block")
            if qm["type"] == "numeric":
                numeric = parse_numeric_line(inner, path, i + 1)
            else:
                fail(path, i + 1, "single-line MCQ answer block not supported")
            closed = True
            i += 1
        else:
            if open_line != "{":
                fail(path, i + 1, "expected '{' on its own line or complete '{...}' block")
            i += 1
            while i < len(lines):
                text = lines[i].strip()
                if text == "}":
                    closed = True
                    i += 1
                    break
                if text.startswith("####"):
                    if in_feedback:
                        fail(path, i + 1, "duplicate general feedback")
                    in_feedback = True
                    feedback.append(text[4:])
                elif in_feedback:
                    feedback.append(lines[i])
                elif text:
                    if qm["type"] == "mcq":
                        if not text.startswith(("=", "~")):
                            fail(path, i + 1, "MCQ answer must begin = or ~")
                        choice_text = WEIGHT_PREFIX.sub("", text[1:].strip()).strip()
                        if not choice_text:
                            fail(path, i + 1, "empty answer choice")
                        if text.startswith("="):
                            if correct_index is not None:
                                fail(path, i + 1, "multiple correct MCQ answers")
                            correct_index = len(options)
                        options.append(choice_text)
                    else:
                        if numeric is not None:
                            fail(path, i + 1, "multiple numerical answers not supported in v1")
                        numeric = parse_numeric_line(text, path, i + 1)
                i += 1

        if not closed:
            fail(path, i, "unclosed answer block")

        # Support #### explanation placed after the closing '}' block
        if not in_feedback:
            while i < len(lines) and (
                not lines[i].strip()
                or (
                    lines[i].lstrip().startswith("//")
                    and not lines[i].lstrip().startswith("// @sat:")
                )
            ):
                i += 1
            if i < len(lines) and lines[i].strip().startswith("####"):
                in_feedback = True
                feedback.append(lines[i].strip()[4:])
                i += 1
                while i < len(lines):
                    stripped = lines[i].strip()
                    if META.match(lines[i]) or NAME.match(stripped):
                        break
                    if lines[i].lstrip().startswith("//") and not lines[i].lstrip().startswith("// @sat:"):
                        break
                    if stripped.startswith("####"):
                        fail(path, i + 1, "duplicate general feedback")
                    feedback.append(lines[i])
                    i += 1

        explanation = "\n".join(feedback).strip()
        if not explanation:
            fail(path, i, "missing #### explanation")

        if qm["type"] == "mcq":
            if len(options) != 4 or correct_index is None:
                fail(path, i, "MCQ requires four choices and exactly one correct answer")
            canonical = "ABCD"[correct_index]
        else:
            if numeric is None:
                fail(path, i, "numeric answer missing")
            canonical = numeric["value"]

        question = {
            "id": qm["id"],
            "type": qm["type"],
            "domain": qm["domain"],
            "skill": qm["skill"],
            "difficulty": qm["difficulty"],
            "question": prompt,
            "explanation": explanation,
            "answerEncoded": base64.b64encode(canonical.encode("utf-8")).decode("ascii"),
        }
        if q_title:
            question["title"] = q_title
        if options:
            question["options"] = options
        if numeric is not None:
            question["tolerance"] = numeric["tolerance"]
        for k, dest in [("estimated-time", "estimatedTime"), ("points", "points")]:
            if k in qm:
                question[dest] = int(qm[k])
        for k in ("calculator", "source", "image"):
            if k in qm:
                question[k] = qm[k]
        if "tags" in qm:
            question["tags"] = [x.strip() for x in qm["tags"].split(",") if x.strip()]

        questions.append(question)

    if declared is not None and declared != len(questions):
        fail(path, 1, f"question-count={declared} but found {len(questions)}")
    if not questions:
        fail(path, 1, "no questions found")

    result = {
        "schemaVersion": "1.0",
        "testId": test["test-id"],
        "title": test["title"],
        "section": test["section"],
        "durationMinutes": duration,
        "questionCount": len(questions),
        "questions": questions,
    }
    for src, dest in [
        ("description", "description"),
        ("target-score", "targetScore"),
        ("difficulty", "difficulty"),
        ("version", "version"),
        ("calculator", "calculator"),
    ]:
        if src in test:
            result[dest] = test[src]
    for src, dest in [
        ("shuffle-questions", "shuffleQuestions"),
        ("shuffle-options", "shuffleOptions"),
    ]:
        if src in test:
            result[dest] = test[src] == "true"

    return result


def write_result(data, output, fmt):
    payload = json.dumps(data, ensure_ascii=False, indent=2)
    if fmt == "js":
        # Escape characters that could terminate script tags in embedded usage.
        payload = (
            payload.replace("<", "\\u003c")
            .replace("\u2028", "\\u2028")
            .replace("\u2029", "\\u2029")
        )
        payload = (
            "window.SAT_TESTS = window.SAT_TESTS || {};\n"
            "window.SAT_TESTS["
            + json.dumps(data["testId"])
            + "] = "
            + payload
            + ";\n"
        )
    else:
        payload += "\n"

    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(payload, encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(
        description="Validate SAT-GIFT 1.0 and build offline/online question data"
    )
    ap.add_argument("source", type=Path, help="GIFT file or directory of .gift files")
    ap.add_argument("-o", "--output", type=Path, help="output filename for one source file")
    ap.add_argument("--out-dir", type=Path, help="output directory (for one or many files)")
    ap.add_argument("--format", choices=("js", "json"), default="js")
    ap.add_argument("--validate-only", action="store_true")
    args = ap.parse_args()

    if args.source.is_dir():
        files = sorted(args.source.glob("*.gift"))
    elif args.source.is_file():
        files = [args.source]
    else:
        ap.error("source does not exist")

    if not files:
        ap.error("no .gift files found")
    if args.output and len(files) != 1:
        ap.error("-o requires one input file")
    if args.output and args.out_dir:
        ap.error("use -o or --out-dir, not both")

    failed = False
    for file in files:
        try:
            data = parse(file)
            if not args.validate_only:
                out = args.output or (args.out_dir or file.parent / "data") / (
                    file.stem + "." + args.format
                )
                write_result(data, out, args.format)
                print(f"OK {file}: {len(data['questions'])} questions -> {out}")
            else:
                print(f"OK {file}: {len(data['questions'])} questions")
        except (GiftError, OSError, UnicodeError) as exc:
            failed = True
            print(f"ERROR {exc}", file=sys.stderr)

    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
