import os
import re
import zlib
import json

def decode_hex(h):
    res = []
    for i in range(0, len(h), 4):
        chunk = h[i:i+4]
        if len(chunk) == 4:
            code = int(chunk, 16) + 29
            if 32 <= code <= 126 or code in (10, 13):
                res.append(chr(code))
            elif code == 160:
                res.append(' ')
    return ''.join(res)

def extract_tokens(pdf_path):
    with open(pdf_path, 'rb') as f:
        c = f.read()

    streams = re.findall(b'stream[\r\n]+(.*?)[\r\n]+endstream', c, re.DOTALL)
    tokens = []

    for s in streams:
        try:
            t = zlib.decompress(s).decode('utf-8', errors='ignore')
        except Exception:
            continue

        for bt in re.findall(r'BT\s*(.*?)\s*ET', t, re.DOTALL):
            items = re.findall(r'/([A-Za-z0-9_]+)\s+\d+(?:\.\d+)?\s+Tf|\[(.*?)\]\s*TJ|<([0-9a-fA-F]+)>\s*Tj', bt, re.DOTALL)
            cur_font = None
            for font, tj, tj_single in items:
                if font:
                    cur_font = font
                elif tj:
                    h_parts = re.findall(r'<([0-9a-fA-F]+)>', tj)
                    text = ''.join([decode_hex(p) for p in h_parts]).strip()
                    if text:
                        tokens.append((cur_font, text))
                elif tj_single:
                    text = decode_hex(tj_single).strip()
                    if text:
                        tokens.append((cur_font, text))
    return tokens

def parse_subject_mcqs(tokens, subject_id):
    questions = []
    cur_subtopic = "General"
    cur_q = None
    state = "NONE"

    def finish_question():
        nonlocal cur_q
        if cur_q:
            opts = cur_q.get("options", {})
            if len(opts) == 4 and "A" in opts and "B" in opts and "C" in opts and "D" in opts:
                if not cur_q.get("correctAnswer"):
                    cur_q["correctAnswer"] = "A"
                questions.append(cur_q)
            cur_q = None

    for font, text in tokens:
        sub_m = re.match(r'^Subtopic\s+(\d+)\s*:\s*(.*)', text, re.IGNORECASE)
        if sub_m:
            finish_question()
            cur_subtopic = f"Subtopic {sub_m.group(1)}: {sub_m.group(2).strip()}"
            state = "NONE"
            continue

        if text.startswith("Deep Dive") or text.startswith("Quick Revision") or text.startswith("Stable Web Resources") or text.startswith("Quick Notes") or text.startswith("Common Traps"):
            finish_question()
            state = "NONE"
            continue

        q_match = re.match(r'^Q(\d+)\.\s*(.*)', text) or re.match(r'^Q(\d+):\s*(.*)', text)
        if q_match:
            finish_question()
            q_num = int(q_match.group(1))
            rest = q_match.group(2).strip()
            
            q_type = "Conceptual"
            type_m = re.match(r'^\((.*?)\)\s*(.*)', rest)
            if type_m:
                q_type = type_m.group(1).strip()
                q_text = type_m.group(2).strip()
            else:
                q_text = rest

            cur_q = {
                "id": f"{subject_id}-q{len(questions)+1:03d}",
                "originalNumber": q_num,
                "subtopic": cur_subtopic,
                "type": q_type,
                "question": q_text,
                "options": {},
                "correctAnswer": None,
                "explanation": ""
            }
            state = "QUESTION"
            continue

        if not cur_q:
            continue

        opt_m = re.match(r'^([A-D])\)\s*(.*)', text)
        if opt_m:
            opt_letter = opt_m.group(1)
            opt_text = opt_m.group(2).strip()
            cur_q["options"][opt_letter] = opt_text
            state = f"OPTION_{opt_letter}"

            if font == "UGUGND":
                cur_q["correctAnswer"] = opt_letter
            continue

        if state == "QUESTION":
            if cur_q["question"]:
                cur_q["question"] += " " + text
            else:
                type_m = re.match(r'^\((.*?)\)\s*(.*)', text)
                if type_m:
                    cur_q["type"] = type_m.group(1).strip()
                    cur_q["question"] = type_m.group(2).strip()
                else:
                    cur_q["question"] = text

        elif state in ("OPTION_A", "OPTION_B", "OPTION_C", "OPTION_D"):
            opt_key = state.split("_")[1]
            if font == "UGUGND" and not cur_q.get("correctAnswer"):
                cur_q["correctAnswer"] = opt_key

            if opt_key == "D":
                if cur_q["options"]["D"].endswith(".") or len(cur_q["options"]["D"]) > 30:
                    state = "EXPLANATION"
                    cur_q["explanation"] = text
                else:
                    cur_q["options"]["D"] += " " + text
            else:
                cur_q["options"][opt_key] += " " + text

        elif state == "EXPLANATION":
            if cur_q["explanation"]:
                cur_q["explanation"] += " " + text
            else:
                cur_q["explanation"] = text

    finish_question()
    return questions

if __name__ == '__main__':
    tokens = extract_tokens('NSCT_File_09_Operating-Systems.pdf')
    qs = parse_subject_mcqs(tokens, 'os')
    print(f"Parsed {len(qs)} questions from Operating Systems!")
    if qs:
        print("\n--- SAMPLE Q1 ---")
        print(json.dumps(qs[0], indent=2))
        print("\n--- SAMPLE Q2 ---")
        print(json.dumps(qs[1], indent=2))
        print("\n--- SAMPLE Q10 ---")
        print(json.dumps(qs[9], indent=2))
