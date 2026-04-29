import docx
import json
import re

doc = docx.Document(r'C:\Users\adity\Downloads\DSA MCQ Question Bank (1) (1).docx')

lines = []
for p in doc.paragraphs:
    text = p.text.strip()
    # clean up weird spaces if they exist
    if text:
        text = text.replace('\xa0', ' ')
        # Some lines were extracted with space between each letter "A )  6" -> "A) 6"
        # We'll just append raw text for now, assuming the python-docx extraction works normally
        lines.append(text)

# Let's extract Q151 to Q191
# Regex to match Q151., Q152., etc.
q_pattern = re.compile(r'^Q(\d+)\.')
opt_pattern = re.compile(r'^[A-D][\)\.]\s*(.*)')

questions = []
current_q = None

for line in lines:
    q_match = q_pattern.match(line)
    if q_match:
        q_id = int(q_match.group(1))
        if q_id >= 151:
            if current_q:
                questions.append(current_q)
            current_q = {
                "id": q_id,
                "topic": "Section 2: Code & Debugging",
                "question": line,
                "options": []
            }
    elif current_q and opt_pattern.match(line):
        opt_text = line.strip()
        # Ensure it starts with A), B), C), D) uniformly if needed
        # We will just append the raw option
        if len(current_q["options"]) < 4:
            current_q["options"].append(opt_text)
    elif current_q and not opt_pattern.match(line) and not q_pattern.match(line):
        # Could be multi-line question
        if len(current_q["options"]) == 0:
            current_q["question"] += "\n" + line

if current_q:
    questions.append(current_q)

# Load data.json
with open('./src/data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Append only if they don't exist
existing_ids = {q['id'] for q in data['mcqs']}
for q in questions:
    if q['id'] not in existing_ids:
        # pad options to 4 if needed
        while len(q["options"]) < 4:
            q["options"].append("Unknown")
        data['mcqs'].append(q)

with open('./src/data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=4)

print(f"Added {len([q for q in questions if q['id'] not in existing_ids])} questions to data.json.")
