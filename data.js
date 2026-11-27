/**
 * ==========================================================================
 * THÔNG TIN CÁ NHÂN - LÊ HỮU DUY HOÀNG (CV & GitHub Elihoang)
 * ==========================================================================
 */
const PROFILE_DATA = {
  handle: 'Elihoang',
  name: 'Lê Hữu Duy Hoàng',
  role: 'Thực tập sinh Lập trình Backend (.NET)',
  status: 'Sẵn sàng Thực tập Backend (.NET) · TP.HCM',
  avatar: 'assets/cv-photo-0.png',
  bio: 'Sinh viên năm cuối Kỹ thuật Phần mềm (HUTECH) với nền tảng vững chắc về C#, ASP.NET Core, Entity Framework và SQL. Đam mê xây dựng hệ thống backend ổn định, API tối ưu và kiến trúc Clean Architecture.',
  email: 'duyhoanggl98@gmail.com',
  phone: '0866872591',
  dob: '14/02/2004',
  location: 'Thủ Đức, TP. Hồ Chí Minh',
  resumeUrl: 'https://github.com/Elihoang',

  socials: [
    { name: 'GitHub (@Elihoang)', url: 'https://github.com/Elihoang', icon: 'github' },
    { name: 'Facebook', url: 'https://www.facebook.com/', icon: 'facebook' },
    { name: 'Instagram', url: 'https://www.instagram.com/', icon: 'instagram' },
    { name: 'TikTok', url: 'https://www.tiktok.com/', icon: 'tiktok' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'linkedin' },
    { name: 'Email', url: 'mailto:duyhoanggl98@gmail.com', icon: 'mail' },
  ],

  aboutParagraphs: [
    'Chào bạn! Mình là Duy Hoàng — một chàng trai sinh ra và lớn lên ở phố núi Gia Lai, hiện đang sống và học tập tại TP. Hồ Chí Minh. Ngoài giờ ngồi trước màn hình code, bạn bè hay nhận xét mình là người hoạt bát, năng nổ và luôn mang lại năng lượng tích cực cho tập thể.',
    'Trong công việc cũng như cuộc sống, mình đặt chữ tín và sự chính trực lên hàng đầu. Đã nhận việc là làm đến nơi đến chốn, sẵn sàng lắng nghe, chia sẻ thẳng thắn và hết mình hỗ trợ đồng đội để cả nhóm cùng tiến bộ.',
  ],

  interests: [
    'Đọc sách & Viết truyện ngắn',
    'Vẽ tranh',
    'Âm nhạc',
    'Thể thao',
    'Khám phá công nghệ & xu hướng mới',
  ],

  stats: [
    { value: '3.63/4.0', label: 'GPA tại HUTECH' },
    { value: '24+', label: 'RESTful APIs (AgriLink)' },
    { value: 'Giải Nhất', label: 'My First Website 2024' },
    { value: '4 năm', label: 'Sinh viên Tiêu biểu' },
  ],

  techStack: [
    {
      category: 'Backend & Kiến trúc',
      items: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'Clean Architecture', 'Layered Architecture', 'RESTful API', 'OOP'],
    },
    {
      category: 'Frontend',
      items: ['Blazor', 'WPF', 'React', 'TailwindCSS', 'Shadcn UI', 'Ant Design'],
    },
    {
      category: 'Cơ sở dữ liệu & Cache',
      items: ['PostgreSQL', 'SQL Server', 'MongoDB (NoSQL)', 'Redis'],
    },
    {
      category: 'Công cụ & Khác',
      items: ['GitHub', 'Postman', 'Serilog', 'S3 Base', 'Cloudinary', 'AI Tools'],
    },
    {
      category: 'Kỹ năng mềm',
      items: ['Phân tích & giải quyết vấn đề', 'Làm việc nhóm', 'Giao tiếp rõ ràng', 'Thích nghi công nghệ mới'],
    },
  ],

  projects: [
    {
      slug: 'agrilink',
      title: 'AgriLink — Quản lý Nông trại Thông minh',
      type: 'Backend',
      period: '01/2026 — 03/2026 · Cá nhân (1 thành viên)',
      image: 'assets/project-agrilink.jpg',
      description:
        'Nền tảng quản lý nông nghiệp toàn diện xây dựng bằng ASP.NET Core theo Clean Architecture, hỗ trợ theo dõi mùa vụ, tính lương nhân công và tích hợp thanh toán MoMo.',
      highlights: [
        'Xây dựng 24+ RESTful APIs theo Clean Architecture, tách biệt nghiệp vụ rõ ràng.',
        'Xác thực JWT (Access & Refresh Token) và bảo mật mật khẩu với BCrypt.',
        'Tối ưu hiệu năng bằng Redis Caching (Cache-Aside) giảm tải cho PostgreSQL.',
        'Tích hợp thu thập giá nông sản, Weather API, Cloudinary, Blog/CMS & tính lương.',
      ],
      tech: ['C#', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Redis', 'React', 'Shadcn UI'],
      github: 'https://github.com/Elihoang/BE_AgriLink',
      demo: '',
    },
    {
      slug: 'question-bank',
      title: 'Website Ngân hàng Đề thi (Question Bank)',
      type: 'Full-stack',
      period: '07/2025 — 01/2026 · Nhóm 3 thành viên',
      image: 'assets/project-questionbank.jpg',
      description:
        'Hệ thống Ngân hàng Đề thi trực tuyến cho trường đại học, hỗ trợ nhập/xuất Word/PDF/.ezp có mã hóa, LaTeX, hình ảnh, âm thanh và tìm kiếm/lọc nhanh.',
      highlights: [
        'Xây dựng backend theo Layered Architecture với CRUD APIs cho đa dạng câu hỏi.',
        'Xác thực JWT, quản lý người dùng và nhập/xuất Excel kèm báo cáo.',
        'Nén và mã hóa dữ liệu đề thi sang định dạng tùy chỉnh .ezp.',
        'Phát triển giao diện Blazor UI, công cụ xử lý LaTeX và hình ảnh.',
      ],
      tech: ['C#', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Blazor', 'React', 'Ant Design'],
      github: 'https://github.com/sundayydev/be-question-bank',
      demo: '',
    },
    {
      slug: 'ui-cinema',
      title: 'UI Cinema — Giao diện Rạp Chiếu Phim',
      type: 'Frontend',
      period: 'Dự án GitHub · Elihoang',
      image: 'assets/project-cinema.jpg',
      description:
        'Ứng dụng giao diện rạp chiếu phim đa nền tảng xây dựng bằng Flutter (hỗ trợ Android, iOS, Web & Desktop), tập trung vào trải nghiệm duyệt phim và đặt vé.',
      highlights: [
        'Phát triển giao diện đa nền tảng với Flutter & Dart (lib/, android/, ios/, web/).',
        'Thiết kế màn hình danh sách phim, chi tiết suất chiếu và luồng chọn vé trực quan.',
      ],
      tech: ['Flutter', 'Dart', 'Mobile & Web UI'],
      github: 'https://github.com/Elihoang/ui_cinema',
      demo: '',
    },
    {
      slug: 'website-course-h3',
      title: 'Website Course H3 — Nền tảng Khóa học Trực tuyến',
      type: 'Frontend',
      period: 'Dự án Nhóm · GitHub',
      image: 'assets/project-course-h3.jpg',
      description:
        'Giao diện người dùng (Frontend) cho hệ thống quản lý và học tập khóa học trực tuyến, tích hợp kết nối thời gian thực với backend .NET qua SignalR.',
      highlights: [
        'Xây dựng SPA bằng React + Vite kết hợp TailwindCSS, Material UI và Radix/Shadcn UI.',
        'Tích hợp @microsoft/signalr để đồng bộ thông báo và tương tác thời gian thực.',
      ],
      tech: ['React', 'Vite', 'TailwindCSS', 'Material UI', 'Shadcn UI', 'SignalR'],
      github: 'https://github.com/sundayydev/website-course-h3',
      demo: '',
    },
    {
      slug: 'tuvidh',
      title: 'TuViDH — Ứng dụng Tử Vi',
      type: 'Khác',
      period: 'Dự án GitHub · Elihoang',
      image: 'assets/project-tuvidh.jpg',
      description:
        'Dự án cá nhân TuViDH được lưu trữ và phát triển trên GitHub của Lê Hữu Duy Hoàng.',
      highlights: [
        'Xây dựng và phát triển mã nguồn ứng dụng Tử Vi cá nhân.',
        'Quản lý phiên bản và mã nguồn công khai trên GitHub (@Elihoang).',
      ],
      tech: ['GitHub', 'Software Engineering'],
      github: 'https://github.com/Elihoang/TuViDH',
      demo: '',
    },
  ],

  experience: [
    {
      role: 'Kỹ thuật Phần mềm (Software Engineering)',
      company: 'Đại học Công nghệ TP.HCM (HUTECH)',
      period: '2022 — 2026',
      points: [
        'GPA tích lũy: 3.63 / 4.0.',
        'Danh hiệu Sinh viên Tiêu biểu các năm 2023, 2024, 2025, 2026.',
        'Tập trung chuyên sâu hệ sinh thái .NET, C#, thiết kế cơ sở dữ liệu và kiến trúc API.',
      ],
    },
    {
      role: 'Chứng chỉ chuyên môn & Kỹ năng',
      company: 'Chứng nhận đạt được',
      period: 'Chứng chỉ',
      points: [
        'Chứng chỉ Kỹ năng làm việc nhóm.',
        'Chứng chỉ Tiếng Anh trình độ B1.',
      ],
    },
    {
      role: 'Giải thưởng & Cuộc thi Học thuật / Tài năng',
      company: 'HUTECH & Hoạt động Phong trào',
      period: '2023 — 2024',
      points: [
        'Giải Nhất cuộc thi "My First Website" tại HUTECH (06/2024).',
        'Giải Nhì cuộc thi Tài năng Nổi bật.',
        'Tham gia các hoạt động, cuộc thi Hội họa & Mỹ thuật.',
        'Tham gia cuộc thi Toán IQ (IQ Math Competition) và HD Bank Competition (AWS) tại HUTECH (2023, 2024).',
      ],
    },
  ],

  hutechCertificates: [
    { title: 'Định hướng nghề nghiệp & Kỹ năng Chinh phục nhà tuyển dụng CNTT', date: '30/03/2026', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-01.png' },
    { title: 'Hội nghị tổng kết năm học 2024-2025 & kế hoạch 2025-2026', date: '02/12/2025', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-02.png' },
    { title: 'Hội thảo Ứng dụng GenAI hỗ trợ nghiên cứu khoa học', date: '12/06/2025', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-03.png' },
    { title: 'Hội thảo: Giải mã nghề Business Analyst trong kỷ nguyên AI', date: '04/06/2025', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-04.png' },
    { title: 'Vòng sơ loại Cuộc thi HDBank Hackathon 2024', date: '07/12/2024', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-05.png' },
    { title: 'Cuộc thi IQ Toán học', date: '23/06/2024', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-06.png' },
    { title: 'Cuộc thi MY FIRST WEBSITE 2024', date: '21/06/2024', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-07.png' },
    { title: 'Cuộc thi HUTECH’s Net Cracking Challenges 2024', date: '18/06/2024', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-08.png' },
    { title: 'Cuộc thi TƯ DUY LOGIC TOÁN HỌC', date: '09/06/2024', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-09.png' },
    { title: 'Lễ Tuyên dương Sinh viên Tiêu biểu HK1 2023-2024', date: '18/05/2024', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-10.png' },
    { title: 'Cuộc thi "Chào mừng Ngày Nhà giáo Việt Nam 20/11"', date: '20/11/2023', organizer: 'BCH Đoàn Hội', image: 'assets/certificates/cert-11.png' },
    { title: 'Cuộc thi "IQ TOÁN HỌC 2023"', date: '30/07/2023', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-12.png' },
    { title: 'Tập huấn cuộc thi "My first website 2023"', date: '15/07/2023', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-13.png' },
    { title: 'Ngày hội Tuyển dụng & Triển lãm CNTT "HUTECH IT OPEN DAY 2023"', date: '24/03/2023', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-14.png' },
    { title: 'Hội thảo "Định hướng nghề IT & Kỹ năng"', date: '12/11/2022', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-15.png' },
    { title: 'Ngày Hội "HUTECH IT WELCOME DAY"', date: '04/11/2022', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-16.png' },
    { title: 'Hội thảo "Định hướng nghề IT & Kỹ năng để thành công"', date: '04/11/2022', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-17.png' },
    { title: 'Hội thảo "Xu hướng Công nghệ 4.0 & Chuyển đổi số"', date: '18/10/2022', organizer: 'Khoa CNTT', image: 'assets/certificates/cert-18.png' },
  ],
};
