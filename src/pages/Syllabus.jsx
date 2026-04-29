import { motion } from 'framer-motion';
import data from '../data.json';
import { MorphicBackground } from '../components/ui/morphic-background';

const Syllabus = () => {
  return (
    <motion.div 
      className="page-transition"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={{ padding: '2rem 0', position: 'relative', overflow: 'hidden', minHeight: '100vh' }}
    >
      {/* Morphic bubble background — only on Syllabus page */}
      <MorphicBackground ballColor="#3b82f6" />

      {/* Content wrapper — sits above particles */}
      <div style={{ position: 'relative', zIndex: 10 }}>
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 className="text-glow-animated" style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-1px' }}>
          Assessment <span className="text-gradient">Pattern</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          Data Structures & Algorithms - End Term Curriculum
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
        <motion.div 
          className="glass-panel" 
          style={{ padding: '2rem' }}
          whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(59, 130, 246, 0.1)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>Section A: MCQs</h2>
            <span style={{ background: 'rgba(59, 130, 246, 0.2)', color: 'var(--accent-1)', padding: '5px 15px', borderRadius: '20px', fontWeight: 600 }}>20 Marks</span>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
            <thead>
              <tr style={{ color: 'var(--text-secondary)', textAlign: 'left', borderBottom: '1px solid var(--border-glass)' }}>
                <th style={{ padding: '10px 0' }}>Type</th>
                <th style={{ padding: '10px 0' }}>Questions</th>
                <th style={{ padding: '10px 0' }}>Marks</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>Definitions</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>10</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)', color: 'var(--accent-1)' }}>5</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>Debug & Testing</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>10</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)', color: 'var(--accent-1)' }}>5</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 0' }}>Output-based</td>
                <td style={{ padding: '12px 0' }}>20</td>
                <td style={{ padding: '12px 0', color: 'var(--accent-1)' }}>10</td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          style={{ padding: '2rem' }}
          whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(236, 72, 153, 0.1)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>Section B: Coding</h2>
            <span style={{ background: 'rgba(236, 72, 153, 0.2)', color: 'var(--accent-3)', padding: '5px 15px', borderRadius: '20px', fontWeight: 600 }}>25 Marks</span>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
            <thead>
              <tr style={{ color: 'var(--text-secondary)', textAlign: 'left', borderBottom: '1px solid var(--border-glass)' }}>
                <th style={{ padding: '10px 0' }}>Difficulty</th>
                <th style={{ padding: '10px 0' }}>Questions</th>
                <th style={{ padding: '10px 0' }}>Marks</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>Easy</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>2 (x4 marks)</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)', color: 'var(--accent-3)' }}>8</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>Medium</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>2 (x5 marks)</td>
                <td style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.02)', color: 'var(--accent-3)' }}>10</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 0' }}>Hard</td>
                <td style={{ padding: '12px 0' }}>1 (x7 marks)</td>
                <td style={{ padding: '12px 0', color: 'var(--accent-3)' }}>7</td>
              </tr>
            </tbody>
          </table>
        </motion.div>
      </div>

      <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem', textAlign: 'center' }}>Syllabus Coverage</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {data.syllabus.topics.map((topic, index) => (
          <motion.div 
            key={topic.name}
            className="glass-panel topic-card"
            style={{ padding: '2rem' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
              {topic.name}
            </h3>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              <p style={{ marginBottom: '1rem' }}>Practice Questions ({topic.questions.length}):</p>
              <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {topic.questions.slice(0, 4).map(q => (
                  <li key={q.id}>{q.title}</li>
                ))}
                {topic.questions.length > 4 && (
                  <li style={{ listStyle: 'none', color: 'var(--accent-1)', marginTop: '5px', fontWeight: 500, cursor: 'pointer' }} onClick={() => window.location.href='/leetcode'}>
                    + {topic.questions.length - 4} more questions...
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </motion.div>
  );
};

export default Syllabus;
