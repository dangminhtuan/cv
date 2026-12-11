import { useState } from 'react';
import { BookOpen, Download, Sparkles, User } from 'lucide-react';
import { AboutCVView } from './components/AboutCVView';
import { CoursesView } from './components/CoursesView';
import { NeuralCanvas3D } from './components/NeuralCanvas3D';
import { PrintableCV } from './components/PrintableCV';

type TabKey = 'about' | 'courses';

export function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('about');

  const switchTab = (tab: TabKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Interactive 3D WebGL Neural Background (hidden on print) */}
      <NeuralCanvas3D />

      {/* Subtle Cyber Grid & Ambient Glows (hidden on print) */}
      <div
        aria-hidden="true"
        className="no-print fixed inset-0 -z-20 cyber-grid-bg pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-1/4 -z-20 w-[520px] h-[520px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="no-print fixed bottom-0 right-1/4 -z-20 w-[520px] h-[520px] rounded-full bg-violet-600/10 blur-[140px] pointer-events-none"
      />

      {/* Main Web Application Shell */}
      <div className="no-print min-h-screen flex flex-col">
        {/* Top Glass Navigation Bar */}
        <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            {/* Brand */}
            <button
              onClick={() => switchTab('about')}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 p-[1px] shadow-[0_0_18px_rgba(34,211,238,0.3)]">
                <div className="w-full h-full rounded-[11px] bg-slate-950 flex items-center justify-center font-mono font-bold text-xs text-cyan-300">
                  ĐMT
                </div>
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-white leading-none group-hover:text-cyan-300 transition-colors">
                  Đặng Minh Tuấn
                </div>
                <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                  AI_LECTURER // DIGITAL_TRANSFORMATION
                </div>
              </div>
            </button>

            {/* Primary 2-Tab Navigation: Khóa Học - Về Tôi */}
            <nav
              aria-label="Điều hướng chính"
              className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800"
            >
              <button
                onClick={() => switchTab('courses')}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'courses'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Khóa Học
              </button>

              <button
                onClick={() => switchTab('about')}
                className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'about'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Về Tôi
              </button>
            </nav>

            {/* Quick PDF Download in Header */}
            <button
              onClick={() => window.print()}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/15 transition-colors cursor-pointer"
              title="Tải bản CV chuẩn A4 (PDF)"
            >
              <Download className="w-3.5 h-3.5" />
              Tải CV PDF
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6">
          {activeTab === 'about' ? (
            <AboutCVView onGoToCourse={() => switchTab('courses')} />
          ) : (
            <CoursesView onGoToAbout={() => switchTab('about')} />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/70 bg-slate-950/60 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <div className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>© 2026 Đặng Minh Tuấn • Chuyên Gia Đào Tạo AI &amp; Chuyển Đổi Số</span>
            </div>
            <div className="font-mono text-[11px] text-slate-500">
              React + Three.js WebGL + A4 Print Engine
            </div>
          </div>
        </footer>
      </div>

      {/* Dedicated Clean A4 Print / PDF Document (Zero Photo, Pure Typography) */}
      <PrintableCV />
    </>
  );
}

export default App;
