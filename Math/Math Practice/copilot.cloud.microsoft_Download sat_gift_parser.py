#!/usr/bin/env python3
"""SAT-GIFT 1.0 converter, validator, and test-manifest generator.

Examples:
 python tools/sat_gift_parser.py questions/ --out-dir data/
 python tools/sat_gift_parser.py questions/math-practice-07.gift -o data/math-practice-07.js
 python tools/sat_gift_parser.py questions/ --out-dir data/ --format json
 python tools/sat_gift_parser.py questions/ --validate-only

For offline/online lazy loading, use the default JS format. The manifest is
written as data/tests.js and contains relative filenames only, not questions.
"""
import argparse
import base64
import json
import math
import re
import sys
from pathlib import Path

META = re.compile(r'^\s*//\s*@sat:([a-z][a-z0-9-]*)\s*=\s*(.*?)\s*$')
NAME = re.compile(r'^::([^:\r\n]+)::$')
DOMAINS = {'Algebra', 'Advanced Math', 'Problem-Solving and Data Analysis', 'Geometry and Trigonometry'}
TEST_REQUIRED = {'format-version', 'test-id', 'title', 'section', 'duration'}
QUESTION_REQUIRED = {'id', 'domain', 'skill', 'difficulty', 'type'}
TEST_FIELDS = TEST_REQUIRED | {'description', 'target-score', 'difficulty', 'question-count', 'calculator', 'version', 'created', 'shuffle-questions', 'shuffle-options', 'author'}
QUESTION_FIELDS = QUESTION_REQUIRED | {'estimated-time', 'calculator', 'tags', 'source', 'image', 'points'}

class GiftError(ValueError):
    pass

def error(path, line, message):
    raise GiftError(f'{path}:{line}: {message}')

def metadata(lines, pos, path, allowed, stop_at_question=False):
    found = {}
    while pos < len(lines):
        text = lines[pos].strip()
        m = META.match(text)
        if m:
            key, val = m.groups()
            if stop_at_question and key == 'id':
                break
            if key in found:
                error(path, pos+1, f'duplicate metadata: {key}')
            if key not in allowed:
                print(f'WARNING {path}:{pos+1}: unknown metadata {key}', file=sys.stderr)
            found[key] = val.strip()
            pos += 1
        elif not text or text.startswith('//'):
            pos += 1
        else:
            break
    return found, pos

def number(meta, key, path, line, required=False):
    if key not in meta:
        if required: error(path, line, f'missing {key}')
        return None
    try: n = int(meta[key])
    except ValueError: error(path, line, f'{key} must be an integer')
    if n <= 0: error(path, line, f'{key} must be positive')
    return n

