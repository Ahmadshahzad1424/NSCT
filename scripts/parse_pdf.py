import zlib
import re

def decode_hex(h):
    return ''.join([chr(int(h[i:i+4], 16) + 29) for i in range(0, len(h), 4)])

def extract_pdf_lines(pdf_path):
    with open(pdf_path, 'rb') as f:
        content = f.read()

    streams = re.findall(b'stream[\r\n]+(.*?)[\r\n]+endstream', content, re.DOTALL)
    all_lines = []

    for s in streams:
        try:
            data = zlib.decompress(s).decode('utf-8', errors='ignore')
        except Exception:
            continue

        bt_blocks = re.findall(r'BT\s*(.*?)\s*ET', data, re.DOTALL)
        for bt in bt_blocks:
            # Match Tm commands and TJ / Tj commands in order
            # Tm: a b c d e f Tm
            # TJ: [...] TJ
            # Tj: <...> Tj
            commands = re.findall(r'(-?[\d\.]+\s+-?[\d\.]+\s+-?[\d\.]+\s+-?[\d\.]+\s+(-?[\d\.]+)\s+(-?[\d\.]+)\s+Tm)|(\[.*?\]\s*TJ)|(<[0-9a-fA-F]+>\s*Tj)', bt, re.DOTALL)
            
            cur_y = None
            cur_tokens = []

            for tm, x, y, tj, tj_single in commands:
                if tm:
                    y_val = float(y)
                    if cur_y is not None and abs(y_val - cur_y) > 3.0:
                        line_text = ' '.join(cur_tokens).strip()
                        if line_text:
                            all_lines.append((cur_y, line_text))
                        cur_tokens = []
                    cur_y = y_val
                elif tj:
                    hex_parts = re.findall(r'<([0-9a-fA-F]+)>', tj)
                    text = ''.join([decode_hex(p) for p in hex_parts]).strip()
                    if text:
                        cur_tokens.append(text)
                elif tj_single:
                    h = re.search(r'<([0-9a-fA-F]+)>', tj_single)
                    if h:
                        text = decode_hex(h.group(1)).strip()
                        if text:
                            cur_tokens.append(text)

            if cur_tokens:
                line_text = ' '.join(cur_tokens).strip()
                if line_text:
                    all_lines.append((cur_y if cur_y else 0.0, line_text))

    return all_lines

if __name__ == '__main__':
    lines = extract_pdf_lines('NSCT_File_09_Operating-Systems.pdf')
    print(f"Extracted {len(lines)} formatted lines:")
    for y, text in lines[15:45]:
        print(f"  {text}")
