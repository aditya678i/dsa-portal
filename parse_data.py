import json
import re
import os

docx_path = r"C:\Users\adity\OneDrive\DSA\data_tmp\docx_text.txt"

mcqs = []
current_mcq = None
current_topic = "General"

if os.path.exists(docx_path):
    with open(docx_path, "r", encoding="utf-8") as f:
        lines = [line.strip() for line in f if line.strip()]
        
    for i, line in enumerate(lines):
        # Check if line is a topic heading (doesn't start with Q, A, B, C, D, or int, etc. - simplistic approach)
        if line in ["Introduction to DSA", "Arrays", "Strings", "Recursion", "Singly Linked List", "Doubly & Circular Linked Lists", "Stacks", "Queues", "Binary Trees", "BST"] or (not line.startswith("Q") and not line.startswith("A)") and not line.startswith("B)") and not line.startswith("C)") and not line.startswith("D)") and len(line) < 40 and not "[" in line and not "(" in line):
            if "Q" not in line and "A)" not in line:
                current_topic = line
                continue
                
        if re.match(r"^Q\d+\.", line):
            if current_mcq:
                mcqs.append(current_mcq)
            current_mcq = {"id": len(mcqs) + 1, "topic": current_topic, "question": line, "options": []}
        elif current_mcq:
            if line.startswith("A) ") or line.startswith("B) ") or line.startswith("C) ") or line.startswith("D) "):
                current_mcq["options"].append(line)
            else:
                # Part of the question code/text
                if len(current_mcq["options"]) == 0:
                    current_mcq["question"] += "\n" + line
                    
    if current_mcq:
        mcqs.append(current_mcq)

syllabus = {
    "topics": [
        {
            "name": "Array",
            "questions": [
                {"id": "array-1", "title": "Reverse an Array"},
                {"id": "array-2", "title": "Check if Array is Palindrome"},
                {"id": "array-3", "title": "Two Sum II (Sorted Array)"},
                {"id": "array-4", "title": "Remove Duplicates from Sorted Array"},
                {"id": "array-5", "title": "Move Zeroes"},
                {"id": "array-6", "title": "Sum of Subarray of Size K"},
                {"id": "array-7", "title": "Average of Subarray of Size K"},
                {"id": "array-8", "title": "Maximum Element in Subarray of Size K"},
                {"id": "array-9", "title": "Count Subarrays of Size K"}
            ]
        },
        {
            "name": "String",
            "questions": [
                {"id": "string-1", "title": "Reverse a String"},
                {"id": "string-2", "title": "Check Palindrome String"},
                {"id": "string-3", "title": "Count Vowels and Consonants"},
                {"id": "string-4", "title": "Reverse each word of String"},
                {"id": "string-5", "title": "Reverse Vowels of String"},
                {"id": "string-6", "title": "Maximum Vowels in substring of size K"},
                {"id": "string-7", "title": "Find All Anagrams in a String"},
                {"id": "string-8", "title": "Substring of size three with Distinct Characters"},
                {"id": "string-9", "title": "Find Common Characters"}
            ]
        },
        {
            "name": "Linked List",
            "questions": [
                {"id": "ll-1", "title": "Insert at Beginning"},
                {"id": "ll-2", "title": "Insert at End"},
                {"id": "ll-3", "title": "Insert at Position k"},
                {"id": "ll-4", "title": "Delete First Node"},
                {"id": "ll-5", "title": "Delete Last Node"},
                {"id": "ll-6", "title": "Search an Element"},
                {"id": "ll-7", "title": "Reverse a Linked List"},
                {"id": "ll-8", "title": "Linked List Cycle"},
                {"id": "ll-9", "title": "Count Number of Nodes"}
            ]
        },
        {
            "name": "Stack & Queues",
            "questions": [
                {"id": "sq-1", "title": "Valid Parentheses"},
                {"id": "sq-2", "title": "Remove All Adjacent Duplicates in String"},
                {"id": "sq-3", "title": "Baseball game(Stack operations)"},
                {"id": "sq-4", "title": "Backspace String compare"},
                {"id": "sq-5", "title": "Implement Stack using Queues"},
                {"id": "sq-6", "title": "Maximum Nesting Depth of the Parentheses"},
                {"id": "sq-7", "title": "Next Greater Element"},
                {"id": "sq-8", "title": "Implement Queue using Stack"},
                {"id": "sq-9", "title": "Design Circular Deque"}
            ]
        },
        {
            "name": "Tree",
            "questions": [
                {"id": "tree-1", "title": "Count Total Nodes in a Binary Tree"},
                {"id": "tree-2", "title": "Height (Max Depth) of Binary Tree"},
                {"id": "tree-3", "title": "Print Preorder Traversal"},
                {"id": "tree-4", "title": "Print Postorder Traversal"},
                {"id": "tree-5", "title": "Print Inorder Traversal"},
                {"id": "tree-6", "title": "Symmetric Tree"},
                {"id": "tree-7", "title": "Cousins in Binary Tree"},
                {"id": "tree-8", "title": "Binary Tree Level Order traversal"},
                {"id": "tree-9", "title": "Find Maximum & Minimum Value in Tree"},
                {"id": "tree-10", "title": "Diameter of Binary tree"}
            ]
        },
        {
            "name": "Graph",
            "questions": [
                {"id": "graph-1", "title": "BFS Traversal of Graph"},
                {"id": "graph-2", "title": "DFS Traversal of Graph"},
                {"id": "graph-3", "title": "Count number of connected components"}
            ]
        },
        {
            "name": "Recursion",
            "questions": [
                {"id": "rec-1", "title": "Power of Two"},
                {"id": "rec-2", "title": "Reverse Linked List"}
            ]
        }
    ]
}

data = {
    "mcqs": mcqs,
    "syllabus": syllabus
}

with open(r"C:\Users\adity\OneDrive\DSA\src\data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, indent=4)

print(f"Data saved. Extracted {len(mcqs)} MCQs.")
