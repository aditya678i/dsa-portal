import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      style={{
        background: 'rgba(10, 12, 28, 0.95)',
        border: '1px solid rgba(96, 165, 250, 0.25)',
        borderRadius: '14px',
        padding: '14px 18px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
        minWidth: '160px',
      }}
    >
      <p style={{ color: '#93c5fd', fontWeight: 700, marginBottom: '10px', fontSize: '0.85rem', letterSpacing: '0.5px' }}>
        📅 {label}
      </p>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '18px', marginBottom: '5px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.stroke, display: 'inline-block', boxShadow: `0 0 6px ${p.stroke}` }} />
            <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.82rem', fontWeight: 500 }}>{p.name}</span>
          </div>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem', fontFamily: 'monospace' }}>{p.value}</span>
        </div>
      ))}
      {payload[0]?.payload?.topic && (
        <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Topic:</span>
          <span style={{ fontSize: '0.78rem', color: '#a78bfa', fontWeight: 600 }}>{payload[0].payload.topic}</span>
        </div>
      )}
    </motion.div>
  );
};

// ─── Animated Dot ──────────────────────────────────────────────────────────────
const AnimatedDot = (props) => {
  const { cx, cy, stroke } = props;
  const [hovered, setHovered] = useState(false);
  return (
    <g>
      <circle
        cx={cx} cy={cy} r={hovered ? 7 : 4}
        fill={stroke} stroke="rgba(10,12,28,0.8)" strokeWidth={2}
        style={{ cursor: 'pointer', transition: 'r 0.2s ease' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      {hovered && (
        <circle cx={cx} cy={cy} r={11} fill="none" stroke={stroke} strokeWidth={1} opacity={0.4} />
      )}
    </g>
  );
};

// ─── Gradient Defs ─────────────────────────────────────────────────────────────
const GradientDefs = () => (
  <defs>
    <linearGradient id="gradEasy" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35} />
      <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="gradMedium" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#eab308" stopOpacity={0.35} />
      <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="gradHard" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.35} />
      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
    </linearGradient>
  </defs>
);

const TOPICS = ['All', 'Array', 'String', 'Linked List', 'Stack & Queue', 'Tree', 'Graph', 'Recursion'];
const TOPIC_COLORS = {
  'Array': '#60a5fa', 'String': '#a78bfa', 'Linked List': '#34d399',
  'Stack & Queue': '#fb923c', 'Tree': '#f472b6', 'Graph': '#22d3ee', 'Recursion': '#fbbf24',
};

const generateMockData = () => {
  const topics = ['Array', 'String', 'Linked List', 'Stack & Queue', 'Tree'];
  const data = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    data.push({
      date: dateStr,
      easy: Math.floor(Math.random() * 5) + 1,
      medium: Math.floor(Math.random() * 4),
      hard: Math.floor(Math.random() * 2),
      topic: topics[Math.floor(Math.random() * topics.length)],
    });
  }
  return data;
};

