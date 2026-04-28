import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import data from '../data.json';
import CodeEditorMock from '../components/CodeEditorMock';
import { ExternalLink, Code, ChevronRight, CheckCircle2 } from 'lucide-react';
import { DemoGradient } from '../components/ui/background-snippets';

const Leetcode = () => {
  const [activeTopic, setActiveTopic] = useState(data.syllabus.topics[0].name);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [hoveredQ, setHoveredQ] = useState(null);
  const [solvedQs, setSolvedQs] = useState(new Set());

  const activeTopicData = data.syllabus.topics.find(t => t.name === activeTopic);

  const openLeetCode = (title) => {
    let slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (title.includes("Two Sum II")) slug = "two-sum-ii-input-array-is-sorted";
    if (title.includes("Maximum Element in Subarray")) slug = "sliding-window-maximum";
    if (title.includes("Average of Subarray")) slug = "maximum-average-subarray-i";
    window.open(`https://leetcode.com/problems/${slug}/`, '_blank');
  };

  const difficultyColor = (i) => {
    if (i % 3 === 0) return { color: '#4ade80', label: 'Easy' };
    if (i % 3 === 1) return { color: '#fbbf24', label: 'Medium' };
    return { color: '#f87171', label: 'Hard' };
  };

  return (
    <>
      <DemoGradient />
      <motion.div
        className="page-transition"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      style={{ padding: '2rem 0' }}
    >
      <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.8rem' }}>
          LeetCode <span className="text-gradient">Practice</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Solve curated DSA problems right here or on LeetCode.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }}>
        {/* Sidebar */}
        <div style={{ width: '230px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {data.syllabus.topics.map((topic) => (
            <motion.button
              whileHover={{ x: 4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              key={topic.name}
              onClick={() => setActiveTopic(topic.name)}
              style={{
                padding: '0.9rem 1rem',
                textAlign: 'left',
                background: activeTopic === topic.name
                  ? 'rgba(59,130,246,0.18)'
                  : 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(12px)',
                border: activeTopic === topic.name
                  ? '1px solid rgba(59,130,246,0.5)'
                  : '1px solid rgba(255,255,255,0.07)',
                borderRadius: '10px',
                color: activeTopic === topic.name ? '#fff' : 'rgba(255,255,255,0.55)',
                cursor: 'pointer',
                fontWeight: activeTopic === topic.name ? 600 : 400,
                fontSize: '0.93rem',
                transition: 'color 0.2s, border-color 0.2s, background 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              {topic.name}
              {activeTopic === topic.name && (
                <motion.span layoutId="sideArrow" style={{ color: '#60a5fa' }}>
                  <ChevronRight size={16} />
                </motion.span>
              )}
            </motion.button>
          ))}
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
                const diff = difficultyColor(i);
                const isHovered = hoveredQ === q.id;
                const isSolved = solvedQs.has(q.id);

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
                      {/* Do Here button */}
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

                      {/* LeetCode button */}
                      <motion.button
                        whileHover={{ scale: 1.08, background: 'rgba(251,191,36,0.2)' }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => openLeetCode(q.title)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '7px 14px',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          background: 'rgba(251,191,36,0.1)',
                          border: '1px solid rgba(251,191,36,0.3)',
                          borderRadius: '8px',
                          color: '#fcd34d',
                          cursor: 'pointer',
                          transition: 'background 0.2s',
                        }}
                      >
                        <ExternalLink size={14} /> LeetCode
                      </motion.button>

                      {/* Mark solved */}
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSolvedQs(prev => {
                          const next = new Set(prev);
                          next.has(q.id) ? next.delete(q.id) : next.add(q.id);
                          return next;
                        })}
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
                zIndex: 99,
              }}
            />
            {/* Editor slides up */}
            <motion.div
              key="editor"
              initial={{ opacity: 0, y: 80, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              style={{ position: 'fixed', inset: 0, zIndex: 100, pointerEvents: 'none' }}
            >
              <div style={{ pointerEvents: 'all', height: '100%' }}>
                <CodeEditorMock
                  question={editingQuestion}
                  onClose={() => setEditingQuestion(null)}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
    </>
  );
};

export default Leetcode;
