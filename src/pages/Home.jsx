import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WebGLShader } from '../components/ui/web-gl-shader';

const Home = () => {
  const navigate = useNavigate();

  const glassCard = {
    background: 'rgba(255,255,255,0.06)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '20px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)',
  };

  return (
    <>
      <WebGLShader />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: 'calc(100vh - 80px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '1.5rem 2rem 6rem',
        }}
      >
        {/* Hero — wrapped in translucent glass backdrop */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.6, ease: 'easeOut' }}
          style={{
            ...glassCard,
            textAlign: 'center',
            maxWidth: '860px',
            width: '100%',
            padding: '3rem 3rem 2.5rem',
          }}
        >
          <h1 style={{
            fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-2px',
            marginBottom: '1.2rem',
            fontFamily: 'Inter, sans-serif',
            background: 'linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.75) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Master Your{' '}
            <span style={{
              background: 'linear-gradient(90deg, #60a5fa, #22d3ee)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              DSA Skills
            </span>
          </h1>

          <p style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
            lineHeight: 1.75,
            fontWeight: 300,
            maxWidth: '680px',
            margin: '0 auto 1.8rem',
          }}>
            Comprehensive practice platform featuring curated syllabus tracking,
            integrated LeetCode challenges, and a 200+ question MCQ bank for end-term exams.
          </p>

          {/* Live badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '999px',
            padding: '6px 18px',
            marginBottom: '2rem',
          }}>
            <span style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 12, height: 12 }}>
              <span style={{
                position: 'absolute', width: '100%', height: '100%',
                borderRadius: '50%', background: '#22c55e', opacity: 0.75,
                animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite',
              }} />
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', position: 'relative' }} />
            </span>
            <span style={{ color: '#4ade80', fontSize: '0.85rem', fontWeight: 500, letterSpacing: '0.5px' }}>
              Available for Practice
            </span>
          </div>

          {/* Glass Buttons */}
          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: '🚀  Start Coding', path: '/leetcode', accent: 'rgba(96,165,250,0.2)', accentBorder: 'rgba(96,165,250,0.4)' },
              { label: '🧠  Take MCQ Test', path: '/mcq', accent: 'rgba(167,139,250,0.2)', accentBorder: 'rgba(167,139,250,0.4)' },
            ].map(({ label, path, accent, accentBorder }) => (
              <motion.button
                key={path}
                whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2)' }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate(path)}
                style={{
                  background: accent,
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: `1px solid ${accentBorder}`,
                  borderRadius: '14px',
                  padding: '0.9rem 2.4rem',
                  color: '#fff',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  fontFamily: 'Inter, sans-serif',
                  cursor: 'pointer',
                  letterSpacing: '0.3px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.12)',
                }}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem',
            width: '100%',
            maxWidth: '1100px',
          }}
        >
          {[
            { icon: '📚', title: 'Structured Syllabus', color: '#93c5fd', desc: 'Complete breakdown of topics, marks distribution, and assessment patterns directly mapped to your curriculum.' },
            { icon: '💻', title: 'Integrated LeetCode', color: '#67e8f9', desc: 'Curated list of topic-wise LeetCode problems. Write code here or jump directly to LeetCode for submission.' },
            { icon: '🧠', title: '200+ MCQ Bank', color: '#c4b5fd', desc: 'Extensive collection of multiple-choice questions covering all DSA concepts for thorough revision.' },
          ].map((card) => (
            <motion.div
              key={card.title}
              whileHover={{ scale: 1.03, background: 'rgba(255,255,255,0.09)' }}
              style={{ ...glassCard, padding: '2rem 2rem', textAlign: 'left' }}
            >
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.8rem', color: card.color }}>
                {card.icon} {card.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, fontSize: '0.97rem', fontWeight: 300 }}>
                {card.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </>
  );
};

export default Home;
