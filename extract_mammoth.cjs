const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');

mammoth.extractRawText({path: 'C:/Users/adity/Downloads/DSA MCQ Question Bank (1) (1).docx'})
    .then(function(result){
        const text = result.value; 
        
        // Find Section 2
        const secIndex = text.indexOf("Section 2: Code & Debugging");
        if (secIndex === -1) {
            console.log("Section 2 not found");
            return;
        }
        
        const secText = text.substring(secIndex + "Section 2: Code & Debugging".length).trim();
        
        // Split by A)
        // Since we know there are 41 questions, we can split by A)
        const parts = secText.split(/\nA\)/);
        
        const questions = [];
        let currentQId = 151;
        
        for (let i = 1; i < parts.length; i++) {
            if (currentQId > 191) break;
            
            // The question text is everything in parts[i-1] after the previous D)
            let qText = "";
            if (i === 1) {
                qText = parts[0].trim();
            } else {
                const prevPart = parts[i-1];
                const dIdx = prevPart.indexOf('D)');
                if (dIdx !== -1) {
                    // find the first newline after D)
                    const newlineIdx = prevPart.indexOf('\n', dIdx);
                    if (newlineIdx !== -1) {
                        qText = prevPart.substring(newlineIdx).trim();
                    }
                }
            }
            
            // The options are in parts[i]
            const optPart = "A)" + parts[i];
            const aIdx = optPart.indexOf('A)');
            const bIdx = optPart.indexOf('\nB)');
            const cIdx = optPart.indexOf('\nC)');
            const dIdx = optPart.indexOf('\nD)');
            
            if (aIdx !== -1 && bIdx !== -1 && cIdx !== -1 && dIdx !== -1) {
                const optA = optPart.substring(aIdx, bIdx).trim();
                const optB = optPart.substring(bIdx, cIdx).trim();
                const optC = optPart.substring(cIdx, dIdx).trim();
                // optD goes until the first double newline or just the end of the line
                let endD = optPart.indexOf('\n\n', dIdx);
                if (endD === -1) endD = optPart.indexOf('\n', dIdx + 4); // roughly end of line
                if (endD === -1) endD = optPart.length;
                const optD = optPart.substring(dIdx, endD).trim();
                
                questions.push({
                    id: currentQId,
                    topic: "Section 2: Code & Debugging",
                    question: `Q${currentQId}. ` + qText.replace(/\n/g, ' '),
                    options: [optA, optB, optC, optD]
                });
                currentQId++;
            }
        }
        
        const dataPath = path.join(__dirname, 'src', 'data.json');
        const data = require(dataPath);
        
        // Remove old bad questions
        data.mcqs = data.mcqs.filter(q => q.id < 151 || q.id > 191);
        
        // Add parsed questions
        data.mcqs.push(...questions);
        
        fs.writeFileSync(dataPath, JSON.stringify(data, null, 4));
        console.log(`Successfully added ${questions.length} clean questions.`);
    })
    .catch(function(error) {
        console.error(error);
    });
