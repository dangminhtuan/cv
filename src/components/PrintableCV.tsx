import { PROFILE } from '../data/profileData';

interface PrintableCVProps {
  isPreview?: boolean;
}

export function PrintableCV({ isPreview = false }: PrintableCVProps) {
  return (
    <div
      id={isPreview ? 'printable-cv-preview' : 'printable-cv'}
      className={
        isPreview
          ? 'bg-white text-slate-900 w-full max-w-[210mm] mx-auto p-8 sm:p-10 rounded-lg shadow-2xl text-[10.5pt] leading-[1.45]'
          : 'hidden print:block bg-white text-slate-900 w-full text-[10pt] leading-[1.4]'
      }
    >
      {/* Header - Pure Typography, No Photo */}
      <header className="border-b-2 border-slate-900 pb-3 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 uppercase">
              {PROFILE.fullName}
            </h1>
            <p className="text-sm font-semibold text-cyan-800 mt-0.5">
              {PROFILE.title}
            </p>
            <p className="text-xs text-slate-600 italic mt-0.5">
              {PROFILE.englishTitle} | {PROFILE.tagline}
            </p>
          </div>
          <div className="text-xs text-slate-700 sm:text-right space-y-0.5">
            <div>
              <strong>ĐT / Zalo:</strong> {PROFILE.phone}
            </div>
            <div>
              <strong>Email:</strong> {PROFILE.emailPrimary} | {PROFILE.emailSecondary}
            </div>
            <div>
              <strong>Khu vực:</strong> {PROFILE.location}
            </div>
            <div>
              <strong>Cộng đồng:</strong> fb.com/dangminhtuan (36K+) • youtube.com/hoctudau (18K+) • hoctudau.com
            </div>
          </div>
        </div>
      </header>

      {/* Summary & Philosophy */}
      <section className="mb-4 print-break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Tóm Tắt Năng Lực &amp; Triết Lý Giảng Dạy
        </h2>
        <p className="text-slate-800 text-justify mb-1.5">{PROFILE.summary}</p>
        <p className="text-slate-800">
          <strong>Triết lý đào tạo:</strong> “{PROFILE.philosophyTitle}”. {PROFILE.mission}
        </p>
      </section>

      {/* Partners */}
      <section className="mb-4 print-break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-1.5">
          Đối Tác &amp; Khách Hàng Tiêu Biểu
        </h2>
        <p className="text-slate-800 font-medium">
          {PROFILE.partners.join(' • ')}
        </p>
      </section>

      {/* Experience */}
      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Kinh Nghiệm Giảng Dạy &amp; Thực Chiến Công Nghệ (18+ Năm)
        </h2>
        <div className="space-y-3">
          {PROFILE.experiences.map((exp) => (
            <div key={exp.id} className="print-break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold text-slate-950 text-[10.5pt]">{exp.role}</h3>
                <span className="text-xs font-semibold text-slate-700">{exp.period}</span>
              </div>
              <div className="text-xs font-medium text-cyan-900 mb-1">
                {exp.organization}
              </div>
              <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Training Programs */}
      <section className="mb-4 print-break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Các Học Phần &amp; Chương Trình Đào Tạo Đảm Nhận
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
          {PROFILE.trainingPrograms.map((prog) => (
            <div key={prog.id} className="print-break-inside-avoid">
              <div className="font-bold text-slate-950 text-xs">{prog.title}</div>
              <ul className="list-disc pl-4 text-xs text-slate-700 space-y-0.5 mt-0.5">
                {prog.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Dự Án AI &amp; Công Nghệ Thực Chiến Tiêu Biểu
        </h2>
        <div className="space-y-2">
          {PROFILE.projects.map((proj) => (
            <div key={proj.id} className="print-break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-slate-950 text-xs">{proj.title}</span>
                <span className="text-[9pt] text-slate-600 font-mono">
                  [{proj.stack.join(', ')}]
                </span>
              </div>
              <p className="text-xs text-slate-800 mt-0.5">{proj.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack & Education */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 print-break-inside-avoid">
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-1.5">
            Hệ Sinh Thái Công Nghệ
          </h2>
          <p className="text-xs text-slate-800 leading-relaxed">
            {PROFILE.techStack.join(' • ')}
          </p>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-1.5">
            Học Vấn &amp; Thành Tích Nổi Bật
          </h2>
          <ul className="list-disc pl-4 text-xs text-slate-800 space-y-0.5">
            {PROFILE.educationAndAwards.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
