const fs = require('fs');
const path = require('path');

const answersText = `
Introduction to DSA (Q1–Q15)
Q1 → B
Q2 → B
Q3 → D
Q4 → C
Q5 → B
Q6 → B
Q7 → B
Q8 → C
Q9 → B
Q10 → B
Q11 → C
Q12 → B
Q13 → B
Q14 → C
Q15 → B

Arrays (Q16–Q30)
Q16 → C
Q17 → B
Q18 → C
Q19 → B
Q20 → A
Q21 → C
Q22 → B
Q23 → B
Q24 → D
Q25 → B
Q26 → B
Q27 → B
Q28 → C
Q29 → C
Q30 → B

Strings (Q31–Q45)
Q31 → B
Q32 → B
Q33 → B
Q34 → B
Q35 → B
Q36 → B
Q37 → A
Q38 → B
Q39 → B
Q40 → B
Q41 → B
Q42 → B
Q43 → C
Q44 → A
Q45 → A

Recursion (Q46–Q60)
Q46 → B
Q47 → B
Q48 → A
Q49 → B
Q50 → B
Q51 → B
Q52 → C
Q53 → B
Q54 → B
Q55 → A
Q56 → B
Q57 → B
Q58 → B
Q59 → B
Q60 → B

Singly Linked List (Q61–Q75)
Q61 → B
Q62 → A
Q63 → B
Q64 → B
Q65 → B
Q66 → D
Q67 → C
Q68 → B
Q69 → B
Q70 → A
Q71 → D
Q72 → B
Q73 → B
Q74 → B
Q75 → B

Doubly & Circular Linked List (Q76–Q90)
Q76 → C
Q77 → B
Q78 → B
Q79 → A
Q80 → A
Q81 → A
Q82 → B
Q83 → B
Q84 → A
Q85 → B
Q86 → C
Q87 → B
Q88 → B
Q89 → C
Q90 → A

Stacks (Q91–Q105)
Q91 → B
Q92 → B
Q93 → B
Q94 → C
Q95 → B
Q96 → B
Q97 → A
Q98 → B
Q99 → A
Q100 → B
Q101 → C
Q102 → A
Q103 → B
Q104 → B
Q105 → B

Queues (Q106–Q120)
Q106 → B
Q107 → C
Q108 → A
Q109 → B
Q110 → A
Q111 → B
Q112 → B
Q113 → B
Q114 → A
Q115 → A
Q116 → D
Q117 → B
Q118 → A
Q119 → B
Q120 → B

Binary Trees (Q121–Q135)
Q121 → A
Q122 → B
Q123 → B
Q124 → B
Q125 → B
Q126 → B
Q127 → A
Q128 → A
Q129 → D
Q130 → B
Q131 → A
Q132 → D
Q133 → A
Q134 → B
Q135 → A

BST (Q136–Q150)
Q136 → B
Q137 → B
Q138 → B
Q139 → B
Q140 → B
Q141 → B
Q142 → A
Q143 → B
Q144 → B
Q145 → B
Q146 → B
Q147 → B
Q148 → B
Q149 → C
Q150 → C

Section 2: Code & Debugging
Q151 → B
Q152 → B
Q153 → A
Q154 → A
Q155 → B
Q156 → C
Q157 → C
Q158 → B
Q159 → C
Q160 → B
Q161 → B
Q162 → B
Q163 → B
Q164 → C
Q165 → B
Q166 → B
Q167 → B
Q168 → A
Q169 → B
Q170 → B
Q171 → A
Q172 → B
Q173 → B
Q174 → B
Q175 → B
Q176 → C
Q177 → B
Q178 → B
Q179 → B
Q180 → B
Q181 → B
Q182 → B
Q183 → C
Q184 → B
Q185 → B
Q186 → B
Q187 → B
Q188 → A
Q189 → A
Q190 → C
Q191 → C
`;

const letterMap = { 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
const answersMatch = [...answersText.matchAll(/Q(\d+)\s*→\s*([A-D])/g)];
const answerDict = {};
answersMatch.forEach(match => {
  answerDict[match[1]] = letterMap[match[2]];
});

const dataPath = path.join(__dirname, 'src', 'data.json');
const data = require(dataPath);

data.mcqs.forEach(q => {
  if (answerDict[q.id] !== undefined) {
    q.correctOptionIndex = answerDict[q.id];
  } else {
    q.correctOptionIndex = 0; // fallback
  }
});

fs.writeFileSync(dataPath, JSON.stringify(data, null, 4));
console.log('Successfully updated correctOptionIndex for', answersMatch.length, 'questions.');
