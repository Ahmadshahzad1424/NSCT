import os
import glob
import re
import zlib

def decode_hex_string(hex_str, offset=29):
    chars = []
    # clean any non-hex
    hex_str = re.sub(r'[^0-9a-fA-F]', '', hex_str)
    for i in range(0, len(hex_str), 4):
        chunk = hex_str[i:i+4]
        if len(chunk) == 4:
            code = int(chunk, 16)
            chars.append(chr(code + offset))
    return ''.join(chars)

def extract_text_from_pdf(filepath, offset=29):
    with open(filepath, 'rb') as f:
        content = f.read()

    streams = re.findall(b'stream[\r\n]+(.*?)[\r\n]+endstream', content, re.DOTALL)
    extracted_text = []

    for s in streams:
        try:
            decompressed = zlib.decompress(s).decode('utf-8', errors='ignore')
        except Exception:
            continue

        # Look for BT ... ET blocks
        bt_blocks = re.findall(r'BT\s*(.*?)\s*ET', decompressed, re.DOTALL)
        for bt in bt_blocks:
            # Look for TJ arrays with hex strings like [<0031...>] TJ
            for tj_match in re.findall(r'\[(.*?)\]\s*TJ', bt, re.DOTALL):
                hex_parts = re.findall(r'<([0-9a-fA-F]+)>', tj_match)
                for h in hex_parts:
                    extracted_text.append(decode_hex_string(h, offset))
            # Also look for single hex string like <0031...> Tj
            for tj_single in re.findall(r'<([0-9a-fA-F]+)>\s*Tj', bt):
                extracted_text.append(decode_hex_string(tj_single, offset))

    return '\n'.join(extracted_text)

if __name__ == '__main__':
    for pdf in sorted(glob.glob('NSCT_File_*.pdf')):
        text = extract_text_from_pdf(pdf)
        lines = [l.strip() for l in text.split('\n') if l.strip()]
        print(f"{pdf}: extracted {len(lines)} lines, {len(text)} chars")
        if lines:
            print("  Preview:", " | ".join(lines[:4]))
