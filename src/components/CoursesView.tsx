import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { DIGITAL_TRANSFORMATION_COURSE, PROFILE } from '../data/profileData';
import { TiltCard } from './TiltCard';

interface CoursesViewProps {
  onGoToAbout: () => void;
}

export function CoursesView({ onGoToAbout }: CoursesViewProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [expandedModuleId, setExpandedModuleId] = useState<string>('mod-1');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.emailPrimary);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback
    }
  };

  // Course List View
  if (!selectedCourseId) {
    return (
      <div className="space-y-12 pb-20 pt-4 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/30 text-violet-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            TRAINING_PROGRAMS // ĐÀO TẠO THỰC CHIẾN
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Khóa Học &amp; Chuyển Giao Công Nghệ
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Chương trình đào tạo được thiết kế theo triết lý{' '}
            <span className="text-cyan-300 font-medium">
              “Bình dân hóa AI – Thực chiến – Áp dụng ngay”
            </span>
            , giúp cá nhân và tổ chức làm chủ công nghệ mà không cần nền tảng lập trình.
          </p>
        </motion.div>

        {/* Featured Course Card: Chuyển Đổi Số */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <TiltCard
            onClick={() => setSelectedCourseId(DIGITAL_TRANSFORMATION_COURSE.id)}
            className="cursor-pointer rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/75 to-slate-950/95 border border-cyan-500/35 p-6 sm:p-10 backdrop-blur-xl shadow-[0_0_50px_rgba(34,211,238,0.1)] hover:border-cyan-400/70 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 font-mono text-xs">
                  {DIGITAL_TRANSFORMATION_COURSE.badge}
                </div>

                <div>
                  <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                    {DIGITAL_TRANSFORMATION_COURSE.title}
                  </h2>
                  <p className="mt-2.5 text-slate-300 text-sm sm:text-base leading-relaxed">
                    {DIGITAL_TRANSFORMATION_COURSE.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {DIGITAL_TRANSFORMATION_COURSE.coreValue}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)]">
                    Xem chi tiết khóa học
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    {DIGITAL_TRANSFORMATION_COURSE.duration}
                  </span>
                </div>
              </div>

              {/* Right Metrics Grid */}
              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                {DIGITAL_TRANSFORMATION_COURSE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 flex flex-col justify-between"
                  >
                    <div className="text-[11px] font-mono text-slate-400 uppercase">
                      {item.label}
                    </div>
                    <div className="mt-2 text-sm sm:text-base font-bold text-cyan-300">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    );
  }

  // Course Detail View
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12 pb-20 pt-2 sm:pt-6"
    >
      {/* Back Button */}
      <button
        onClick={() => setSelectedCourseId(null)}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs sm:text-sm text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại danh sách Khóa Học
      </button>

      {/* Course Detail Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-950/95 border border-cyan-500/30 p-6 sm:p-10 backdrop-blur-xl space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3 py-1 rounded-md bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 font-mono text-xs">
            {DIGITAL_TRANSFORMATION_COURSE.badge}
          </span>
          <span className="px-3 py-1 rounded-md bg-violet-500/15 border border-violet-400/30 text-violet-300 font-mono text-xs">
            {DIGITAL_TRANSFORMATION_COURSE.level}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {DIGITAL_TRANSFORMATION_COURSE.title}
          </h1>
          <p className="text-base sm:text-lg text-cyan-200/90 font-medium">
            {DIGITAL_TRANSFORMATION_COURSE.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Clock className="w-4 h-4" /> THỜI LƯỢNG
            </div>
            <div className="text-sm font-semibold text-white">
              {DIGITAL_TRANSFORMATION_COURSE.duration}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Users className="w-4 h-4" /> ĐỐI TƯỢNG PHÙ HỢP
            </div>
            <div className="text-xs sm:text-sm text-slate-300 leading-snug">
              {DIGITAL_TRANSFORMATION_COURSE.targetAudience}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Layers className="w-4 h-4" /> HÌNH THỨC TỔ CHỨC
            </div>
            <div className="text-xs sm:text-sm text-slate-300 leading-snug">
              {DIGITAL_TRANSFORMATION_COURSE.format}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Module Syllabus */}
      <section className="space-y-5">
        <div>
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            // Course_Syllabus (2.5 – 3 Giờ)
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Lộ Trình 4 Phần Thực Chiến Cầm Tay Chỉ Việc
          </h2>
        </div>

        <div className="space-y-3.5">
          {DIGITAL_TRANSFORMATION_COURSE.modules.map((mod) => {
            const isOpen = expandedModuleId === mod.id;
            return (
              <div
                key={mod.id}
                className={`rounded-2xl border transition-all backdrop-blur-md ${
                  isOpen
                    ? 'bg-slate-900/85 border-cyan-400/55 shadow-[0_0_25px_rgba(34,211,238,0.12)]'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  onClick={() => setExpandedModuleId(isOpen ? '' : mod.id)}
                  className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                        PHẦN {mod.number} • {mod.duration}
                      </span>
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-violet-500/10 border border-violet-400/25 text-violet-300">
                        {mod.tag}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white pt-1">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">{mod.summary}</p>
                  </div>
                  <span className="text-xs font-mono text-cyan-300 shrink-0">
                    {isOpen ? 'Thu gọn ▲' : 'Xem nội dung ▼'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-800/80 space-y-4">
                    <ul className="space-y-2.5">
                      {mod.topics.map((topic, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                        >
                          <span className="text-cyan-400 mt-1">▹</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 text-xs sm:text-sm text-emerald-200 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Kết quả đầu ra:</strong> {mod.practicalOutcome}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Outcomes & Instructor Trust */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <TiltCard className="lg:col-span-6 rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 backdrop-blur-md space-y-4">
          <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs">
            <ShieldCheck className="w-4 h-4" />
            GIÁ TRỊ ĐẠT ĐƯỢC SAU KHÓA HỌC
          </div>
          <ul className="space-y-3">
            {DIGITAL_TRANSFORMATION_COURSE.outcomes.map((outcome, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </TiltCard>

        <TiltCard className="lg:col-span-6 rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 backdrop-blur-md flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs">
              <UserCheck className="w-4 h-4" />
              GIẢNG VIÊN TRỰC TIẾP ĐỨNG LỚP
            </div>
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.fullName}
                className="w-16 h-16 rounded-xl object-cover object-top border border-cyan-400/40"
              />
              <div>
                <h3 className="text-lg font-bold text-white">{PROFILE.fullName}</h3>
                <p className="text-xs text-cyan-300">{PROFILE.tagline}</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Đã trực tiếp đào tạo &amp; chuyển giao AI cho: Bộ Giáo dục &amp; Đào tạo, ĐH Vinh,
              Tập đoàn Digiworld, Hanoimilk, ADCC (Bộ Quốc Phòng), VietinBank, CMC.
            </p>
          </div>

          <button
            onClick={onGoToAbout}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer"
          >
            Xem đầy đủ Hồ sơ năng lực (CV) của giảng viên →
          </button>
        </TiltCard>
      </section>

      {/* Contact / Registration CTA */}
      <section className="rounded-3xl bg-gradient-to-r from-cyan-950/70 via-slate-900/90 to-violet-950/70 border border-cyan-400/35 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono text-cyan-300 uppercase">
              // Tư vấn &amp; Tổ chức lớp theo đơn vị
            </div>
            <h2 className="text-2xl font-bold text-white">
              Liên Hệ Xây Dựng Giáo Án &amp; Báo Giá May Đo
            </h2>
            <p className="text-sm text-slate-300">
              Học phí và lịch trình được tối ưu linh hoạt theo quy mô học viên (cá nhân hoặc lớp
              nội bộ cơ quan / doanh nghiệp).
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.zaloUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)] hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Nhắn Zalo ({PROFILE.phone})
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\./g, '')}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm bg-slate-900 border border-slate-700 text-white hover:border-cyan-400/50 transition-colors"
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              Gọi trực tiếp
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm bg-slate-900 border border-slate-700 text-slate-200 hover:border-cyan-400/50 transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              {copiedEmail ? 'Đã copy Email!' : 'Copy Email'}
              {copiedEmail ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 opacity-60" />
              )}
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
