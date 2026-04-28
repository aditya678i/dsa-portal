import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle2, XCircle, Clock } from 'lucide-react';

const CodeEditorMock = ({ question, onClose }) => {
  const [code, setCode] = useState(
    `class Solution {\n    public void solve() {\n        // Write your Java code here for ${question.title}\n        \n    }\n}`
  );
  
  const [runStatus, setRunStatus] = useState('idle'); // idle, running, success, error

  // Simple mock problem description generator
  const getProblemDescription = () => {
    return (
      <div style={{ lineHeight: '1.6', color: 'var(--text-secondary)' }}>
        <p style={{ marginBottom: '1rem' }}>
          Given the input for <strong>{question.title}</strong>, write a function to solve it efficiently. 
          You must optimize your solution to run within O(n) time and O(1) space if possible.
        </p>
        
        <h4 style={{ color: 'var(--text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Example 1:</h4>
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace' }}>
          <strong>Input:</strong> nums = [1, 2, 3, 4]<br/>
          <strong>Output:</strong> [4, 3, 2, 1]<br/>
          <strong>Explanation:</strong> The array is reversed perfectly.
        </div>

        <h4 style={{ color: 'var(--text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Example 2:</h4>
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace' }}>
          <strong>Input:</strong> nums = [0, 0]<br/>
          <strong>Output:</strong> [0, 0]
        </div>

        <h4 style={{ color: 'var(--text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Constraints:</h4>
        <ul style={{ paddingLeft: '1.5rem', fontFamily: 'monospace', fontSize: '0.9rem' }}>
          <li>1 &lt;= nums.length &lt;= 10^5</li>
          <li>-10^9 &lt;= nums[i] &lt;= 10^9</li>
        </ul>
      </div>
    );
  };

  const handleRunCode = () => {
    setRunStatus('running');
    setTimeout(() => {
      // randomly pick success or error for fun, or just success
      setRunStatus('success');
    }, 1500);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(8px)'
    }}>
      <motion.div 
        className="glass-panel"
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        style={{
          width: '95%',
          maxWidth: '1400px',
          height: '90vh',
          background: '#0f0f13',
          padding: '1.5rem',
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>{question.title}</h2>
            <span style={{ padding: '4px 10px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>Easy</span>
          </div>
          <button 
            onClick={onClose}
            style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', width: '36px', height: '36px', borderRadius: '50%', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >
            &times;
          </button>
        </div>
        
        <div className="editor-layout">
          {/* Left Pane - Description */}
          <div className="problem-description">
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600, borderBottom: '2px solid var(--accent-1)', paddingBottom: '0.5rem' }}>Description</span>
              <span style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>Solutions</span>
              <span style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>Submissions</span>
            </div>
            {getProblemDescription()}
          </div>

          {/* Right Pane - Editor & Console */}
          <div className="editor-section">
            <div className="code-editor" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div className="code-editor-header">
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#e34c26' }}>☕</span> Main.java
                </span>
                <span style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.85rem' }}>Java</span>
              </div>
              <textarea
                className="code-input"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck="false"
                style={{ flex: 1 }}
              />
            </div>

            <div className="test-cases-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Testcases</span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-premium" style={{ padding: '6px 16px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={handleRunCode}>
                    <Play size={14} /> Run
                  </button>
                  <button className="btn-solid" style={{ padding: '6px 16px', fontSize: '0.9rem' }} onClick={handleRunCode}>
                    Submit
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {runStatus === 'idle' && (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ color: 'var(--text-secondary)' }}>
                    Click Run to execute your code against sample test cases.
                  </motion.div>
                )}
                {runStatus === 'running' && (
                  <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ color: 'var(--accent-1)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                      <Clock size={18} />
                    </motion.div>
                    Judging...
                  </motion.div>
                )}
                {runStatus === 'success' && (
                  <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ color: 'var(--success)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontWeight: 'bold' }}>
                      <CheckCircle2 size={20} /> Accepted
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Runtime: 0 ms, faster than 100.00% of Java online submissions.</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CodeEditorMock;
