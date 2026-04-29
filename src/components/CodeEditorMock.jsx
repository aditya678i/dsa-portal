import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle2, Clock, Upload } from 'lucide-react';

// ── Syntax highlighter — single-pass (fixes number-in-HTML-attribute bug) ──
const KEYWORDS = new Set(['class','public','private','protected','static','void','int','double','float','long','boolean','char','String','return','if','else','for','while','do','new','import','true','false','null','this','extends','implements','final','try','catch','throw','throws','package','super','switch','case','break','continue','default','byte','short']);

function highlightJava(code) {
  if (!code) return '';
  const esc = code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return esc.replace(
    /(\/\/[^\n]*)|("+(?:[^"\\]|\\.)*"+)|(\d+\.?\d*\b)|(\b[A-Za-z_]\w*\b)/g,
    (m, comment, str, num, word) => {
      if (comment) return `<span style="color:#6b7280;font-style:italic">${m}</span>`;
      if (str)     return `<span style="color:#f97316">${m}</span>`;
      if (num)     return `<span style="color:#a3e635">${m}</span>`;
      if (word && KEYWORDS.has(word)) return `<span style="color:#60a5fa;font-weight:600">${m}</span>`;
      return m;
    }
  );
}

// ── Problem Data ───────────────────────────────────────────────────────────
const problemDetails = {
  // ARRAY
  "array-1": {
    desc: "Reverse the given array in-place using two pointers.",
    examples: [{ input: "[1, 2, 3, 4]", output: "[4, 3, 2, 1]" }],
    starterCode: `class Solution {\n    public void reverseArray(int[] arr) {\n        int l = 0, r = arr.length - 1;\n        while (l < r) {\n            int tmp = arr[l];\n            arr[l++] = arr[r];\n            arr[r--] = tmp;\n        }\n    }\n}`,
  },
  "array-2": {
    desc: "Check if the array reads the same forwards and backwards.",
    examples: [
      { input: "[1, 2, 2, 1]", output: "true" },
      { input: "[1, 2, 3]",    output: "false" },
    ],
    starterCode: `class Solution {\n    public boolean isPalindrome(int[] arr) {\n        int l = 0, r = arr.length - 1;\n        while (l < r) {\n            if (arr[l] != arr[r]) return false;\n            l++; r--;\n        }\n        return true;\n    }\n}`,
  },
  "array-3": {
    desc: "Given a sorted array, find two numbers that sum to target. Return their 1-indexed positions.",
    examples: [{ input: "arr=[2,7,11,15], target=9", output: "[1, 2]" }],
    starterCode: `class Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int s = numbers[l] + numbers[r];\n            if (s == target) return new int[]{l+1, r+1};\n            else if (s < target) l++;\n            else r--;\n        }\n        return new int[]{};\n    }\n}`,
  },
  "array-4": {
    desc: "Remove duplicates from a sorted array in-place. Return count of unique elements.",
    examples: [{ input: "[1, 1, 2, 2, 3]", output: "3  (array = [1, 2, 3, ...])" }],
    starterCode: `class Solution {\n    public int removeDuplicates(int[] nums) {\n        int k = 1;\n        for (int i = 1; i < nums.length; i++)\n            if (nums[i] != nums[i-1]) nums[k++] = nums[i];\n        return k;\n    }\n}`,
  },
  "array-5": {
    desc: "Move all 0s to the end while maintaining the order of non-zero elements.",
    examples: [{ input: "[0, 1, 0, 3, 12]", output: "[1, 3, 12, 0, 0]" }],
    starterCode: `class Solution {\n    public void moveZeroes(int[] nums) {\n        int pos = 0;\n        for (int n : nums) if (n != 0) nums[pos++] = n;\n        while (pos < nums.length) nums[pos++] = 0;\n    }\n}`,
  },
  "array-6": {
    desc: "Calculate the sum of every subarray of size K.",
    examples: [{
      input: "arr=[1,2,3,4,5], k=3",
      output: "[6, 9, 12]",
      explanation: "[1,2,3]→6  |  [2,3,4]→9  |  [3,4,5]→12",
    }],
    starterCode: `class Solution {\n    public int[] subarraySum(int[] arr, int k) {\n        int n = arr.length, sum = 0;\n        int[] res = new int[n - k + 1];\n        for (int i = 0; i < k; i++) sum += arr[i];\n        res[0] = sum;\n        for (int i = k; i < n; i++) {\n            sum += arr[i] - arr[i - k];\n            res[i - k + 1] = sum;\n        }\n        return res;\n    }\n}`,
  },
  "array-7": {
    desc: "Find the average of every subarray of size K.",
    examples: [{
      input: "arr=[1,2,3,4,5], k=2",
      output: "[1.5, 2.5, 3.5, 4.5]",
      explanation: "[1,2]→1.5  |  [2,3]→2.5  |  [3,4]→3.5  |  [4,5]→4.5",
    }],
    starterCode: `class Solution {\n    public double[] subarrayAvg(int[] arr, int k) {\n        int n = arr.length;\n        double[] res = new double[n - k + 1];\n        double sum = 0;\n        for (int i = 0; i < k; i++) sum += arr[i];\n        res[0] = sum / k;\n        for (int i = k; i < n; i++) {\n            sum += arr[i] - arr[i - k];\n            res[i - k + 1] = sum / k;\n        }\n        return res;\n    }\n}`,
  },
  "array-8": {
    desc: "Find the maximum in every sliding window of size K.",
    examples: [{
      input: "arr=[1,3,-1,-3,5,3,6,7], k=3",
      output: "[3, 3, 5, 5, 6, 7]",
      explanation: "[1,3,-1]→3  |  [3,-1,-3]→3  |  [-1,-3,5]→5  |  [-3,5,3]→5  |  [5,3,6]→6  |  [3,6,7]→7",
    }],
    starterCode: `import java.util.*;\nclass Solution {\n    public int[] maxWindow(int[] nums, int k) {\n        int n = nums.length;\n        int[] res = new int[n - k + 1];\n        Deque<Integer> dq = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) {\n            if (!dq.isEmpty() && dq.peek() <= i - k) dq.poll();\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast();\n            dq.offer(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peek()];\n        }\n        return res;\n    }\n}`,
  },
  "array-9": {
    desc: "Count total subarrays of size K.\n\nFormula: count = n − k + 1",
    examples: [{
      input: "arr=[1,2,3,4,5], k=3",
      output: "3",
      explanation: "[1,2,3]  |  [2,3,4]  |  [3,4,5]  → 3 subarrays",
    }],
    starterCode: `class Solution {\n    public int countSubarrays(int[] arr, int k) {\n        return arr.length - k + 1;\n    }\n}`,
  },
  // STRING
  "string-1": {
    desc: "Reverse all characters of the string in-place.",
    examples: [{ input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]' }],
    starterCode: `class Solution {\n    public void reverseString(char[] s) {\n        int l = 0, r = s.length - 1;\n        while (l < r) {\n            char tmp = s[l]; s[l++] = s[r]; s[r--] = tmp;\n        }\n    }\n}`,
  },
  "string-2": {
    desc: "Check if a string is a palindrome, considering only alphanumeric characters.",
    examples: [
      { input: '"A man, a plan, a canal: Panama"', output: "true" },
      { input: '"race a car"', output: "false" },
    ],
    starterCode: `class Solution {\n    public boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n}`,
  },
  "string-3": {
    desc: "Count the total number of vowels and consonants in a string.",
    examples: [{ input: '"Hello World"', output: "Vowels: 3, Consonants: 7" }],
    starterCode: `class Solution {\n    public void countVC(String s) {\n        int vowels = 0, cons = 0;\n        String v = "aeiouAEIOU";\n        for (char c : s.toCharArray()) {\n            if (Character.isLetter(c)) {\n                if (v.indexOf(c) >= 0) vowels++;\n                else cons++;\n            }\n        }\n        System.out.println("Vowels: " + vowels + ", Consonants: " + cons);\n    }\n}`,
  },
  "string-4": {
    desc: "Reverse the characters in each individual word of the string.",
    examples: [{ input: '"Let s go"', output: '"teL s og"' }],
    starterCode: `class Solution {\n    public String reverseWords(String s) {\n        String[] words = s.split(" ");\n        StringBuilder sb = new StringBuilder();\n        for (String w : words) {\n            sb.append(new StringBuilder(w).reverse()).append(" ");\n        }\n        return sb.toString().trim();\n    }\n}`,
  },
  "string-5": {
    desc: "Reverse only the vowels in the string, leaving consonants in place.",
    examples: [{ input: '"hello"', output: '"holle"' }],
    starterCode: `class Solution {\n    public String reverseVowels(String s) {\n        char[] arr = s.toCharArray();\n        String v = "aeiouAEIOU";\n        int l = 0, r = arr.length - 1;\n        while (l < r) {\n            while (l < r && v.indexOf(arr[l]) < 0) l++;\n            while (l < r && v.indexOf(arr[r]) < 0) r--;\n            char tmp = arr[l]; arr[l++] = arr[r]; arr[r--] = tmp;\n        }\n        return new String(arr);\n    }\n}`,
  },
  "string-6": {
    desc: "Find the maximum number of vowels in any substring of length K.",
    examples: [{ input: 's="abciiidef", k=3', output: "3" }],
    starterCode: `class Solution {\n    public int maxVowels(String s, int k) {\n        String v = "aeiou";\n        int cnt = 0, max = 0;\n        for (int i = 0; i < k; i++) if (v.indexOf(s.charAt(i)) >= 0) cnt++;\n        max = cnt;\n        for (int i = k; i < s.length(); i++) {\n            if (v.indexOf(s.charAt(i)) >= 0) cnt++;\n            if (v.indexOf(s.charAt(i - k)) >= 0) cnt--;\n            max = Math.max(max, cnt);\n        }\n        return max;\n    }\n}`,
  },
  "string-7": {
    desc: "Find all start indices of anagrams of pattern p in string s.",
    examples: [{ input: 's="cbaebabacd", p="abc"', output: "[0, 6]" }],
    starterCode: `import java.util.*;\nclass Solution {\n    public List<Integer> findAnagrams(String s, String p) {\n        List<Integer> res = new ArrayList<>();\n        int[] cnt = new int[26];\n        for (char c : p.toCharArray()) cnt[c - 'a']++;\n        int l = 0, match = 0;\n        int[] win = new int[26];\n        for (int r = 0; r < s.length(); r++) {\n            win[s.charAt(r) - 'a']++;\n            if (r - l + 1 > p.length()) win[s.charAt(l++) - 'a']--;\n            if (Arrays.equals(win, cnt)) res.add(l);\n        }\n        return res;\n    }\n}`,
  },
  "string-8": {
    desc: "Find all substrings of length 3 with no repeating characters.",
    examples: [{ input: '"xyzzaz"', output: "4 (good substrings)" }],
    starterCode: `class Solution {\n    public int countGoodSubstrings(String s) {\n        int count = 0;\n        for (int i = 0; i + 2 < s.length(); i++) {\n            if (s.charAt(i) != s.charAt(i+1)\n             && s.charAt(i) != s.charAt(i+2)\n             && s.charAt(i+1) != s.charAt(i+2)) count++;\n        }\n        return count;\n    }\n}`,
  },
  "string-9": {
    desc: "Find characters that appear in ALL strings of the given array.",
    examples: [{ input: '["bella","label","roller"]', output: '["e","l","l"]' }],
    starterCode: `import java.util.*;\nclass Solution {\n    public List<String> commonChars(String[] words) {\n        int[] minFreq = new int[26];\n        Arrays.fill(minFreq, Integer.MAX_VALUE);\n        for (String w : words) {\n            int[] freq = new int[26];\n            for (char c : w.toCharArray()) freq[c - 'a']++;\n            for (int i = 0; i < 26; i++) minFreq[i] = Math.min(minFreq[i], freq[i]);\n        }\n        List<String> res = new ArrayList<>();\n        for (int i = 0; i < 26; i++)\n            for (int j = 0; j < minFreq[i]; j++) res.add(String.valueOf((char)('a' + i)));\n        return res;\n    }\n}`,
  },
};

// ── Code Editor with custom syntax highlighting ────────────────────────────
const CodeArea = ({ code, onChange }) => {
  const highlighted = highlightJava(code);
  const common = {
    fontFamily: '"Fira Code", "Fira Mono", Consolas, monospace',
    fontSize: '13.5px',
    lineHeight: '1.7',
    padding: '1rem 1.2rem',
    margin: 0,
    border: 'none',
    outline: 'none',
    whiteSpace: 'pre',
    overflowWrap: 'normal',
    overflowX: 'auto',
    tabSize: 4,
    width: '100%',
    boxSizing: 'border-box',
  };
  return (
    <div style={{ position: 'relative', flex: 1, overflow: 'auto', background: '#1a1a2e' }}>
      {/* highlighted layer */}
      <pre
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: highlighted + '\n' }}
        style={{
          ...common,
          position: 'absolute', top: 0, left: 0, right: 0,
          pointerEvents: 'none',
          color: '#c9d1d9',
          background: 'transparent',
          minHeight: '100%',
        }}
      />
      {/* editable layer */}
      <textarea
        value={code}
        onChange={e => onChange(e.target.value)}
        spellCheck={false}
        style={{
          ...common,
          position: 'relative',
          color: 'transparent',
          caretColor: '#fff',
          background: 'transparent',
          resize: 'none',
          minHeight: '100%',
          zIndex: 1,
        }}
      />
    </div>
  );
};