def parse(path):
    lines = path.read_text(encoding='utf-8-sig').splitlines()
    head, i = metadata(lines, 0, path, TEST_FIELDS, stop_at_question=True)
    missing = TEST_REQUIRED - head.keys()
    if missing: error(path, 1, 'missing test metadata: ' + ', '.join(sorted(missing)))
    if head['format-version'] != '1.0': error(path, 1, 'only format-version=1.0 is supported')
    if head['section'] != 'Math': error(path, 1, 'only section=Math is supported')
    duration = number(head, 'duration', path, 1, True)
    declared = number(head, 'question-count', path, 1)
    for key in ('shuffle-questions', 'shuffle-options'):
        if key in head and head[key] not in ('true', 'false'):
            error(path, 1, f'{key} must be true or false')
    questions, ids = [], set()
    while i < len(lines):
        start = i+1
        qm, i = metadata(lines, i, path, QUESTION_FIELDS)
        if i == len(lines):
            if qm: error(path, start, 'orphaned question metadata')
            break
        missing = QUESTION_REQUIRED - qm.keys()
        if missing: error(path, start, 'missing question metadata: ' + ', '.join(sorted(missing)))
        m = NAME.fullmatch(lines[i].strip())
        if not m or m.group(1) != qm['id']: error(path, i+1, 'question name must match @sat:id')
        if qm['id'] in ids: error(path, i+1, 'duplicate question id: '+qm['id'])
        ids.add(qm['id'])
        if qm['domain'] not in DOMAINS: error(path, i+1, 'invalid domain')
        if qm['difficulty'] not in ('Easy', 'Medium', 'Hard'): error(path, i+1, 'invalid difficulty')
        if qm['type'] not in ('mcq', 'numeric'): error(path, i+1, 'unsupported question type')
        for key in ('estimated-time', 'points'): number(qm, key, path, i+1)
        i += 1
        prompt = []
        while i < len(lines) and lines[i].strip() != '{':
            if META.match(lines[i]): error(path, i+1, 'metadata inside prompt')
            prompt.append(lines[i]); i += 1
        if i == len(lines): error(path, i, 'missing answer block')
        prompt = '\n'.join(prompt).strip()
        if not prompt: error(path, i+1, 'empty prompt')
        i += 1
        options, correct, numeric, feedback = [], None, None, []
        explaining, closed = False, False
        while i < len(lines):
            line = lines[i].strip()
            if line == '}':
                closed = True; i += 1; break
            if line.startswith('####'):
                if explaining: error(path, i+1, 'duplicate explanation')
                explaining = True; feedback.append(line[4:])
            elif explaining: feedback.append(lines[i])
            elif line:
                if qm['type'] == 'mcq':
                    if line[0] not in ('=', '~') or not line[1:].strip():
                        error(path, i+1, 'invalid MCQ option')
                    if line[0] == '=':
                        if correct is not None: error(path, i+1, 'multiple correct answers')
                        correct = len(options)
                    options.append(line[1:].strip())
                else:
                    if numeric is not None or not line.startswith('#'):
                        error(path, i+1, 'numeric questions require one #value:tolerance')
                    value, sep, tol = line[1:].partition(':')
                    if not sep: error(path, i+1, 'numeric answer requires tolerance')
                    try:
                        v, t = float(value), float(tol)
                        if not math.isfinite(v) or not math.isfinite(t) or t < 0: raise ValueError()
                    except ValueError: error(path, i+1, 'invalid numeric answer or tolerance')
                    numeric = (value.strip(), t)
            i += 1
        if not closed: error(path, i, 'unclosed answer block')
        explanation = '\n'.join(feedback).strip()
        if not explanation: error(path, i, 'missing #### explanation')
        if qm['type'] == 'mcq':
            if len(options) != 4 or correct is None: error(path, i, 'MCQ needs four options and one correct answer')
            answer = 'ABCD'[correct]
        else:
            if numeric is None: error(path, i, 'missing numerical answer')
            answer = numeric[0]
        q = {'id': qm['id'], 'type': qm['type'], 'domain': qm['domain'],
             'skill': qm['skill'], 'difficulty': qm['difficulty'],
             'question': prompt, 'explanation': explanation,
             'answerEncoded': base64.b64encode(answer.encode()).decode('ascii')}
        if options: q['options'] = options
        if numeric: q['tolerance'] = numeric[1]
        for key, output in (('estimated-time', 'estimatedTime'), ('points', 'points')):
            if key in qm: q[output] = int(qm[key])
        for key in ('calculator', 'source', 'image'):
            if key in qm: q[key] = qm[key]
        if 'tags' in qm: q['tags'] = [t.strip() for t in qm['tags'].split(',') if t.strip()]
        questions.append(q)
    if not questions: error(path, 1, 'no questions')
    if declared is not None and declared != len(questions):
        error(path, 1, f'question-count={declared}, found {len(questions)}')
    result = {'schemaVersion': '1.0', 'testId': head['test-id'], 'title': head['title'],
              'section': head['section'], 'durationMinutes': duration,
              'questionCount': len(questions), 'questions': questions}
    for key, output in (('description', 'description'), ('target-score', 'targetScore'),
                        ('difficulty', 'difficulty'), ('version', 'version'), ('calculator', 'calculator')):
        if key in head: result[output] = head[key]
    for key, output in (('shuffle-questions', 'shuffleQuestions'), ('shuffle-options', 'shuffleOptions')):
        if key in head: result[output] = head[key] == 'true'
    return result

