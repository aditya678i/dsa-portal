import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Syllabus from './pages/Syllabus';
import Leetcode from './pages/Leetcode';
import MCQ from './pages/MCQ';
import Progress from './pages/Progress';
import { AnimatePresence } from 'framer-motion';

function App() {
  const location = useLocation();

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <AnimatePresence mode="sync">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/syllabus" element={<Syllabus />} />
            <Route path="/leetcode" element={<Leetcode />} />
            <Route path="/mcq" element={<MCQ />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
