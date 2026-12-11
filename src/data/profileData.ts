export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  badge: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  description: string;
  impact: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  englishTitle: string;
  points: string[];
}

export interface CourseModule {
  id: string;
  number: string;
  duration: string;
  title: string;
  tag: string;
  summary: string;
  topics: string[];
  practicalOutcome: string;
}

export const PROFILE = {
  fullName: 'Đặng Minh Tuấn',
  birthYear: '1981',
  title: 'Chuyên Gia Đào Tạo & Giảng Viên Trí Tuệ Nhân Tạo (AI) Ứng Dụng',
  englishTitle: 'Senior AI Lecturer & Corporate AI Trainer',
  tagline: '18+ Năm Sư Phạm • 20+ Năm Thực Chiến Công Nghệ',
  location: 'Hoàng Mai, Hà Nội (Đào tạo Onsite & Online toàn quốc)',
  emailPrimary: 'dangminhtuan@gmail.com',
  emailSecondary: 'tuan.dm@aptechlearning.edu.vn',
  phone: '0906.26.04.81',
  zaloUrl: 'https://zalo.me/0906260481',
  facebookUrl: 'https://facebook.com/dangminhtuan',
  facebookFollowers: '36.000+ người theo dõi',
  youtubeUrl: 'https://youtube.com/hoctudau',
  youtubeSubscribers: '18.000+ người đăng ký',
  websiteUrl: 'https://hoctudau.com',
  websiteNote: 'Nền tảng học lập trình thực chiến từ 2006',
  avatarUrl: '/avatar-ai.jpg',
  mission:
    'Giúp mọi người thấu hiểu, làm chủ và tận dụng tối đa sức mạnh của Công nghệ và Trí tuệ nhân tạo (AI), thu hẹp khoảng cách giữa tốc độ phát triển vũ bão của công nghệ và khả năng ứng dụng thực tế của người dùng.',
  philosophyTitle: 'Bình dân hóa AI – Đào tạo Thực chiến – Tối ưu hóa cực hạn',
  summary:
    'Hơn 18 năm kinh nghiệm giảng dạy CNTT và phát triển phần mềm (16 năm giảng viên Aptech, 10 năm sáng lập nền tảng hoctudau.com với hơn 2.000 học viên). Trong giai đoạn 2024–2026, chuyên sâu đào tạo chuyển giao ứng dụng AI thực chiến cho các cơ quan bộ ngành, trường đại học lớn và các tập đoàn kinh tế hàng đầu. Sở hữu thế mạnh vượt trội trong việc đơn giản hóa khái niệm kỹ thuật phức tạp thành kiến thức trực quan, dễ áp dụng ngay.',
  stats: [
    { value: '18+', label: 'Năm Giảng Dạy & Sư Phạm' },
    { value: '20+', label: 'Năm Thực Chiến Phần Mềm' },
    { value: '54K+', label: 'Cộng Đồng Theo Dõi (KOL)' },
    { value: '2.000+', label: 'Học Viên Đã Đào Tạo' },
  ],
  partners: [
    'Bộ Giáo dục & Đào tạo',
    'Trường Đại học Vinh',
    'Tập đoàn Digiworld',
    'Digiworld Venture & DPHARMA',
    'Hanoimilk',
    'ADCC (Bộ Quốc Phòng)',
    'Ngân hàng VietinBank',
    'Tập đoàn Công nghệ CMC',
  ],
  trainingPrograms: [
    {
      id: 'ai-literacy',
      title: 'AI Cho Mọi Người & Nâng Cao Năng Suất',
      englishTitle: 'AI Literacy & Productivity',
      points: [
        'Kỹ năng giao việc chuẩn mực cho AI (Prompt Engineering) trên ChatGPT, Claude, Gemini, Copilot.',
        'Tự động hóa xử lý văn bản, tổng hợp báo cáo, phân tích tài liệu giúp tăng x3 hiệu suất công việc.',
      ],
    },
    {
      id: 'vibe-coding',
      title: 'Vibe Coding – Phát Triển Phần Mềm Siêu Tốc Bằng AI',
      englishTitle: 'AI-Driven Development',
      points: [
        'Dùng ngôn ngữ tự nhiên điều khiển AI Agents (Cursor, v0, Claude Code, Antigravity) xây dựng phần mềm Fullstack.',
        'Giúp người không chuyên tự tạo công cụ hỗ trợ và kỹ sư tăng tốc dự án gấp 5–10 lần.',
      ],
    },
    {
      id: 'enterprise-rag',
      title: 'Trợ Lý Ảo & Hệ Thống AI RAG Doanh Nghiệp',
      englishTitle: 'Enterprise AI & Multi-Agent',
      points: [
        'Thiết kế AI Chatbot RAG 24/7 đọc hiểu tri thức nội bộ, chống ảo giác số liệu.',
        'Xây dựng quy trình Multi-Agent tự động hóa nghiệp vụ đa kênh (Web, Zalo OA, Telegram).',
      ],
    },
    {
      id: 'ai-marketing',
      title: 'AI Marketing & Tự Động Hóa Nội Dung B2B',
      englishTitle: 'AI Marketing & Automation',
      points: [
        'Framework kết hợp Vibe Marketing và 36 Kế sách kinh doanh.',
        'Xây dựng hệ thống Content Repurposing đa nền tảng và tự động hóa tìm kiếm khách hàng B2B.',
      ],
    },
    {
      id: 'core-cs',
      title: 'Nền Tảng Khoa Học Máy Tính & Lập Trình',
      englishTitle: 'Core Computer Science',
      points: [
        'Tư duy thuật toán, cấu trúc dữ liệu; lập trình C/C++, Rust, Python, JavaScript, PHP.',
        'Cơ sở dữ liệu SQL Server, MySQL, bảo mật ứng dụng và kiến trúc hệ thống phân tán.',
      ],
    },
  ] as TrainingProgram[],
  experiences: [
    {
      id: 'exp-ai-trainer',
      period: '2024 – 2026',
      role: 'Chuyên Gia Đào Tạo & Cố Vấn Ứng Dụng AI Doanh Nghiệp',
      organization: 'Chuyên gia Độc lập & Đối tác Cao cấp các Tổ chức Đào tạo',
      badge: 'AI Era',
      highlights: [
        'Trực tiếp xây dựng giáo án và huấn luyện AI cho Bộ Giáo dục & Đào tạo, ĐH Vinh, Tập đoàn Digiworld (Venture, Technology, DPHARMA), Hanoimilk, ADCC (Bộ Quốc Phòng).',
        'Chuyển giao công cụ GenAI, tự động hóa quy trình tổng hợp báo cáo, số hóa nội dung giúp doanh nghiệp tiết kiệm 40–70% thời gian tác nghiệp.',
        '100% các lớp học được đánh giá xuất sắc về tính thực chiến và khả năng áp dụng ngay vào công việc.',
      ],
    },
    {
      id: 'exp-aptech',
      period: '2008 – 2024 (16 năm)',
      role: 'Giảng Viên Lập Trình Quốc Tế & Đào Tạo Doanh Nghiệp',
      organization: 'Hệ thống Đào tạo Lập trình viên Quốc tế Aptech & Doanh nghiệp',
      badge: '16 Years',
      highlights: [
        'Giảng dạy các môn cốt lõi: Lập trình C, HTML/CSS/JavaScript, PHP & MySQL, SQL Server, XML, JSON, Phân tích thiết kế hệ thống.',
        'Trực tiếp thiết kế và đào tạo lập trình nâng cao, bảo mật & an toàn thông tin cho cán bộ công nghệ tại VietinBank và Tập đoàn CMC.',
        'Tiên phong triển khai mô hình đào tạo trực tuyến thích ứng linh hoạt giai đoạn Covid (2019–2021) với tỷ lệ tốt nghiệp cao.',
      ],
    },
    {
      id: 'exp-hoctudau',
      period: '2006 – 2016 (10 năm)',
      role: 'Sáng Lập Viên & Giảng Viên Trưởng',
      organization: 'Cộng đồng & Nền tảng Đào tạo Trực tuyến hoctudau.com',
      badge: 'Founder',
      highlights: [
        'Trực tiếp giảng dạy và dẫn dắt hơn 2.000 học viên từ những ngày đầu bước vào ngành CNTT.',
        'Nhiều thế hệ học viên hiện là Tech Lead, Solution Architect, Senior Engineer tại các tập đoàn lớn; có học viên đạt giải quốc gia & quốc tế.',
        'Tiên phong mô hình e-learning dạy lập trình trực tuyến tại Việt Nam từ năm 2006.',
      ],
    },
    {
      id: 'exp-industry',
      period: '2003 – Nay (20+ năm)',
      role: 'Developer, Senior Developer & Project Manager',
      organization: 'Vietkey Group, NAISCORP (Socbay.com), AIC, WorldIdeas',
      badge: 'Tech Lead',
      highlights: [
        'Tự học lập trình từ năm 11 tuổi (1992–1993) với Pascal, C/C++; tự nghiên cứu AI từ năm 1996.',
        'Đi làm từ thời sinh viên cho Vietkey Group (2003); đảm nhiệm vai trò kỹ sư đến Quản trị Dự án (PM) tại NAISCORP, AIC, WorldIdeas.',
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: 'proj-anymacropad',
      title: 'AnyMacroPad & Engine Nhập Liệu vBoard / VComp',
      subtitle: 'Tối ưu hóa nhập liệu & tốc ký tiếng Việt đa nền tảng',
      stack: ['Rust', 'Tauri', 'Hexa-Flick', 'Base60', 'Windows/Mobile'],
      description:
        'Dự án phần mềm đa nền tảng tối ưu hóa tốc độ nhập liệu cực hạn. Xây dựng lõi Hexa-Flick Engine phân biệt bàn phím Bluetooth, bàn phím gốc và Mobile Remote; tích hợp chuẩn mã hóa/tốc ký Base60 (VComp A1).',
      impact: 'Giảm tối đa thao tác tay, tăng tốc độ soạn thảo & điều khiển phím tắt chuyên sâu.',
    },
    {
      id: 'proj-headless-ai',
      title: 'AI Headless Web Platform & Hệ Sinh Thái Tự Động',
      subtitle: 'Kiến trúc Web AI + Chatbot RAG 24/7',
      stack: ['Next.js', 'React', 'RAG', 'llms.txt', 'Zalo OA / Telegram'],
      description:
        'Hệ thống kiến trúc số tự động sản xuất nội dung chuẩn SEO bằng AI; tích hợp AI Chatbot RAG đọc hiểu tri thức doanh nghiệp và phân phối tự động sang Facebook, Threads, Zalo OA, Telegram.',
      impact: 'Tự động hóa 80% quy trình tiếp thị nội dung và chăm sóc khách hàng đa kênh.',
    },
    {
      id: 'proj-vibe-36ke',
      title: 'Framework Vibe Coding & 36 Kế Sách Sản Phẩm Số',
      subtitle: 'Phát triển công cụ & phần mềm bằng ngôn ngữ tự nhiên',
      stack: ['Cursor', 'Claude Code', 'Antigravity', 'v0', 'TypeScript'],
      description:
        'Phương pháp luận kết hợp tư duy chiến lược với năng lực thực thi của AI Agents, giúp người dùng tạo ra landing page, biểu mẫu và mini-tools phục vụ công việc chỉ trong 1–2 giờ.',
      impact: 'Rút ngắn thời gian từ ý tưởng đến sản phẩm chạy được từ vài tuần xuống vài giờ.',
    },
    {
      id: 'proj-multi-agent',
      title: 'Hệ Thống Multi-Agent & Telegram Automation',
      subtitle: 'Trợ lý AI đa tác vụ chạy ngầm thời gian thực',
      stack: ['Python', 'Node.js', 'Multi-Agent', 'Telegram Bot API'],
      description:
        'Thiết kế quy trình tác tử AI tự động chạy ngầm, kiểm thử & build mã nguồn, tổng hợp cảnh báo và gửi báo cáo thời gian thực về thiết bị di động.',
      impact: 'Giám sát hệ thống liên tục 24/7 với độ trễ bằng 0.',
    },
  ] as ProjectItem[],
  techStack: [
    'Generative AI (ChatGPT, Claude, Gemini)',
    'Prompt Engineering & RAG',
    'Multi-Agent Systems',
    'Vibe Coding (Cursor, Antigravity)',
    'Rust / Tauri',
    'Python',
    'TypeScript / React / Next.js',
    'Node.js',
    'C / C++ / C# / Java',
    'PHP / SQL Server / MySQL',
  ],
  educationAndAwards: [
    'Cử nhân Công nghệ Thông tin – Trường Đại học Mở Hà Nội (EHOU). Điểm quá trình các môn chuyên ngành đạt 9.5 – 10.0 (Hệ thống phân tán, UML, Thương mại điện tử, Quản trị Linux).',
    'Giải thưởng Tin học: Đại diện tỉnh Thái Bình thi đấu tại Kỳ thi Olympic Tin học Quốc gia Không chuyên môn Lập trình (1996).',
    'KOL Công nghệ uy tín: Hơn 36.000 người theo dõi trên Facebook và 18.000+ người đăng ký trên YouTube hoctudau; nhiều nội dung đạt hàng trăm ngàn đến hàng triệu lượt xem.',
  ],
};

export const DIGITAL_TRANSFORMATION_COURSE = {
  id: 'chuyen-doi-so',
  title: 'Chuyển Đổi Số & Ứng Dụng AI Thực Chiến',
  subtitle: 'Từ con số 0 đến làm chủ công cụ tổng hợp thông tin, lập báo cáo nhanh và an toàn dữ liệu',
  badge: 'Khóa Học Chuyên Đề • Thực Chiến Cầm Tay Chỉ Việc',
  duration: '2.5 – 3 Giờ (150 – 180 phút)',
  level: 'Dành cho người chưa biết gì về AI',
  format: 'Đào tạo Trực tiếp (Onsite) hoặc Trực tuyến (Online) — May đo theo đơn vị',
  targetAudience:
    'Cán bộ quản lý, chuyên viên nghiệp vụ, nhân sự điều phối và tổng hợp báo cáo tại các cơ quan, tổ chức, doanh nghiệp muốn áp dụng ngay AI vào xử lý công việc hàng ngày.',
  coreValue:
    'Không lý thuyết hàn lâm, không đòi hỏi nền tảng công nghệ. Học viên thực hành trực tiếp trên dữ liệu mô phỏng thực tế để rút ngắn 50–70% thời gian đọc tài liệu, tổng hợp thông tin đa nguồn và soạn thảo báo cáo chuẩn mực.',
  highlights: [
    { label: 'Thời lượng tinh gọn', value: '2.5 – 3 Giờ' },
    { label: 'Tỷ lệ thực hành', value: '80% Thực chiến' },
    { label: 'Điểm nhấn mở rộng', value: 'Demo Vibe Code & VComp' },
    { label: 'Yêu cầu đầu vào', value: 'Chưa cần biết AI' },
  ],
  modules: [
    {
      id: 'mod-1',
      number: '01',
      duration: '30 phút',
      title: 'Nhập Môn AI Từ Số 0 & Nguyên Tắc Giao Việc 4 Ý',
      tag: 'Nền tảng tư duy',
      summary:
        'Hiểu đúng bản chất AI bằng ngôn ngữ đời thường và nắm vững công thức giao việc chuẩn bằng tiếng Việt để AI trả lời trúng ý ngay lần đầu.',
      topics: [
        'Phá bỏ tâm lý ngại công nghệ: AI hoạt động như một trợ lý tổng hợp siêng năng, không phải phép thuật phức tạp.',
        'Làm quen nhanh các công cụ phổ biến và hiệu quả nhất hiện nay (ChatGPT, Gemini, NotebookLM).',
        'Nguyên tắc Giao việc 4 ý cho AI: Vai trò – Dữ liệu đầu vào – Yêu cầu & Ràng buộc – Mẫu đầu ra chuẩn mực.',
      ],
      practicalOutcome: 'Biết cách đặt câu lệnh rõ ràng, biến AI từ "trò chuyện chung chung" thành trợ lý làm đúng việc.',
    },
    {
      id: 'mod-2',
      number: '02',
      duration: '50 phút',
      title: 'Tổng Hợp Thông Tin Đa Nguồn & Lập Báo Cáo Chống Ảo Giác',
      tag: 'Trọng tâm thực chiến',
      summary:
        'Kỹ thuật xử lý hàng chục tin nhắn rời rạc, văn bản PDF/Word/Excel dài để trích xuất số liệu, đối chiếu thiếu sót và xuất báo cáo chuẩn văn phong.',
      topics: [
        'Nạp nhiều nguồn thông tin thô (ghi chú thực địa, tin nhắn nhóm, biên bản, bảng số liệu) để AI tóm tắt và phân loại theo đầu mục.',
        'Kỹ thuật kiểm chứng chéo & khóa nguồn dữ liệu (Ground-truth): Bắt buộc AI chỉ dùng số liệu có thật, tuyệt đối không tự suy diễn hay bịa số.',
        'Chuyển đổi nhanh dữ liệu thô thành Báo cáo định kỳ, Báo cáo đột xuất, Kế hoạch công tác đúng thể thức và văn phong trang trọng.',
        'Đóng gói bộ Mẫu lệnh (Prompt Template) dùng lại hàng ngày cho từng loại báo cáo quen thuộc.',
      ],
      practicalOutcome: 'Hoàn thành bản nháp báo cáo tổng hợp đa nguồn trong 5 phút thay vì mất hàng giờ ngồi lọc thủ công.',
    },
    {
      id: 'mod-3',
      number: '03',
      duration: '30 phút',
      title: 'An Toàn Thông Tin & Kỹ Thuật Ẩn Danh Dữ Liệu',
      tag: 'Kỷ luật bảo mật',
      summary:
        'Nguyên tắc vàng khi đưa tài liệu vào AI công cộng: bảo vệ tuyệt đối thông tin nội bộ, dữ liệu nhạy cảm và bí mật tổ chức.',
      topics: [
        'Phân loại 3 cấp độ dữ liệu: Nội dung được phép dùng AI trực tiếp, nội dung cần làm sạch và nội dung tuyệt đối không đưa lên mạng.',
        'Kỹ thuật ẩn danh hóa nhanh (che tên riêng, địa danh chi tiết, mã hóa ký hiệu đơn vị) trước khi xử lý bằng AI rồi khôi phục lại ở bản cuối.',
        'Thiết lập cài đặt quyền riêng tư (tắt lưu lịch sử huấn luyện) và quy trình kiểm duyệt con người trước khi ban hành văn bản.',
      ],
      practicalOutcome: 'Ứng dụng AI mạnh mẽ nhưng vẫn tuân thủ nghiêm ngặt kỷ luật an toàn thông tin của cơ quan/doanh nghiệp.',
    },
    {
      id: 'mod-4',
      number: '04',
      duration: '30 phút',
      title: 'Tăng Tốc Thực Chiến: Demo Vibe Coding & Tối Ưu Nhập Liệu VComp',
      tag: 'Điểm nhấn nâng tầm',
      summary:
        'Mở rộng tầm nhìn với khả năng tự tạo công cụ số bằng ngôn ngữ tự nhiên (Vibe Coding) và giải pháp ghi chép/nhập liệu tốc độ cao.',
      topics: [
        'Demo trực tiếp Vibe Coding (15–20 phút): Chỉ bằng vài câu mô tả tiếng Việt, AI tự tạo ngay một biểu mẫu web nhỏ giúp thu thập và cộng dồn số liệu từ nhiều đầu mối.',
        'Giới thiệu tư duy tối ưu nhập liệu đầu vào (5–10 phút): Kết hợp Voice-to-Text và phương pháp tốc ký VComp để ghi chép tức thì ngoài hiện trường, nạp thẳng vào quy trình AI.',
        'Hỏi đáp trực tiếp, giải quyết bài toán thực tế của học viên ngay tại lớp.',
      ],
      practicalOutcome: 'Học viên thấy rõ bức tranh toàn cảnh: từ ghi chép nhanh → tổng hợp AI an toàn → tự tạo công cụ số hỗ trợ công việc.',
    },
  ] as CourseModule[],
  outcomes: [
    'Tự tin sử dụng AI ngay sau buổi học dù trước đó chưa từng tiếp xúc.',
    'Giảm 50–70% thời gian đọc hiểu tài liệu dài và tổng hợp báo cáo từ nhiều đầu mối.',
    'Nắm vững kỹ năng khóa nguồn dữ liệu để AI không bịa đặt số liệu.',
    'Biết cách ẩn danh và bảo vệ an toàn thông tin nội bộ khi làm việc trên môi trường số.',
    'Sở hữu bộ mẫu câu lệnh (Prompt Templates) áp dụng trực tiếp vào công việc sáng hôm sau.',
  ],
};
