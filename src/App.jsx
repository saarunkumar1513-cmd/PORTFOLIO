import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="relative min-h-screen flex flex-col bg-[#050814] text-slate-100">
          {/* Subtle animated ambient background */}
          <div
            aria-hidden="true"
            className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-60" />
            <div className="absolute -top-40 -left-40 h-[460px] w-[460px] rounded-full bg-blue-600/15 blur-[130px]" />
            <div className="absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[130px]" />
            <div className="absolute -bottom-32 left-1/3 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[130px]" />
          </div>

          <Navbar />

          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

