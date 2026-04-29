import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import data from '../data.json';
import { ShaderBackground } from '../components/ui/shader-background';

const MCQ = () => {
  const [activeTopic, setActiveTopic] = useState(data.mcqs[0].topic);
  const [answers, setAnswers] = useState({});

  const topics = useMemo(() => {
    const t = new Set(data.mcqs.map(m => m.topic));
    return Array.from(t);
  }, []);

  const filteredMCQs = useMemo(() => {
    return data.mcqs.filter(m => m.topic === activeTopic);
  }, [activeTopic]);

  const getCorrectOption = (q) => q.correctOptionIndex !== undefined ? q.correctOptionIndex : 0;

  const handleSelectOption = (qId, optIndex) => {
    if (answers[qId] !== undefined) return;
    setAnswers(prev => ({ ...prev, [qId]: optIndex }));
  };

  const handleResetOption = (qId) => {
    setAnswers(prev => {
      const newAnswers = { ...prev };
      delete newAnswers[qId];
      return newAnswers;
    });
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
      <ShaderBackground />
      <motion.div
        className="page-transition"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        style={{ padding: '2rem 0', maxWidth: '900px', margin: '0 auto', minHeight: '100vh', position: 'relative', zIndex: 10 }}
      >
      {/* Header */}
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 className="text-glow-animated" style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '0.8rem', letterSpacing: '-1px' }}>
          MCQ <span style={{ color: '#60a5fa', textShadow: '0 0 15px rgba(96, 165, 250, 0.6)' }}>Question Bank</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Test your core CS fundamentals and concepts.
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
      <div style={{
        display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '3rem', justifyContent: 'center',
        background: 'rgba(20, 20, 30, 0.4)',
        padding: '1.2rem',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
      }}>
        {topics.map(topic => {
          const isActive = activeTopic === topic;
          return (
            <div key={topic} style={{ position: 'relative' }}>
              {isActive && (
                <motion.div
                  layoutId="activeTopicIndicator"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '999px',
                    background: 'rgba(59,130,246,0.3)',
                    border: '1px solid rgba(59,130,246,0.8)',
                    boxShadow: '0 0 20px rgba(59,130,246,0.4), inset 0 0 10px rgba(59,130,246,0.2)'
                  }}
                />
              )}
              <motion.button
                whileHover={!isActive ? { scale: 1.05, y: -2, background: 'rgba(255,255,255,0.08)' } : {}}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTopic(topic)}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  padding: '10px 20px',
                  borderRadius: '999px',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'color 0.3s',
                  background: 'transparent',
                  border: isActive ? '1px solid transparent' : '1px solid rgba(255,255,255,0.08)',
                  color: isActive ? '#ffffff' : 'rgba(255,255,255,0.6)',
                  textShadow: isActive ? '0 0 10px rgba(255,255,255,0.5)' : 'none',
                }}
              >
                {topic}
              </motion.button>
            </div>
          );
        })}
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
                initial={{ opacity: 0, y: 8 }}
                animate={
                  isAnswered && !isCorrectAnswer
                    ? { opacity: 1, y: 0, x: [-5, 5, -5, 5, 0], transition: { duration: 0.4 } }
                    : { opacity: 1, y: 0, x: 0 }
                }
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ delay: Math.min(index * 0.02, 0.2), duration: 0.2 }}
                style={{
                  background: isAnswered
                    ? isCorrectAnswer
                      ? 'rgba(74,222,128,0.08)'
                      : 'rgba(248,113,113,0.08)'
                    : 'rgba(255,255,255,0.04)',
                  backdropFilter: 'blur(16px)',
                  border: isAnswered
                    ? isCorrectAnswer
                      ? '1px solid rgba(74,222,128,0.4)'
                      : '1px solid rgba(248,113,113,0.4)'
                    : '1px solid rgba(255,255,255,0.08)',
                  boxShadow: isAnswered
                    ? isCorrectAnswer
                      ? '0 0 30px rgba(74,222,128,0.15)'
                      : '0 0 30px rgba(248,113,113,0.15)'
                    : '0 4px 20px rgba(0,0,0,0.2)',
                  borderRadius: '16px',
                  padding: '1.8rem 2rem',
                  transition: 'background 0.4s, border-color 0.4s, box-shadow 0.4s',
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
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        color: isCorrectAnswer ? '#4ade80' : '#f87171',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                      }}
                    >
                      <span>
                        {isCorrectAnswer
                          ? '🎉 Correct! Great job!'
                          : `❌ Wrong! Correct answer was: ${q.options[correctOptIdx]}`}
                      </span>

                      {!isCorrectAnswer && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleResetOption(q.id)}
                          style={{
                            padding: '6px 14px',
                            background: 'rgba(248, 113, 113, 0.1)',
                            border: '1px solid rgba(248, 113, 113, 0.3)',
                            borderRadius: '8px',
                            color: '#f87171',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            transition: 'all 0.2s',
                          }}
                        >
                          Try Again
                        </motion.button>
                      )}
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
