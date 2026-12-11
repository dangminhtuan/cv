import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { PrintableCV } from './PrintableCV';
import { ScrambleText } from './ScrambleText';
import { TiltCard } from './TiltCard';

interface AboutCVViewProps {
  onGoToCourse: () => void;
}

export function AboutCVView({ onGoToCourse }: AboutCVViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [activeProgramId, setActiveProgramId] = useState<string>(
    PROFILE.trainingPrograms[0].id
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.emailPrimary);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-16 pb-20">
      {/* HERO COMMAND CENTER */}
      <section className="relative pt-4 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Identity & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              NEURAL_PROFILE // SẴN SÀNG ĐÀO TẠO &amp; CỐ VẤN AI
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                <ScrambleText text={PROFILE.fullName} />
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-semibold bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                {PROFILE.title}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-mono text-slate-400">
                {PROFILE.englishTitle} • {PROFILE.tagline}
              </p>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {PROFILE.summary}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={handleDownloadPdf}
                className="group relative inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)] hover:brightness-110 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                Tải CV (PDF Chuẩn A4)
              </button>

              <button
                onClick={() => setShowPdfPreview(true)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm bg-slate-900/80 border border-slate-700/80 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Xem trước bản PDF
              </button>

              <button
                onClick={onGoToCourse}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm bg-violet-500/15 border border-violet-400/40 text-violet-200 hover:bg-violet-500/25 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-violet-300" />
                Khóa Chuyển Đổi Số
              </button>
            </div>

            {/* Quick Contact Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-slate-400">
              <a
                href={PROFILE.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                {PROFILE.phone} (Zalo)
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors cursor-pointer"
                title="Bấm để sao chép Email"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                {PROFILE.emailPrimary}
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 opacity-60" />
                )}
              </button>

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                Hoàng Mai, Hà Nội
              </span>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-sky-400" />
                Facebook ({PROFILE.facebookFollowers})
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
              <a
                href={PROFILE.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-rose-400" />
                YouTube ({PROFILE.youtubeSubscribers})
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
              <a
                href={PROFILE.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
              >
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                hoctudau.com
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </motion.div>

          {/* Right: Holographic AI Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* Outer Glowing Halo */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/25 via-transparent to-violet-500/25 blur-2xl animate-pulse-glow" />

              {/* Rotating HUD Rings */}
              <div className="absolute inset-1 rounded-full border border-dashed border-cyan-400/35 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-dotted border-violet-400/40 animate-spin-reverse-slow" />

              {/* Portrait Frame */}
              <div className="relative w-60 h-60 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border border-cyan-400/40 shadow-[0_0_40px_rgba(34,211,238,0.2)] bg-slate-950">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.fullName}
                  className="w-full h-full object-cover object-top"
                />
                {/* Cyber Scanline Overlay */}
                <div className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-scanline" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>

              {/* Floating Telemetry Badges */}
              <div className="absolute -bottom-2 left-2 sm:left-0 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-cyan-400/40 backdrop-blur-md shadow-lg">
                <div className="text-[10px] font-mono text-cyan-400">CORE_IDENTITY</div>
                <div className="text-xs font-semibold text-white">AI Architect • 1981</div>
              </div>

              <div className="absolute -top-1 right-2 sm:right-0 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-violet-400/40 backdrop-blur-md shadow-lg">
                <div className="text-[10px] font-mono text-violet-300">IMPACT_INDEX</div>
                <div className="text-xs font-semibold text-white">54K+ Followers</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bento Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
            >
              <TiltCard className="h-full rounded-2xl bg-slate-900/60 border border-slate-800/90 backdrop-blur-md p-5">
                <div className="text-3xl sm:text-4xl font-bold font-display bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
                  {stat.label}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY & PARTNERS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <TiltCard className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950/90 border border-cyan-500/25 p-6 backdrop-blur-md">
          <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs mb-3">
            <Zap className="w-4 h-4" />
            TRIẾT LÝ ĐÀO TẠO
          </div>
          <h2 className="text-xl font-bold text-white mb-3">
            “{PROFILE.philosophyTitle}”
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">{PROFILE.mission}</p>
        </TiltCard>

        <TiltCard className="lg:col-span-7 rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 backdrop-blur-md">
          <div className="flex items-center gap-2 text-violet-300 font-mono text-xs mb-4">
            <Award className="w-4 h-4" />
            CƠ QUAN, TẬP ĐOÀN &amp; ĐỐI TÁC ĐÃ ĐÀO TẠO
          </div>
          <div className="flex flex-wrap gap-2.5">
            {PROFILE.partners.map((partner) => (
              <span
                key={partner}
                className="px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-700/80 text-xs sm:text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
              >
                {partner}
              </span>
            ))}
          </div>
        </TiltCard>
      </section>

      {/* TRAINING DOMAINS INTERACTIVE MATRIX */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              // Training_Modules
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Học Phần &amp; Chương Trình Đào Tạo
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Chọn từng mảng để xem chi tiết năng lực chuyển giao
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {PROFILE.trainingPrograms.map((prog, index) => {
              const isActive = prog.id === activeProgramId;
              return (
                <button
                  key={prog.id}
                  onClick={() => setActiveProgramId(prog.id)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/15 border-cyan-400/60 shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-cyan-400">
                      0{index + 1} // {prog.englishTitle}
                    </span>
                  </div>
                  <div className="font-semibold text-sm sm:text-base text-white mt-1">
                    {prog.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {PROFILE.trainingPrograms
              .filter((p) => p.id === activeProgramId)
              .map((active) => (
                <TiltCard
                  key={active.id}
                  className="h-full rounded-2xl bg-slate-900/75 border border-cyan-500/30 p-6 sm:p-8 backdrop-blur-md flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-xs mb-4">
                      <BookOpen className="w-3.5 h-3.5" />
                      {active.englishTitle}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                      {active.title}
                    </h3>
                    <ul className="space-y-3.5">
                      {active.points.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed"
                        >
                          <span className="mt-1.5 h-2 w-2 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_#22d3ee]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-400">
                      Có thể may đo riêng theo nhu cầu từng đơn vị
                    </span>
                    <button
                      onClick={onGoToCourse}
                      className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 cursor-pointer"
                    >
                      Xem khóa Chuyển Đổi Số nổi bật →
                    </button>
                  </div>
                </TiltCard>
              ))}
          </div>
        </div>
      </section>

      {/* GLOWING CYBER TIMELINE */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-mono text-violet-400 uppercase tracking-wider">
            // Experience_Timeline
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Hành Trình Sư Phạm &amp; Thực Chiến Công Nghệ
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[9px] sm:before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-violet-500 before:to-slate-800">
          {PROFILE.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span className="absolute -left-[25px] sm:-left-[29px] top-6 h-4 w-4 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />

              <TiltCard className="rounded-2xl bg-slate-900/60 border border-slate-800/90 p-5 sm:p-6 backdrop-blur-md">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-cyan-400" />
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                      {exp.period}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-violet-300 px-2 py-0.5 rounded bg-violet-500/10 border border-violet-400/20">
                    {exp.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
                <p className="text-xs sm:text-sm text-sky-300/90 font-medium mt-0.5 mb-3">
                  {exp.organization}
                </p>

                <ul className="space-y-2">
                  {exp.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="text-cyan-400 mt-1 text-xs">▹</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED TECH & AI PROJECTS */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            // Production_Systems
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Dự Án AI &amp; Công Nghệ Tiêu Biểu
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROFILE.projects.map((proj) => (
            <TiltCard
              key={proj.id}
              className="rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 backdrop-blur-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs mb-2">
                  <Cpu className="w-4 h-4" />
                  {proj.subtitle}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                  {proj.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {proj.description}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800/80">
                <div className="text-xs text-emerald-300/90 font-medium">
                  ✦ {proj.impact}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* TECH STACK & EDUCATION/AWARDS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <TiltCard className="lg:col-span-5 rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 backdrop-blur-md">
          <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs mb-4">
            <Layers className="w-4 h-4" />
            HỆ SINH THÁI CÔNG NGHỆ
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFILE.techStack.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-800 text-xs font-mono text-slate-200 hover:border-cyan-400/50 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </TiltCard>

        <TiltCard className="lg:col-span-7 rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 backdrop-blur-md">
          <div className="flex items-center gap-2 text-violet-300 font-mono text-xs mb-4">
            <Award className="w-4 h-4" />
            HỌC VẤN, GIẢI THƯỞNG &amp; TẦM ẢNH HƯỞNG
          </div>
          <ul className="space-y-3">
            {PROFILE.educationAndAwards.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
              >
                <span className="text-violet-400 mt-1">◆</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </TiltCard>
      </section>

      {/* PDF PREVIEW MODAL */}
      {showPdfPreview && (
        <div className="no-print fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-6">
          <div className="w-full max-w-4xl flex items-center justify-between gap-3 bg-slate-900 border border-slate-700 rounded-t-xl px-4 py-3">
            <div className="text-sm font-medium text-slate-200">
              Xem trước bản CV A4 (Không ảnh — Chuẩn ATS &amp; In ấn)
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                In / Lưu PDF ngay
              </button>
              <button
                onClick={() => setShowPdfPreview(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Đóng xem trước"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="w-full max-w-4xl max-h-[82vh] overflow-y-auto bg-slate-800/70 border-x border-b border-slate-700 rounded-b-xl p-4 sm:p-6">
            <PrintableCV isPreview />
          </div>
        </div>
      )}
    </div>
  );
}
