import { NavLink } from 'react-router-dom';
import { Code2, BookOpen, BrainCircuit, Terminal, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <NavLink to="/" className="nav-logo">
        <Code2 size={28} className="text-accent" color="#3b82f6" />
        <span style={{ color: '#fff' }}>DSA Practice</span>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/progress" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <Activity size={18} />
            Progress
          </div>
        </NavLink>
        <NavLink to="/syllabus" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <BookOpen size={18} />
            Syllabus
          </div>
        </NavLink>
        <NavLink to="/leetcode" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <Terminal size={18} />
            LeetCode
          </div>
        </NavLink>
        <NavLink to="/mcq" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <BrainCircuit size={18} />
            MCQ Bank
          </div>
        </NavLink>
      </div>
    </motion.nav>
  );
};

export default Navbar;
