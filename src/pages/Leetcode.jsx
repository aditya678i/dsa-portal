import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import data from '../data.json';
import CodeEditorMock from '../components/CodeEditorMock';
import { ExternalLink, Code, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ProceduralGroundBackground } from '../components/ui/procedural-ground-background';

const Leetcode = () => {
  const [activeTopic, setActiveTopic] = useState(data.syllabus.topics[0].name);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [hoveredQ, setHoveredQ] = useState(null);
  const [solvedQs, setSolvedQs] = useState(new Set());

  const activeTopicData = data.syllabus.topics.find(t => t.name === activeTopic);

  const problemLinks = {
    // Array
    "reverse an array": { url: "https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/", type: "GFG", difficulty: "Easy" },
    "check array palindrome": { url: "https://www.geeksforgeeks.org/check-if-array-is-palindrome-not/", type: "GFG", difficulty: "Easy" },
    "two sum ii": { url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", type: "LeetCode", difficulty: "Easy" },
    "remove duplicates": { url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", type: "LeetCode", difficulty: "Easy" },
    "move zeroes": { url: "https://leetcode.com/problems/move-zeroes/", type: "LeetCode", difficulty: "Easy" },
    "sum of subarray k": { url: "https://www.geeksforgeeks.org/window-sliding-technique/", type: "GFG", difficulty: "Medium" },
    "average of subarray k": { url: "https://www.geeksforgeeks.org/average-of-all-subarrays-of-size-k/", type: "GFG", difficulty: "Easy" },
    "max element subarray k": { url: "https://www.geeksforgeeks.org/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/", type: "GFG", difficulty: "Hard" },
    "count subarrays k": { url: "https://www.geeksforgeeks.org/count-subarrays-of-size-k-with-given-sum/", type: "GFG", difficulty: "Easy" },
    
    // String
    "reverse string": { url: "https://leetcode.com/problems/reverse-string/", type: "LeetCode", difficulty: "Easy" },
    "palindrome string": { url: "https://leetcode.com/problems/valid-palindrome/", type: "LeetCode", difficulty: "Easy" },
    "count vowels/consonants": { url: "https://www.geeksforgeeks.org/java/java-program-to-count-the-total-number-of-vowels-and-consonants-in-a-string/", type: "GFG", difficulty: "Easy" },
    "reverse each word": { url: "https://leetcode.com/problems/reverse-words-in-a-string-iii/", type: "LeetCode", difficulty: "Easy" },
    "reverse vowels": { url: "https://leetcode.com/problems/reverse-vowels-of-a-string/", type: "LeetCode", difficulty: "Easy" },
    "max vowels k": { url: "https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/", type: "LeetCode", difficulty: "Medium" },
    "find all anagrams": { url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/", type: "LeetCode", difficulty: "Medium" },
    "substring size 3 distinct": { url: "https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/", type: "LeetCode", difficulty: "Easy" },
    "common characters": { url: "https://leetcode.com/problems/find-common-characters/", type: "LeetCode", difficulty: "Easy" },
    
    // Linked List
    "insert at beginning": { url: "https://www.geeksforgeeks.org/linked-list-set-2-inserting-a-node/", type: "GFG", difficulty: "Easy" },
    "insert at end": { url: "https://www.geeksforgeeks.org/linked-list-set-2-inserting-a-node/", type: "GFG", difficulty: "Easy" },
    "insert at position": { url: "https://www.geeksforgeeks.org/linked-list-set-2-inserting-a-node/", type: "GFG", difficulty: "Medium" },
    "delete first": { url: "https://www.geeksforgeeks.org/linked-list-set-3-deleting-node/", type: "GFG", difficulty: "Easy" },
    "delete last": { url: "https://www.geeksforgeeks.org/deletion-at-different-positions-in-a-singly-linked-list/", type: "GFG", difficulty: "Easy" },
    "search element": { url: "https://www.geeksforgeeks.org/search-an-element-in-a-linked-list-iterative-and-recursive/", type: "GFG", difficulty: "Easy" },
    "reverse linked list": { url: "https://leetcode.com/problems/reverse-linked-list/", type: "LeetCode", difficulty: "Easy" },
    "linked list cycle": { url: "https://leetcode.com/problems/linked-list-cycle/", type: "LeetCode", difficulty: "Easy" },
    "count nodes": { url: "https://www.geeksforgeeks.org/find-length-of-a-linked-list-iterative-and-recursive/", type: "GFG", difficulty: "Easy" },
    
    // Stack & Queues
    "valid parentheses": { url: "https://leetcode.com/problems/valid-parentheses/", type: "LeetCode", difficulty: "Easy" },
    "remove adjacent duplicates": { url: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/", type: "LeetCode", difficulty: "Easy" },
    "baseball game": { url: "https://leetcode.com/problems/baseball-game/", type: "LeetCode", difficulty: "Easy" },
    "backspace string compare": { url: "https://leetcode.com/problems/backspace-string-compare/", type: "LeetCode", difficulty: "Easy" },
    "stack using queue": { url: "https://leetcode.com/problems/implement-stack-using-queues/", type: "LeetCode", difficulty: "Easy" },
    "max nesting depth": { url: "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/", type: "LeetCode", difficulty: "Easy" },
    "next greater element": { url: "https://leetcode.com/problems/next-greater-element-i/", type: "LeetCode", difficulty: "Easy" },
    "queue using stack": { url: "https://leetcode.com/problems/implement-queue-using-stacks/", type: "LeetCode", difficulty: "Easy" },
    "circular deque": { url: "https://leetcode.com/problems/design-circular-deque/", type: "LeetCode", difficulty: "Medium" },
    "push/pop implementation": { url: "https://www.geeksforgeeks.org/stack-data-structure-introduction-program/", type: "GFG", difficulty: "Easy" },
    "queue basic": { url: "https://www.geeksforgeeks.org/queue-data-structure/", type: "GFG", difficulty: "Easy" },
    
    // Tree
    "count nodes": { url: "https://leetcode.com/problems/count-complete-tree-nodes/", type: "LeetCode", difficulty: "Medium" },
    "max depth": { url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", type: "LeetCode", difficulty: "Easy" },
    "preorder": { url: "https://leetcode.com/problems/binary-tree-preorder-traversal/", type: "LeetCode", difficulty: "Easy" },
    "postorder": { url: "https://leetcode.com/problems/binary-tree-postorder-traversal/", type: "LeetCode", difficulty: "Easy" },
    "inorder": { url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", type: "LeetCode", difficulty: "Easy" },
    "symmetric tree": { url: "https://leetcode.com/problems/symmetric-tree/", type: "LeetCode", difficulty: "Easy" },
    "cousins": { url: "https://leetcode.com/problems/cousins-in-binary-tree/", type: "LeetCode", difficulty: "Easy" },
    "level order": { url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", type: "LeetCode", difficulty: "Medium" },
    "max/min in tree": { url: "https://www.geeksforgeeks.org/find-maximum-and-minimum-elements-in-a-binary-tree/", type: "GFG", difficulty: "Easy" },
    "diameter": { url: "https://leetcode.com/problems/diameter-of-binary-tree/", type: "LeetCode", difficulty: "Easy" },
    
    // Graph
    "bfs traversal": { url: "https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/", type: "GFG", difficulty: "Easy" },
    "dfs traversal": { url: "https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/", type: "GFG", difficulty: "Easy" },
    "connected components": { url: "https://leetcode.com/problems/number-of-islands/", type: "LeetCode", difficulty: "Medium" },
    
    // Recursion
    "power of two": { url: "https://leetcode.com/problems/power-of-two/", type: "LeetCode", difficulty: "Easy" },
    "reverse linked list": { url: "https://leetcode.com/problems/reverse-linked-list/", type: "LeetCode", difficulty: "Easy" },
  };

  const getProblemInfo = (title) => {
    const lowerTitle = title.toLowerCase().replace(/\s+/g, ' ').trim();
    if (problemLinks[lowerTitle]) return problemLinks[lowerTitle];
    
    // Fallback logic
    let slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return { url: `https://leetcode.com/problems/${slug}/`, type: "LeetCode", difficulty: "Easy" };
  };

  const difficultyColor = (difficulty) => {
    const diff = difficulty?.toLowerCase() || 'easy';
    if (diff === 'easy') return { color: '#4ade80', label: 'Easy' };
    if (diff === 'medium') return { color: '#fbbf24', label: 'Medium' };
    if (diff === 'hard') return { color: '#f87171', label: 'Hard' };
    return { color: '#4ade80', label: 'Easy' };
  };

  return (
    <>
      <ProceduralGroundBackground />
      <motion.div
        className="page-transition"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        style={{ padding: '2rem 0', minHeight: '100vh' }}
      >
        <div style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
        <h1 className="text-glow-animated" style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '0.8rem', letterSpacing: '-1px' }}>
          LeetCode <span style={{ color: '#60a5fa', textShadow: '0 0 15px rgba(96, 165, 250, 0.6)' }}>Practice</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Solve curated DSA problems right here, on LeetCode, or GFG.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }}>
        {/* Sidebar */}
        <div style={{ width: '230px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {data.syllabus.topics.map((topic) => {
            const isActive = activeTopic === topic.name;
            return (
              <motion.button
                key={topic.name}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTopic(topic.name)}
                style={{
                  position: 'relative',
                  padding: '0.9rem 1rem',
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  borderRadius: '10px',
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                  cursor: 'pointer',
                  fontWeight: isActive ? 600 : 400,
                  fontSize: '0.93rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  outline: 'none',
                  zIndex: 1,
                }}
              >
                {/* Active Highlight Background */}
                {isActive && (
                  <motion.div
                    layoutId="sidebarActiveBg"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(59,130,246,0.18)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(59,130,246,0.5)',
                      borderRadius: '10px',
                      zIndex: -1,
                    }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
                
                {/* Default inactive border/background */}
                {!isActive && (
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '10px',
                    zIndex: -1,
                  }} />
                )}

                <span style={{ position: 'relative', zIndex: 2 }}>{topic.name}</span>
                
                {isActive && (
                  <motion.span 
                    layoutId="sideArrow" 
                    style={{ color: '#60a5fa', position: 'relative', zIndex: 2 }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  >
                    <ChevronRight size={16} />
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Questions */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTopic}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
            >
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                {activeTopic}
                <span style={{ marginLeft: '0.8rem', fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400 }}>
                  ({activeTopicData.questions.length} problems)
                </span>
              </h2>

              {activeTopicData.questions.map((q, i) => {
                const isHovered = hoveredQ === q.id;
                const isSolved = solvedQs.has(q.id);
                const probInfo = getProblemInfo(q.title);
                const diff = difficultyColor(probInfo.difficulty);

                return (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    onHoverStart={() => setHoveredQ(q.id)}
                    onHoverEnd={() => setHoveredQ(null)}
                    style={{
                      background: isHovered
                        ? 'rgba(255,255,255,0.08)'
                        : isSolved
                          ? 'rgba(74,222,128,0.06)'
                          : 'rgba(255,255,255,0.04)',
                      backdropFilter: 'blur(16px)',
                      border: isHovered
                        ? '1px solid rgba(255,255,255,0.2)'
                        : isSolved
                          ? '1px solid rgba(74,222,128,0.25)'
                          : '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '14px',
                      padding: '1.2rem 1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      transition: 'background 0.25s, border-color 0.25s, box-shadow 0.25s',
                      boxShadow: isHovered
                        ? '0 8px 30px rgba(0,0,0,0.35)'
                        : '0 2px 8px rgba(0,0,0,0.15)',
                      cursor: 'default',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: 0 }}>
                      <span style={{
                        color: 'rgba(255,255,255,0.35)',
                        fontSize: '1rem',
                        fontWeight: 600,
                        width: '28px',
                        flexShrink: 0,
                      }}>
                        {i + 1}.
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <h3 style={{
                          fontSize: '1.05rem',
                          fontWeight: 600,
                          color: isSolved ? '#4ade80' : '#f0f0f5',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          marginBottom: '3px',
                        }}>
                          {isSolved && '✓ '}{q.title}
                        </h3>
                        <span style={{
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: diff.color,
                          letterSpacing: '0.5px',
                        }}>
                          {diff.label}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.7rem', flexShrink: 0 }}>
                      {/* Do Here button (Localhost ONLY) */}
                      {import.meta.env.DEV && (
                        <motion.button
                          whileHover={{ scale: 1.08, background: 'rgba(96,165,250,0.25)' }}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => setEditingQuestion(q)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '7px 14px',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            background: 'rgba(96,165,250,0.12)',
                            border: '1px solid rgba(96,165,250,0.35)',
                            borderRadius: '8px',
                            color: '#93c5fd',
                            cursor: 'pointer',
                            transition: 'background 0.2s',
                          }}
                        >
                          <Code size={14} /> Do Here
                        </motion.button>
                      )}

                      {/* External Platform button */}
                      <motion.button
                        whileHover={{ 
                          scale: 1.08, 
                          background: probInfo.type === 'GFG' ? 'rgba(34,197,94,0.2)' : 'rgba(251,191,36,0.2)' 
                        }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => window.open(probInfo.url, '_blank')}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '7px 14px',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          background: probInfo.type === 'GFG' ? 'rgba(34,197,94,0.1)' : 'rgba(251,191,36,0.1)',
                          border: probInfo.type === 'GFG' ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(251,191,36,0.3)',
                          borderRadius: '8px',
                          color: probInfo.type === 'GFG' ? '#4ade80' : '#fcd34d',
                          cursor: 'pointer',
                          transition: 'background 0.2s',
                        }}
                      >
                        <ExternalLink size={14} /> {probInfo.type}
                      </motion.button>

                      {/* Mark solved */}
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => {
                          setSolvedQs(prev => {
                            const next = new Set(prev);
                            const wasSolved = next.has(q.id);
                            
                            if (wasSolved) {
                              next.delete(q.id);
                            } else {
                              next.add(q.id);
                            }
                            
                            // Update Practice History in localStorage
                            const probInfo = getProblemInfo(q.title);
                            const diff = probInfo.difficulty.toLowerCase();
                            
                            let historyStr = localStorage.getItem("practice_history");
                            let history = historyStr ? JSON.parse(historyStr) : {};
                            
                            const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
                            if (!history[today]) {
                              history[today] = { easy: 0, medium: 0, hard: 0, topic: activeTopic };
                            }
                            
                            if (diff === 'easy' || diff === 'medium' || diff === 'hard') {
                              if (wasSolved) {
                                history[today][diff] = Math.max(0, (history[today][diff] || 0) - 1);
                              } else {
                                history[today][diff] = (history[today][diff] || 0) + 1;
                                history[today].topic = activeTopic; // Track most recent topic
                              }
                            }
                            
                            localStorage.setItem("practice_history", JSON.stringify(history));
                            
                            return next;
                          });
                        }}
                        title={isSolved ? 'Mark unsolved' : 'Mark solved'}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '34px',
                          height: '34px',
                          background: isSolved ? 'rgba(74,222,128,0.2)' : 'rgba(255,255,255,0.06)',
                          border: isSolved ? '1px solid rgba(74,222,128,0.4)' : '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.25s',
                        }}
                      >
                        <CheckCircle2 size={16} color={isSolved ? '#4ade80' : 'rgba(255,255,255,0.3)'} />
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Code Editor Modal with smooth open/close animation */}
      <AnimatePresence>
        {editingQuestion && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingQuestion(null)}
              style={{
                position: 'fixed', inset: 0,
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(6px)',
                zIndex: 9998,
              }}
            />
            {/* Editor slides up */}
            <motion.div
              key="editor"
              initial={{ opacity: 0, y: 80, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              style={{ position: 'fixed', inset: 0, zIndex: 9999, pointerEvents: 'none' }}
            >
              <div style={{ pointerEvents: 'all', height: '100%' }}>
                <CodeEditorMock
                  question={editingQuestion}
                  onClose={() => setEditingQuestion(null)}
                  onSolved={() => {
                    // Update Local State
                    setSolvedQs(prev => {
                      const next = new Set(prev);
                      next.add(editingQuestion.id);
                      return next;
                    });
                    
                    // Track Real-time History for the Bar Chart
                    const probInfo = getProblemInfo(editingQuestion.title);
                    const diff = probInfo.difficulty.toLowerCase(); // 'easy', 'medium', 'hard'
                    
                    let historyStr = localStorage.getItem("practice_history");
                    let history = historyStr ? JSON.parse(historyStr) : {};
                    
                    const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
                    if (!history[today]) {
                      history[today] = { easy: 0, medium: 0, hard: 0, topic: activeTopic };
                    }
                    
                    // Increment the solved count for today based on difficulty
                    if (diff === 'easy' || diff === 'medium' || diff === 'hard') {
                      history[today][diff] = (history[today][diff] || 0) + 1;
                      history[today].topic = activeTopic; // Track most recent topic
                    }
                    
                    localStorage.setItem("practice_history", JSON.stringify(history));
                  }}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </div>
    </motion.div>
    </>
  );
};

export default Leetcode;
