import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "react-hot-toast";
import Sidebar from "./components/Sidebar";
import MobileNav from "./components/MobileNav";
import About from "./pages/About";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Certificates from "./pages/Certificates";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Resume from "./pages/Resume";

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#131319", color: "#F5F5F7", border: "1px solid rgba(246,196,83,0.25)" },
        }}
      />
      <Sidebar />
      <MobileNav />
      <main className="lg:ml-[300px] px-5 sm:px-8 lg:px-12 py-10 pt-20 lg:pt-10 max-w-6xl">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/education" element={<PageWrapper><Education /></PageWrapper>} />
            <Route path="/experience" element={<PageWrapper><Experience /></PageWrapper>} />
            <Route path="/skills" element={<PageWrapper><Skills /></PageWrapper>} />
            <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
            <Route path="/certificates" element={<PageWrapper><Certificates /></PageWrapper>} />
            <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
            <Route path="/blog/:slug" element={<PageWrapper><BlogPost /></PageWrapper>} />
            <Route path="/resume" element={<PageWrapper><Resume /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          </Routes>
        </AnimatePresence>

        <footer className="mt-20 border-t border-white/[0.06] pt-6 pb-4 text-center">
          <p className="font-mono text-xs text-ink-400">
            Made with <span className="text-gold-500">♥</span> by Mohammad Hashim
          </p>
          <p className="mt-1 font-mono text-[10px] text-ink-500">© 2026 All Rights Reserved</p>
        </footer>
      </main>
    </div>
  );
}