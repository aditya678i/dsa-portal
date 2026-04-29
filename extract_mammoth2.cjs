const fs = require('fs');
const path = require('path');

const text = fs.readFileSync('mammoth_out.txt', 'utf16le');
const secIndex = text.indexOf("Section 2: Code & Debugging");
if (secIndex === -1) {
    console.log("Section 2 not found");
    process.exit(1);
}

const secText = text.substring(secIndex + "Section 2: Code & Debugging".length).trim();
const parts = secText.split(/\r?\n\r?\nA\)|(?:\r?\n\r?\nA\.)/);

const questions = [];
let currentQId = 151;

for (let i = 1; i < parts.length; i++) {
    if (currentQId > 191) break;

    // question text is in the end of previous part
    let qText = "";
    if (i === 1) {
        qText = parts[0].trim();
    } else {
        const prevPart = parts[i - 1];
        // find D) or D.
        const dMatch = prevPart.match(/\r?\n\r?\nD\)|(?:\r?\n\r?\nD\.)/);
        if (dMatch) {
            // Find the newline after D option
            const dIdx = dMatch.index;
            let endOfD = prevPart.indexOf('\r\n\r\n', dIdx + 4);
            if (endOfD === -1) endOfD = prevPart.indexOf('\n\n', dIdx + 4);
            if (endOfD === -1) endOfD = prevPart.length; // Maybe last option? But there's another question after it!
            
            qText = prevPart.substring(endOfD).trim();
        }
    }

    // options are in parts[i]
    let optStr = parts[i];
    // Split by B), C), D) or B., C., D.
    const bMatch = optStr.match(/\r?\n\r?\nB\)|(?:\r?\n\r?\nB\.)/);
    const cMatch = optStr.match(/\r?\n\r?\nC\)|(?:\r?\n\r?\nC\.)/);
    const dMatch = optStr.match(/\r?\n\r?\nD\)|(?:\r?\n\r?\nD\.)/);

    if (bMatch && cMatch && dMatch) {
        const optA = optStr.substring(0, bMatch.index).trim();
        const optB = optStr.substring(bMatch.index + 4, cMatch.index).trim();
        const optC = optStr.substring(cMatch.index + 4, dMatch.index).trim();
        
        let endD = optStr.indexOf('\r\n\r\n', dMatch.index + 4);
        if (endD === -1) endD = optStr.indexOf('\n\n', dMatch.index + 4);
        if (endD === -1) endD = optStr.length;
        const optD = optStr.substring(dMatch.index + 4, endD).trim();

        questions.push({
            id: currentQId,
            topic: "Section 2: Code & Debugging",
            question: `Q${currentQId}. ${qText.replace(/\r?\n/g, ' ')}`,
            options: [`A) ${optA}`, `B) ${optB}`, `C) ${optC}`, `D) ${optD}`]
        });
        currentQId++;
    }
}

const dataPath = path.join(__dirname, 'src', 'data.json');
const data = require(dataPath);

// Remove broken questions from 151 to 191
data.mcqs = data.mcqs.filter(q => q.id < 151 || q.id > 191);

// Add the 41 parsed questions
data.mcqs.push(...questions);

fs.writeFileSync(dataPath, JSON.stringify(data, null, 4));
console.log(`Successfully added ${questions.length} clean questions.`);