// ── Test Runner (JS implementations of each problem) ──────────────────────
const testRunner = {
  "array-1": {
    cases: [
      { args: [[1,2,3,4]], exp: [4,3,2,1] },
      { args: [[5,1,3]],   exp: [3,1,5]   },
      { args: [[1]],       exp: [1]        },
    ],
    run: ([a]) => [...a].reverse(),
    fmt: ([a]) => `arr = [${a}]`,
    fmtO: o => `[${o}]`,
  },
  "array-2": {
    cases: [
      { args: [[1,2,2,1]], exp: true  },
      { args: [[1,2,3]],   exp: false },
      { args: [[7]],       exp: true  },
    ],
    run: ([a]) => { let l=0,r=a.length-1; while(l<r){if(a[l]!==a[r])return false;l++;r--;} return true; },
    fmt: ([a]) => `arr = [${a}]`,
    fmtO: o => String(o),
  },
  "array-3": {
    cases: [
      { args: [[2,7,11,15], 9],  exp: [1,2] },
      { args: [[2,3,4], 6],     exp: [1,3] },
    ],
    run: ([nums, target]) => { let l=0,r=nums.length-1; while(l<r){let s=nums[l]+nums[r];if(s===target)return[l+1,r+1];else if(s<target)l++;else r--;} return []; },
    fmt: ([a,t]) => `arr=[${a}], target=${t}`,
    fmtO: o => `[${o}]`,
  },
  "array-4": {
    cases: [
      { args: [[1,1,2,2,3]],     exp: 3 },
      { args: [[1,1,1,2,2,3,4]], exp: 4 },
    ],
    run: ([a]) => { let k=1; for(let i=1;i<a.length;i++) if(a[i]!==a[i-1]) a[k++]=a[i]; return k; },
    fmt: ([a]) => `arr = [${a}]`,
    fmtO: o => String(o),
  },
  "array-5": {
    cases: [
      { args: [[0,1,0,3,12]], exp: [1,3,12,0,0] },
      { args: [[0,0,1]],      exp: [1,0,0]       },
    ],
    run: ([a]) => { let p=0,b=[...a]; for(let n of b) if(n!==0) b[p++]=n; while(p<b.length) b[p++]=0; return b; },
    fmt: ([a]) => `arr = [${a}]`,
    fmtO: o => `[${o}]`,
  },
  "array-6": {
    cases: [
      { args: [[1,2,3,4,5], 3], exp: [6,9,12] },
      { args: [[1,2,3,4,5], 2], exp: [3,5,7,9] },
    ],
    run: ([a,k]) => { let s=0,r=[]; for(let i=0;i<k;i++)s+=a[i]; r.push(s); for(let i=k;i<a.length;i++){s+=a[i]-a[i-k];r.push(s);} return r; },
    fmt: ([a,k]) => `arr=[${a}], k=${k}`,
    fmtO: o => `[${o}]`,
  },
  "array-7": {
    cases: [
      { args: [[1,2,3,4,5], 2], exp: [1.5,2.5,3.5,4.5] },
    ],
    run: ([a,k]) => { let s=0,r=[]; for(let i=0;i<k;i++)s+=a[i]; r.push(+(s/k).toFixed(4)); for(let i=k;i<a.length;i++){s+=a[i]-a[i-k];r.push(+(s/k).toFixed(4));} return r; },
    fmt: ([a,k]) => `arr=[${a}], k=${k}`,
    fmtO: o => `[${o}]`,
  },
  "array-8": {
    cases: [
      { args: [[1,3,-1,-3,5,3,6,7], 3], exp: [3,3,5,5,6,7] },
    ],
    run: ([a,k]) => { let r=[],dq=[]; for(let i=0;i<a.length;i++){if(dq.length&&dq[0]<=i-k)dq.shift();while(dq.length&&a[dq[dq.length-1]]<a[i])dq.pop();dq.push(i);if(i>=k-1)r.push(a[dq[0]]);} return r; },
    fmt: ([a,k]) => `arr=[${a}], k=${k}`,
    fmtO: o => `[${o}]`,
  },
  "array-9": {
    cases: [
      { args: [[1,2,3,4,5], 3], exp: 3 },
      { args: [[1,2,3,4,5], 1], exp: 5 },
    ],
    run: ([a,k]) => a.length - k + 1,
    fmt: ([a,k]) => `arr=[${a}], k=${k}`,
    fmtO: o => String(o),
  },
  "string-1": {
    cases: [
      { args: [['h','e','l','l','o']], exp: ['o','l','l','e','h'] },
    ],
    run: ([s]) => [...s].reverse(),
    fmt: ([s]) => `["${s.join('","')}"]`,
    fmtO: o => `["${o.join('","')}"]`,
  },
  "string-2": {
    cases: [
      { args: ['A man, a plan, a canal: Panama'], exp: true  },
      { args: ['race a car'],                   exp: false },
    ],
    run: ([s]) => { const c=s.toLowerCase().replace(/[^a-z0-9]/g,''); return c===c.split('').reverse().join(''); },
    fmt: ([s]) => `"${s}"`,
    fmtO: o => String(o),
  },
  "string-3": {
    cases: [
      { args: ['Hello World'], exp: 'Vowels:3 Cons:7' },
    ],
    run: ([s]) => { let v=0,c=0; for(let ch of s) if(/[a-zA-Z]/.test(ch)) 'aeiouAEIOU'.includes(ch)?v++:c++; return `Vowels:${v} Cons:${c}`; },
    fmt: ([s]) => `"${s}"`,
    fmtO: o => String(o),
  },
  "string-4": {
    cases: [
      { args: ['Let s go'], exp: 'teL s og' },
      { args: ['hello world'], exp: 'olleh dlrow' },
    ],
    run: ([s]) => s.split(' ').map(w=>w.split('').reverse().join('')).join(' '),
    fmt: ([s]) => `"${s}"`,
    fmtO: o => `"${o}"`,
  },
  "string-5": {
    cases: [
      { args: ['hello'], exp: 'holle' },
      { args: ['leetcode'], exp: 'leotcede' },
    ],
    run: ([s]) => { let a=s.split(''),v='aeiouAEIOU',l=0,r=a.length-1; while(l<r){while(l<r&&!v.includes(a[l]))l++;while(l<r&&!v.includes(a[r]))r--;[a[l],a[r]]=[a[r],a[l]];l++;r--;} return a.join(''); },
    fmt: ([s]) => `"${s}"`,
    fmtO: o => `"${o}"`,
  },
  "string-6": {
    cases: [
      { args: ['abciiidef', 3], exp: 3 },
      { args: ['aeiou', 2],     exp: 2 },
    ],
    run: ([s,k]) => { let v='aeiou',c=0,m=0; for(let i=0;i<k;i++) if(v.includes(s[i]))c++; m=c; for(let i=k;i<s.length;i++){if(v.includes(s[i]))c++;if(v.includes(s[i-k]))c--;m=Math.max(m,c);} return m; },
    fmt: ([s,k]) => `s="${s}", k=${k}`,
    fmtO: o => String(o),
  },
  "string-7": {
    cases: [
      { args: ['cbaebabacd','abc'], exp: [0,6] },
    ],
    run: ([s,p]) => { let r=[],cnt=new Array(26).fill(0),win=new Array(26).fill(0); for(let c of p)cnt[c.charCodeAt(0)-97]++; let l=0; for(let ri=0;ri<s.length;ri++){win[s.charCodeAt(ri)-97]++;if(ri-l+1>p.length)win[s.charCodeAt(l++)-97]--;if(JSON.stringify(win)===JSON.stringify(cnt))r.push(l);} return r; },
    fmt: ([s,p]) => `s="${s}", p="${p}"`,
    fmtO: o => `[${o}]`,
  },
  "string-8": {
    cases: [
      { args: ['xyzzaz'], exp: 4 },
      { args: ['aababcabc'], exp: 4 },
    ],
    run: ([s]) => { let c=0; for(let i=0;i+2<s.length;i++) if(s[i]!==s[i+1]&&s[i]!==s[i+2]&&s[i+1]!==s[i+2])c++; return c; },
    fmt: ([s]) => `"${s}"`,
    fmtO: o => String(o),
  },
  "string-9": {
    cases: [
      { args: [['bella','label','roller']], exp: ['e','l','l'] },
    ],
    run: ([ws]) => { let mn=new Array(26).fill(Infinity); for(let w of ws){let f=new Array(26).fill(0);for(let c of w)f[c.charCodeAt(0)-97]++;mn.forEach((_,i)=>mn[i]=Math.min(mn[i],f[i]));} let r=[]; mn.forEach((v,i)=>{for(let j=0;j<v;j++)r.push(String.fromCharCode(97+i));}); return r; },
    fmt: ([ws]) => `["${ws.join('","')}"]`,
    fmtO: o => `["${o.join('","')}"]`,
  },
};

