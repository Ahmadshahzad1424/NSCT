import json
import glob
import os

subject_default_traps = {
    'problem-solving': 'Confusing Algorithm with Program: An algorithm is conceptual step-by-step logic independent of language syntax, while a program is an implementation with specific language constructs.',
    'programming': 'Shallow vs Deep Copy: A shallow copy only duplicates object references, causing mutations in one instance to affect the other. A deep copy recursively duplicates all nested objects.',
    'dsa': 'Monotonicity Assumption in Dijkstra: Dijkstra assumes edge weights are strictly non-negative. With negative weights, subpaths can become shorter, causing Dijkstra to compute wrong shortest paths.',
    'databases': 'Phantom Reads vs Non-Repeatable Reads: Non-repeatable reads occur when a transaction re-reads a specific row and finds modified values. Phantom reads occur when re-executing a range query returns newly inserted rows.',
    'software-engineering': 'Microservices vs Monolith Overhead: Microservices solve organizational team scaling but introduce distributed network latency, eventual consistency challenges, and complex distributed transaction boundaries.',
    'web-development': 'XSS vs CSRF Vulnerabilities: XSS injects malicious client-side script executed in the victim browser. CSRF tricks an authenticated browser into sending unauthorized HTTP requests.',
    'computer-networks': 'TCP Flow Control vs Congestion Control: Flow control protects the receiving host from buffer overflow via sliding window. Congestion control protects intermediate network routers from packet drops.',
    'ai-ml': 'Precision vs Recall Tradeoff: Precision measures how many selected items are relevant. Recall measures how many relevant items were selected. High precision often sacrifices recall.',
    'operating-systems': 'Context Switch Overhead: Process context switching invalidates the CPU Translation Lookaside Buffer (TLB) and page directory, whereas thread context switching shares virtual address space.',
    'cyber-security': 'Encoding vs Encryption vs Hashing: Encoding is for data representation (reversible without key). Encryption is for confidentiality (reversible with key). Hashing is one-way for integrity verification.'
}

# 1. Load subtopic traps from study notes
subtopic_traps = {}
for f in sorted(glob.glob('data/study_notes/*_notes.json')):
    with open(f, 'r', encoding='utf-8') as fp:
        notes = json.load(fp)
        for st in notes.get('subtopics', []):
            title = st.get('title', '').strip()
            traps = st.get('traps', [])
            if title and traps:
                cleaned_trap = ' '.join(traps[:3]).replace('⚠️', '').strip()
                subtopic_traps[title] = cleaned_trap

print(f'Indexed {len(subtopic_traps)} subtopics with traps.')

# 2. Enrich all_questions.json
with open('data/questions/all_questions.json', 'r', encoding='utf-8') as fp:
    all_data = json.load(fp)

enriched_count = 0
for q in all_data['questions']:
    st = q.get('subtopic', '').strip()
    sid = q.get('subjectId', '')
    if st in subtopic_traps:
        q['trapAlert'] = subtopic_traps[st]
    else:
        q['trapAlert'] = subject_default_traps.get(sid, 'Watch out for extreme absolute qualifiers like always or never which typically signal trap distractors.')
    enriched_count += 1

with open('data/questions/all_questions.json', 'w', encoding='utf-8') as fp:
    json.dump(all_data, fp, indent=2, ensure_ascii=False)

# 3. Also enrich individual subject JSON files in data/questions/
for f in sorted(glob.glob('data/questions/*.json')):
    if 'all_questions.json' in f:
        continue
    with open(f, 'r', encoding='utf-8') as fp:
        try:
            qs = json.load(fp)
            if isinstance(qs, list):
                for q in qs:
                    st = q.get('subtopic', '').strip()
                    sid = q.get('subjectId', '')
                    if st in subtopic_traps:
                        q['trapAlert'] = subtopic_traps[st]
                    else:
                        q['trapAlert'] = subject_default_traps.get(sid, 'Watch out for extreme absolute qualifiers.')
                with open(f, 'w', encoding='utf-8') as out_fp:
                    json.dump(qs, out_fp, indent=2, ensure_ascii=False)
        except Exception as e:
            print(f'Skipped {f}: {e}')

print(f'Successfully enriched {enriched_count} questions with trapAlert across all question files!')