// ─── LeetCode Line Chart ───────────────────────────────────────────────────────
const LeetcodeChart = () => {
  const [activeTopic, setActiveTopic] = useState('All');
  const [chartData, setChartData] = useState([]);
  const [animated, setAnimated] = useState(false);
  const [hiddenKeys, setHiddenKeys] = useState({});

  useEffect(() => {
    const historyStr = localStorage.getItem('practice_history');
    let data;

    if (historyStr) {
      const history = JSON.parse(historyStr);
      data = [];
      for (let i = 13; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
        const day = history[dateStr] || {};
        data.push({
          date: dateStr,
          easy: day.easy || 0,
          medium: day.medium || 0,
          hard: day.hard || 0,
          topic: day.topic || null,
        });
      }
    } else {
      data = generateMockData();
    }

    setChartData(data);
    setTimeout(() => setAnimated(true), 100);
  }, []);

  const filteredData = activeTopic === 'All'
    ? chartData
    : chartData.map(d => ({ ...d, easy: d.topic === activeTopic ? d.easy : 0, medium: d.topic === activeTopic ? d.medium : 0, hard: d.topic === activeTopic ? d.hard : 0 }));

  const toggleKey = (key) => setHiddenKeys(prev => ({ ...prev, [key]: !prev[key] }));

  const totalSolved = chartData.reduce((s, d) => s + d.easy + d.medium + d.hard, 0);
  const totalEasy = chartData.reduce((s, d) => s + d.easy, 0);
  const totalMedium = chartData.reduce((s, d) => s + d.medium, 0);
  const totalHard = chartData.reduce((s, d) => s + d.hard, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}
      >
        {[
          { label: 'Total Solved', value: totalSolved, color: '#93c5fd' },
          { label: 'Easy', value: totalEasy, color: '#22c55e' },
          { label: 'Medium', value: totalMedium, color: '#eab308' },
          { label: 'Hard', value: totalHard, color: '#ef4444' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${color}22`,
            borderRadius: '12px',
            padding: '0.85rem 1rem',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color, fontFamily: 'monospace' }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', marginTop: '2px', fontWeight: 500 }}>{label}</div>
          </div>
        ))}
      </motion.div>

      {/* Topic Filter Pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
      >
        {TOPICS.map((t) => {
          const isActive = activeTopic === t;
          const color = t === 'All' ? '#93c5fd' : TOPIC_COLORS[t];
          return (
            <button
              key={t}
              onClick={() => setActiveTopic(t)}
              style={{
                padding: '5px 14px',
                borderRadius: '20px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: isActive ? `${color}20` : 'rgba(255,255,255,0.04)',
                color: isActive ? color : 'rgba(255,255,255,0.4)',
                border: `1px solid ${isActive ? color + '50' : 'transparent'}`,
                transition: 'all 0.25s ease',
                boxShadow: isActive ? `0 0 12px ${color}30` : 'none',
              }}
            >
              {t}
            </button>
          );
        })}
      </motion.div>

      {/* Difficulty Legend (clickable) */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {[
          { key: 'easy', label: 'Easy', color: '#22c55e' },
          { key: 'medium', label: 'Medium', color: '#eab308' },
          { key: 'hard', label: 'Hard', color: '#ef4444' },
        ].map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => toggleKey(key)}
            style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '4px 12px', borderRadius: '20px',
              background: hiddenKeys[key] ? 'rgba(255,255,255,0.03)' : `${color}15`,
              border: `1px solid ${hiddenKeys[key] ? 'rgba(255,255,255,0.08)' : color + '40'}`,
              color: hiddenKeys[key] ? 'rgba(255,255,255,0.3)' : color,
              fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
              transition: 'all 0.25s ease',
              opacity: hiddenKeys[key] ? 0.5 : 1,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: hiddenKeys[key] ? 'rgba(255,255,255,0.2)' : color, boxShadow: hiddenKeys[key] ? 'none' : `0 0 6px ${color}` }} />
            {label}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', alignSelf: 'center' }}>
          Last 14 days
        </span>
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0.85 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
        style={{ transformOrigin: 'bottom' }}
      >
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <GradientDefs />
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 500 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              interval={1}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
            />
            <Tooltip content={<CustomTooltip />} />

            {!hiddenKeys.easy && (
              <Area
                type="monotone" dataKey="easy" name="Easy"
                stroke="#22c55e" strokeWidth={2.5}
                fill="url(#gradEasy)"
                dot={<AnimatedDot />}
                activeDot={{ r: 6, stroke: '#22c55e', strokeWidth: 2, fill: '#0a0c1c' }}
                isAnimationActive={animated}
                animationDuration={1200}
                animationEasing="ease-out"
              />
            )}
            {!hiddenKeys.medium && (
              <Area
                type="monotone" dataKey="medium" name="Medium"
                stroke="#eab308" strokeWidth={2.5}
                fill="url(#gradMedium)"
                dot={<AnimatedDot />}
                activeDot={{ r: 6, stroke: '#eab308', strokeWidth: 2, fill: '#0a0c1c' }}
                isAnimationActive={animated}
                animationDuration={1400}
                animationEasing="ease-out"
              />
            )}
            {!hiddenKeys.hard && (
              <Area
                type="monotone" dataKey="hard" name="Hard"
                stroke="#ef4444" strokeWidth={2.5}
                fill="url(#gradHard)"
                dot={<AnimatedDot />}
                activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2, fill: '#0a0c1c' }}
                isAnimationActive={animated}
                animationDuration={1600}
                animationEasing="ease-out"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

// ─── Main Progress Page ────────────────────────────────────────────────────────
const Progress = () => {
  const [activeTab, setActiveTab] = useState('leetcode');

  const glassCard = {
    background: 'rgba(255,255,255,0.02)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '20px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)',
  };

  const tabStyle = (isActive) => ({
    padding: '10px 24px',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
    background: isActive ? 'rgba(96, 165, 250, 0.15)' : 'transparent',
    color: isActive ? '#93c5fd' : 'rgba(255,255,255,0.5)',
    border: `1px solid ${isActive ? 'rgba(96, 165, 250, 0.3)' : 'transparent'}`,
    transition: 'all 0.3s ease',
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2rem 2rem 6rem',
      }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        style={{
          ...glassCard,
          width: '100%',
          maxWidth: '900px',
          padding: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          background: 'rgba(5, 10, 24, 0.5)',
          border: '1px solid rgba(96, 165, 250, 0.15)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#93c5fd', display: 'flex', alignItems: 'center', gap: '10px' }}>
            📊 Practice Progress
          </h2>
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <button style={tabStyle(activeTab === 'leetcode')} onClick={() => setActiveTab('leetcode')}>
              LeetCode Problems
            </button>
            <button style={tabStyle(activeTab === 'mcq')} onClick={() => setActiveTab('mcq')}>
              MCQ Bank
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'leetcode' && (
            <motion.div
              key="leetcode"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <LeetcodeChart />
            </motion.div>
          )}

          {activeTab === 'mcq' && (
            <motion.div
              key="mcq"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '220px',
                gap: '1rem',
                color: 'rgba(255,255,255,0.2)',
              }}
            >
              <span style={{ fontSize: '3rem' }}>📝</span>
              <p style={{ fontSize: '1rem', fontWeight: 500 }}>MCQ progress coming soon...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Progress;
