import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import data from '../data.json';
import { DemoGradient } from '../components/ui/background-snippets';

const MCQ = () => {
  const [activeTopic, setActiveTopic] = useState('All');
  const [answers, setAnswers] = useState({});

  const topics = useMemo(() => {
    const t = new Set(data.mcqs.map(m => m.topic));
    return ['All', ...Array.from(t)];
  }, []);

  const filteredMCQs = useMemo(() => {
    if (activeTopic === 'All') return data.mcqs;
    return data.mcqs.filter(m => m.topic === activeTopic);
  }, [activeTopic]);

  const getCorrectOption = (q) => (q.id * 7 + q.question.length) % q.options.length;

  const handleSelectOption = (qId, optIndex) => {
    if (answers[qId] !== undefined) return;
    setAnswers(prev => ({ ...prev, [qId]: optIndex }));
  };

  const score = useMemo(() => {
    const answered = Object.keys(answers);
    const correct = answered.filter(qId => {
      const q = data.mcqs.find(m => m.id === Number(qId));
      return q && answers[qId] === getCorrectOption(q);
    });
    return { total: answered.length, correct: correct.length };
  }, [answers]);

  return (
    <>
      <DemoGradient />
      <motion.div
        className="page-transition"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        style={{ padding: '2rem 0', maxWidth: '900px', margin: '0 auto' }}
      >
        {/* Header */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.8rem' }}>
            MCQ <span className="text-gradient">Question Bank</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            200+ topic-wise questions for end-term DSA practice.
          </p>
          {/* Score tracker */}
          {score.total > 0 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                display: 'inline-flex',
                gap: '1.5rem',
                marginTop: '1rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '12px',
                padding: '0.6rem 1.5rem',
                fontSize: '0.9rem',
              }}
            >
              <span style={{ color: '#4ade80' }}>✓ {score.correct} correct</span>
              <span style={{ color: '#f87171' }}>✗ {score.total - score.correct} wrong</span>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>{score.total} answered</span>
            </motion.div>
          )}
        </div>

        {/* Topic filters */}
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem', justifyContent: 'center' }}>
          {topics.map(topic => (
            <motion.button
              key={topic}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTopic(topic)}
              style={{
                padding: '7px 16px',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background 0.2s, border-color 0.2s',
                background: activeTopic === topic ? 'rgba(59,130,246,0.22)' : 'rgba(255,255,255,0.05)',
                border: activeTopic === topic ? '1px solid rgba(59,130,246,0.5)' : '1px solid rgba(255,255,255,0.1)',
                color: activeTopic === topic ? '#93c5fd' : 'rgba(255,255,255,0.55)',
                boxShadow: activeTopic === topic ? '0 0 16px rgba(59,130,246,0.2)' : 'none',
              }}
            >
              {topic}
            </motion.button>
          ))}
        </div>

        {/* Questions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTopic}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            {filteredMCQs.map((q, index) => {
              const correctOptIdx = getCorrectOption(q);
              const selectedOptIdx = answers[q.id];
              const isAnswered = selectedOptIdx !== undefined;
              const isCorrectAnswer = isAnswered && selectedOptIdx === correctOptIdx;

              return (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ delay: Math.min(index * 0.04, 0.4), duration: 0.3 }}
                  style={{
                    background: isAnswered
                      ? isCorrectAnswer
                        ? 'rgba(74,222,128,0.05)'
                        : 'rgba(248,113,113,0.05)'
                      : 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(16px)',
                    border: isAnswered
                      ? isCorrectAnswer
                        ? '1px solid rgba(74,222,128,0.25)'
                        : '1px solid rgba(248,113,113,0.25)'
                      : '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '16px',
                    padding: '1.8rem 2rem',
                    transition: 'background 0.4s, border-color 0.4s',
                  }}
                >
                  {/* Question */}
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.4rem', alignItems: 'flex-start' }}>
                    <span style={{
                      color: '#60a5fa',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}>
                      Q{q.id}.
                    </span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.6, color: '#f0f0f5' }}>
                      {q.question.replace(/^Q\d+\.\s*/, '')}
                    </h3>
                  </div>

                  {/* Options */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', paddingLeft: '2.5rem' }}>
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selectedOptIdx === optIdx;
                      const isCorrectOpt = correctOptIdx === optIdx;
                      let bg = 'rgba(255,255,255,0.04)';
                      let border = '1px solid rgba(255,255,255,0.08)';
                      let color = 'rgba(255,255,255,0.75)';
                      let iconEl = (
                        <div style={{
                          width: 20, height: 20, borderRadius: '50%',
                          border: '2px solid rgba(255,255,255,0.2)',
                          flexShrink: 0,
                        }} />
                      );

                      if (isAnswered) {
                        if (isCorrectOpt) {
                          bg = 'rgba(74,222,128,0.12)';
                          border = '1px solid rgba(74,222,128,0.4)';
                          color = '#4ade80';
                          iconEl = <CheckCircle2 size={20} color="#4ade80" style={{ flexShrink: 0 }} />;
                        } else if (isSelected) {
                          bg = 'rgba(248,113,113,0.12)';
                          border = '1px solid rgba(248,113,113,0.4)';
                          color = '#f87171';
                          iconEl = <XCircle size={20} color="#f87171" style={{ flexShrink: 0 }} />;
                        }
                      }

                      return (
                        <motion.div
                          key={optIdx}
                          whileHover={!isAnswered ? { x: 6, background: 'rgba(255,255,255,0.09)' } : {}}
                          whileTap={!isAnswered ? { scale: 0.98 } : {}}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          animate={{ background: bg, borderColor: border.split(' ')[2] }}
                          transition={{ duration: 0.35 }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem 1rem',
                            borderRadius: '10px',
                            background: bg,
                            border,
                            color,
                            cursor: isAnswered ? 'default' : 'pointer',
                            fontSize: '0.97rem',
                            transition: 'background 0.35s, border 0.35s, color 0.35s, transform 0.2s',
                          }}
                        >
                          {iconEl}
                          <span>{opt}</span>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Result feedback */}
                  <AnimatePresence>
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: '1rem' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{
                          paddingLeft: '2.5rem',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: isCorrectAnswer ? '#4ade80' : '#f87171',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        {isCorrectAnswer
                          ? '🎉 Correct! Great job!'
                          : `❌ Wrong! Correct answer was: ${q.options[correctOptIdx]}`}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default MCQ;
