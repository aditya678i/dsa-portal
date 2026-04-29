import json
import re

with open('docx_content.txt', 'r', encoding='utf-16') as f:
    lines = f.readlines()

cleaned_lines = []
for line in lines:
    line = line.strip()
    if not line: continue
    # clean spaces between characters
    line = re.sub(r'(?<=\S) (?=\S)', '', line)
    cleaned_lines.append(line)

# Now we find Section 2
sec_idx = -1
for i, line in enumerate(cleaned_lines):
    if "Section2:Code&Debugging" in line.replace(" ", ""):
        sec_idx = i
        break

questions = []
q_id = 151
if sec_idx != -1:
    i = sec_idx + 1
    while i < len(cleaned_lines) and q_id <= 191:
        # A question block
        # Usually it's some text, followed by A), B), C), D)
        q_text = cleaned_lines[i]
        i += 1
        opts = []
        while i < len(cleaned_lines) and (cleaned_lines[i].startswith("A)") or cleaned_lines[i].startswith("B)") or cleaned_lines[i].startswith("C)") or cleaned_lines[i].startswith("D)")):
            opts.append(cleaned_lines[i])
            i += 1
        
        if len(opts) > 0:
            questions.append({
                "id": q_id,
                "topic": "Section 2: Code & Debugging",
                "question": f"Q{q_id}. {q_text}",
                "options": opts
            })
            q_id += 1
        else:
            # Maybe the question was multiple lines
            pass

with open('./src/data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

existing_ids = {q['id'] for q in data['mcqs']}
for q in questions:
    if q['id'] not in existing_ids:
        while len(q['options']) < 4:
            q['options'].append("Unknown")
        data['mcqs'].append(q)

with open('./src/data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=4)

print(f"Added {len(questions)} questions.")