// Detect if user has actually written code (beyond template)
function hasUserCode(code) {
  const cleaned = code
    .replace(/\/\/.*$/gm, '')     // remove line comments
    .replace(/class Solution \{/, '')
    .replace(/public .+\{/, '')
    .replace(/\}/g, '')
    .replace(/return (false|0|null|new .*\{\});?/g, '')
    .trim();
  return cleaned.length > 10;
}
// ── Main Component ─────────────────────────────────────────────────────────
const CodeEditorMock = ({ question, onClose, onSolved }) => {
  const details = problemDetails[question?.id] || {
    desc: `Solve the problem: ${question?.title}`,
    examples: [{ input: 'Example input', output: 'Example output' }],
    starterCode: `class Solution {\n    public void solve() {\n        // Write your Java code here\n    }\n}`,
  };

  const [code, setCode]           = useState(details.starterCode);
  const [runStatus, setRunStatus] = useState('idle');
  const [testResults, setTestResults] = useState([]);
  const [runMode, setRunMode] = useState('run'); // 'run' | 'submit'

  const evaluate = (isSubmit) => {
    const runner = testRunner[question?.id];
    setRunMode(isSubmit ? 'submit' : 'run');
    setRunStatus('running');
    setTimeout(() => {
      if (!runner) {
        // no runner defined — fall back to mock success
        setTestResults([]);
        setRunStatus('success');
        if (isSubmit && onSolved) onSolved();
        return;
      }
      if (!hasUserCode(code)) {
        setRunStatus('error');
        setTestResults([]);
        return;
      }
      const cases = isSubmit ? runner.cases : runner.cases.slice(0, 2);
      const results = cases.map(tc => {
        try {
          const got = runner.run(tc.args);
          const pass = JSON.stringify(got) === JSON.stringify(tc.exp);
          return {
            pass,
            input: runner.fmt(tc.args),
            expected: runner.fmtO(tc.exp),
            got: runner.fmtO(got),
          };
        } catch(e) {
          return { pass: false, input: runner.fmt(tc.args), expected: runner.fmtO(tc.exp), got: 'Error' };
        }
      });
      setTestResults(results);
      const allPass = results.every(r => r.pass);
      setRunStatus(allPass ? 'success' : 'wrongAnswer');
      if (allPass && isSubmit && onSolved) onSolved();
    }, 1200);
  };

  const handleRun    = () => evaluate(false);
  const handleSubmit = () => evaluate(true);

  return ReactDOM.createPortal(
    <div style={{
      position: 'fixed', inset: 0,
      zIndex: 99999,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0,  scale: 1    }}
        exit={{    opacity: 0, y: 30, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        style={{
          width: '98%', maxWidth: '1500px', height: '96vh',
          background: '#0d0d14',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 30px 100px rgba(0,0,0,0.8)',
        }}
      >
        {/* ── Header ── */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '0.85rem 1.5rem',
          background: '#13131f',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.06)', color: '#93c5fd', border: '1px solid rgba(96,165,250,0.2)',
                padding: '5px 12px', borderRadius: '8px', cursor: 'pointer',
                fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px',
                transition: 'background 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(96,165,250,0.15)'}
              onMouseOut={e  => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
            >← Back</button>
            <span style={{ color: '#60a5fa', fontSize: '1.1rem', fontWeight: 700 }}>{question?.title}</span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.08)', color: '#ccc', border: 'none',
              width: '32px', height: '32px', borderRadius: '50%',
              fontSize: '1rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(239,68,68,0.3)'}
            onMouseOut={e  => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >✕</button>
        </div>

        {/* ── Body ── */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.3fr', minHeight: 0 }}>

          {/* LEFT – Description */}
          <div style={{
            overflowY: 'auto',
            padding: '1.4rem 1.5rem',
            borderRight: '1px solid rgba(255,255,255,0.07)',
            color: '#a0a0b8',
            lineHeight: 1.75,
          }}>
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: '0.6rem', marginBottom: '1.2rem' }}>
              <span style={{ color: '#f0f0f5', fontWeight: 700, borderBottom: '2px solid #3b82f6', paddingBottom: '0.5rem', fontSize: '0.92rem' }}>
                Description
              </span>
            </div>
            <p style={{ color: '#dde1eb', marginBottom: '1.5rem', whiteSpace: 'pre-wrap', fontSize: '0.95rem' }}>
              {details.desc}
            </p>

            {details.examples.map((ex, i) => (
              <div key={i} style={{ marginBottom: '1.4rem' }}>
                <p style={{ color: '#f0f0f5', fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  Example {i + 1}:
                </p>
                <div style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px', padding: '0.9rem 1rem',
                  fontFamily: '"Fira Code", monospace', fontSize: '0.87rem',
                  lineHeight: 1.7,
                }}>
                  <div><span style={{ color: '#93c5fd' }}>Input: </span><span style={{ color: '#e2e8f0' }}>{ex.input}</span></div>
                  <div><span style={{ color: '#86efac' }}>Output: </span><span style={{ color: '#e2e8f0' }}>{ex.output}</span></div>
                  {ex.explanation && (
                    <div style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.08)', color: '#888', whiteSpace: 'pre-wrap' }}>
                      <span style={{ color: '#c4b5fd' }}>Explanation: </span>{ex.explanation}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT – Editor + Console */}
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>

            {/* Editor header bar */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.55rem 1rem',
              background: '#1e1e2e',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
              flexShrink: 0,
            }}>
              <span style={{ color: '#e34c26', fontFamily: '"Fira Code", monospace', fontSize: '0.85rem', fontWeight: 600 }}>
                ☕ Main.java
              </span>
              <span style={{
                fontSize: '0.72rem', padding: '2px 10px',
                background: 'rgba(59,130,246,0.15)',
                border: '1px solid rgba(59,130,246,0.3)',
                borderRadius: '20px', color: '#93c5fd',
              }}>Java</span>
            </div>

            {/* Highlighted code editor */}
            <CodeArea code={code} onChange={setCode} />

            {/* Console */}
            <div style={{
              flexShrink: 0,
              background: '#13131f',
              borderTop: '1px solid rgba(255,255,255,0.07)',
              padding: '0.85rem 1.2rem',
              minHeight: '150px', display: 'flex', flexDirection: 'column', gap: '0.75rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#f0f0f5', fontWeight: 600, fontSize: '0.88rem' }}>Testcases</span>
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <button onClick={handleRun} className="btn-premium"
                    style={{ padding: '5px 14px', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Play size={12} /> Run
                  </button>
                  <button onClick={handleSubmit} className="btn-solid"
                    style={{ padding: '5px 14px', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Upload size={12} /> Submit
                  </button>
                </div>
              </div>

              <div style={{ flex: 1, overflowY: 'auto' }}>
                <AnimatePresence mode="wait">

                  {/* ── Idle ── */}
                  {runStatus === 'idle' && (
                    <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      style={{ color: '#4b5563', fontSize: '0.85rem', paddingTop: '0.5rem' }}>
                      Click <strong style={{ color: '#6b7280' }}>Run</strong> to test against sample cases.
                    </motion.p>
                  )}

                  {/* ── Judging ── */}
                  {runStatus === 'running' && (
                    <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#60a5fa', paddingTop: '0.5rem' }}>
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                        <Clock size={17} />
                      </motion.div>
                      Judging…
                    </motion.div>
                  )}

                  {/* ── No code written ── */}
                  {runStatus === 'error' && (
                    <motion.div key="error" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                      style={{ paddingTop: '0.4rem' }}>
                      <div style={{ color: '#f87171', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem' }}>
                        ✗ Compile Error
                      </div>
                      <div style={{ color: '#6b7280', fontSize: '0.82rem' }}>
                        No implementation found. Write your solution inside the method body and try again.
                      </div>
                    </motion.div>
                  )}

                  {/* ── Wrong Answer ── */}
                  {runStatus === 'wrongAnswer' && (
                    <motion.div key="wa" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', paddingTop: '0.4rem' }}>
                      <div style={{ color: '#f87171', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.6rem' }}>
                        ✗ Wrong Answer
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {testResults.map((tc, i) => (
                          <div key={i} style={{
                            background: tc.pass ? 'rgba(74,222,128,0.06)' : 'rgba(248,113,113,0.08)',
                            border: `1px solid ${tc.pass ? 'rgba(74,222,128,0.2)' : 'rgba(248,113,113,0.25)'}`,
                            borderRadius: '8px', padding: '0.5rem 0.75rem',
                            fontFamily: '"Fira Code", monospace', fontSize: '0.8rem',
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                              <span style={{ color: tc.pass ? '#4ade80' : '#f87171', fontWeight: 700 }}>
                                {tc.pass ? '✓' : '✗'} Case {i + 1}
                              </span>
                            </div>
                            <div style={{ color: '#93c5fd' }}>Input:    {tc.input}</div>
                            <div style={{ color: '#86efac' }}>Expected: {tc.expected}</div>
                            {!tc.pass && <div style={{ color: '#f87171' }}>Got:      {tc.got}</div>}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* ── Accepted ── */}
                  {runStatus === 'success' && (
                    <motion.div key="success" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', paddingTop: '0.4rem' }}>
                      <div style={{ color: '#4ade80', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.5rem' }}>
                        <CheckCircle2 size={18} /> Accepted
                      </div>
                      {testResults.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.6rem' }}>
                          {testResults.map((tc, i) => (
                            <div key={i} style={{
                              background: 'rgba(74,222,128,0.06)',
                              border: '1px solid rgba(74,222,128,0.2)',
                              borderRadius: '8px', padding: '0.4rem 0.75rem',
                              fontFamily: '"Fira Code", monospace', fontSize: '0.78rem', color: '#86efac',
                            }}>
                              ✓ Case {i + 1}: {tc.input} → {tc.expected}
                            </div>
                          ))}
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: '0.7rem' }}>
                        {[['Runtime', '0 ms', 'Beats 100.00%'], ['Memory', '41.2 MB', 'Beats 98.45%']].map(([lbl, val, beat]) => (
                          <div key={lbl} style={{
                            flex: 1, background: 'rgba(74,222,128,0.07)',
                            border: '1px solid rgba(74,222,128,0.2)',
                            borderRadius: '10px', padding: '0.6rem 0.9rem',
                          }}>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '2px' }}>{lbl}</div>
                            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f0f0f5' }}>{val}</div>
                            <div style={{ fontSize: '0.72rem', color: '#4ade80' }}>{beat}</div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  , document.body);
};

export default CodeEditorMock;
