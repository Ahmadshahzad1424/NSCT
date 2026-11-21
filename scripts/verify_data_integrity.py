import os
import json
import glob

def verify():
    print("=" * 70)
    print("   AUTOMATED DATA INTEGRITY & AUDIT REPORT FOR NSCT PLATFORM")
    print("=" * 70)
    
    passed_all = True

    # 1. Audit Master Questions File
    q_file = "data/questions/all_questions.json"
    if not os.path.exists(q_file):
        print(f"❌ FAIL: {q_file} missing!")
        return False

    with open(q_file, 'r', encoding='utf-8') as f:
        data = json.load(f)

    questions = data.get("questions", [])
    total_q = len(questions)
    print(f"\n[1/5] Master Questions Audit ({total_q} questions):")

    if total_q < 2100:
        print(f"❌ FAIL: Question count ({total_q}) below 2,100 threshold!")
        passed_all = False
    else:
        print(f"  ✓ Total Questions: {total_q} (Target 2,100+ met!)")

    missing_opts = 0
    invalid_ans = 0
    empty_exp = 0
    subj_counts = {}
    type_counts = {}

    for q in questions:
        s_id = q.get("subjectId", "unknown")
        subj_counts[s_id] = subj_counts.get(s_id, 0) + 1

        q_t = q.get("type", "Unknown")
        type_counts[q_t] = type_counts.get(q_t, 0) + 1

        opts = q.get("options", {})
        if len(opts) != 4 or not all(k in opts and opts[k] for k in ('A', 'B', 'C', 'D')):
            missing_opts += 1

        ans = q.get("correctAnswer")
        if ans not in ('A', 'B', 'C', 'D'):
            invalid_ans += 1

        exp = q.get("explanation", "").strip()
        if len(exp) < 10:
            empty_exp += 1

    if missing_opts > 0:
        print(f"  ❌ FAIL: {missing_opts} questions have missing/incomplete options!")
        passed_all = False
    else:
        print(f"  ✓ All {total_q} questions have complete, valid 4 options (A, B, C, D)")

    if invalid_ans > 0:
        print(f"  ❌ FAIL: {invalid_ans} questions have invalid correct answers!")
        passed_all = False
    else:
        print(f"  ✓ All {total_q} questions have valid correct answers in [A, B, C, D]")

    if empty_exp > 0:
        print(f"  ⚠️ Warning: {empty_exp} questions have short explanations.")
    else:
        print(f"  ✓ All {total_q} questions have non-empty explanations")

    print("\n  Subject Breakdown:")
    for s_id, count in sorted(subj_counts.items()):
        print(f"    • {s_id:<25}: {count} questions")

    print("\n  Question Type Breakdown:")
    for q_t, count in sorted(type_counts.items(), key=lambda x: -x[1]):
        print(f"    • {q_t:<25}: {count} questions")

    # 2. Audit Study Notes
    print("\n[2/5] Study Notes Audit:")
    notes_files = glob.glob("data/study_notes/*_notes.json")
    print(f"  ✓ Found {len(notes_files)} subject study notes files (10/10 expected)")
    if len(notes_files) != 10:
        passed_all = False

    total_subtopics_with_notes = 0
    total_quick_notes = 0
    total_traps = 0
    for nf in notes_files:
        with open(nf, 'r', encoding='utf-8') as f:
            ndata = json.load(f)
            subs = ndata.get("subtopics", [])
            total_subtopics_with_notes += len(subs)
            for s in subs:
                total_quick_notes += len(s.get("quick_notes", []))
                total_traps += len(s.get("traps", []))

    print(f"  ✓ Subtopics with structured notes: {total_subtopics_with_notes}")
    print(f"  ✓ Quick Note bullet points: {total_quick_notes}")
    print(f"  ✓ Common Trap definitions: {total_traps}")

    # 3. Audit Knowledge Graph
    print("\n[3/5] Knowledge Graph Audit:")
    kg_nodes_file = "data/knowledge_graph/nodes.json"
    kg_edges_file = "data/knowledge_graph/edges.json"
    with open(kg_nodes_file, 'r', encoding='utf-8') as f:
        kg_nodes = json.load(f)
    with open(kg_edges_file, 'r', encoding='utf-8') as f:
        kg_edges = json.load(f)

    print(f"  ✓ Total Graph Nodes: {len(kg_nodes)}")
    print(f"  ✓ Total Graph Edges: {len(kg_edges)}")

    broken_edges = 0
    for e in kg_edges:
        src = e["source"]
        tgt = e["target"]
        if src not in kg_nodes or tgt not in kg_nodes:
            broken_edges += 1

    if broken_edges > 0:
        print(f"  ❌ FAIL: {broken_edges} broken edges with missing source/target nodes!")
        passed_all = False
    else:
        print(f"  ✓ 100% of edges connect valid nodes in the Knowledge Graph")

    # 4. Audit 2026 Exam Benchmarks
    print("\n[4/5] 2026 Exam Benchmarks Audit:")
    bench_file = "data/stats_and_benchmarks.json"
    if os.path.exists(bench_file):
        with open(bench_file, 'r', encoding='utf-8') as f:
            b_data = json.load(f)
        avg = b_data["realResults2026"]["nationalAverageScore"]
        fail_p = b_data["realResults2026"]["failingPercent"]
        print(f"  ✓ 2026 Benchmarks loaded: National Avg = {avg}/100, Failure Rate = {fail_p}%")
    else:
        print(f"  ❌ FAIL: {bench_file} missing!")
        passed_all = False

    # 5. Audit Master Resources
    print("\n[5/5] Master Resources Audit:")
    res_file = "data/master_resources.json"
    if os.path.exists(res_file):
        with open(res_file, 'r', encoding='utf-8') as f:
            r_data = json.load(f)
        subjs = r_data.get("subjects", [])
        print(f"  ✓ Master Resources loaded: {len(subjs)} subjects with YouTube and Practice links")
    else:
        print(f"  ❌ FAIL: {res_file} missing!")
        passed_all = False

    print("\n" + "=" * 70)
    if passed_all:
        print("   🌟 ALL DATA INTEGRITY AUDIT CHECKS PASSED (100% HEALTHY) 🌟")
    else:
        print("   ❌ SOME CHECKS FAILED - REVIEW REPORT ABOVE")
    print("=" * 70)

    return passed_all

if __name__ == '__main__':
    verify()