def js_string(data):
    return json.dumps(data, ensure_ascii=False, indent=2).replace('<', '\\u003c').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')

def output_data(data, path, fmt):
    path.parent.mkdir(parents=True, exist_ok=True)
    if fmt == 'js':
        text = 'window.SAT_TESTS = window.SAT_TESTS || {};\n'
        text += 'window.SAT_TESTS['+json.dumps(data['testId'])+'] = '+js_string(data)+';\n'
    else: text = json.dumps(data, ensure_ascii=False, indent=2)+'\n'
    path.write_text(text, encoding='utf-8')

def output_manifest(entries, path):
    """Each entry has id, title, file, questions, duration, targetScore, difficulty."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text('window.SAT_TEST_MANIFEST = '+js_string(entries)+';\n', encoding='utf-8')

def main(argv=None):
    ap = argparse.ArgumentParser(description='Convert SAT-GIFT and generate a lazy-load test manifest')
    ap.add_argument('source', type=Path, help='one .gift file or directory of .gift files')
    ap.add_argument('-o', '--output', type=Path, help='output for single input')
    ap.add_argument('--out-dir', type=Path, help='output directory (default: source parent/data)')
    ap.add_argument('--format', choices=('js', 'json'), default='js')
    ap.add_argument('--manifest', type=Path, help='manifest path (default: <out-dir>/tests.js)')
    ap.add_argument('--no-manifest', action='store_true')
    ap.add_argument('--validate-only', action='store_true')
    args = ap.parse_args(argv)
    if args.source.is_dir(): files = sorted(args.source.glob('*.gift'))
    elif args.source.is_file(): files = [args.source]
    else: ap.error('source does not exist')
    if not files: ap.error('no .gift files found')
    if args.output and len(files) != 1: ap.error('-o requires one input file')
    if args.output and args.out_dir: ap.error('use -o or --out-dir, not both')
    if args.format == 'json' and not args.no_manifest and not args.validate_only:
        ap.error('JSON is not classic-script lazy-loadable; use --no-manifest or --format js')
    out_dir = args.out_dir or (args.output.parent if args.output else args.source.parent / 'data' if args.source.is_file() else args.source / 'data')
    results, failed, used_ids, used_names = [], False, set(), set()
    for file in files:
        try:
            data = parse(file)
            if data['testId'] in used_ids: raise GiftError(f'{file}: duplicate test-id {data["testId"]}')
            used_ids.add(data['testId'])
            dest = args.output or out_dir / (file.stem + '.' + args.format)
            if dest.name in used_names: raise GiftError(f'{file}: duplicate output filename {dest.name}')
            used_names.add(dest.name)
            results.append((file, data, dest))
        except (GiftError, OSError, UnicodeError) as exc:
            print('ERROR '+str(exc), file=sys.stderr); failed = True
    if failed: return 1  # all-or-nothing: do not publish partial manifest
    if args.validate_only:
        for file, data, _ in results: print(f'OK {file}: {data["questionCount"]} questions')
        return 0
    manifest = []
    for file, data, dest in results:
        output_data(data, dest, args.format)
        manifest.append({'id': data['testId'], 'title': data['title'],
                         'file': dest.name, 'questions': data['questionCount'],
                         'duration': data['durationMinutes'],
                         'targetScore': data.get('targetScore', ''),
                         'difficulty': data.get('difficulty', '')})
        print(f'OK {file}: {data["questionCount"]} questions -> {dest}')
    if not args.no_manifest:
        manifest_path = args.manifest or out_dir / 'tests.js'
        output_manifest(manifest, manifest_path)
        print(f'Manifest: {len(manifest)} tests -> {manifest_path}')
    return 0

if __name__ == '__main__': sys.exit(main())
