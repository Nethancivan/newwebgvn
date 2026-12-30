export const navigation = [
  { label: "Giới thiệu", href: "#about" },
  { label: "Dịch vụ", href: "#expertise" },
  { label: "Dự án", href: "#works" },
  { label: "Liên hệ", href: "#contact" },
];

export const hero = {
  eyebrow: "DI SẢN / CÔNG NGHỆ / SÁNG TẠO",
  heading: ["Văn hóa bắt đầu", "từ những điều", "ta nhìn thấy."],
  description:
    "GOVIETNAMEZE phát triển các giải pháp tư vấn văn hóa, truyền thông sáng tạo và công nghệ, kết nối giá trị di sản với công chúng đương đại.",
  worksCta: { label: "Khám phá dự án", href: "#works" },
  contactCta: { label: "Liên hệ hợp tác", href: "#contact" },
};

export const about = {
  eyebrow: "01 / ABOUT US",
  heading: "Di sản. Công nghệ. Sáng tạo.",
  description:
    "GOVIETNAMEZE hoạt động tại giao điểm giữa di sản, công nghệ và sáng tạo. Chúng tôi đồng hành cùng doanh nghiệp, tổ chức và cộng đồng trong việc nghiên cứu, diễn giải và phát triển những giá trị văn hóa thành nội dung, trải nghiệm và giải pháp truyền thông phù hợp với đời sống hôm nay.",
  statement:
    "Từ tư liệu thành câu chuyện. Từ câu chuyện thành trải nghiệm. Từ trải nghiệm thành kết nối.",
  vision: {
    label: "Vision",
    title: "Tầm nhìn",
    description: "Trở thành đơn vị truyền thông và sáng tạo văn hóa kết nối di sản Việt Nam với công chúng đương đại, góp phần xây dựng hệ sinh thái nơi di sản tiếp tục được kể lại, phát triển và sống trong đời sống hôm nay.",
  },
  mission: {
    label: "Mission",
    title: "Sứ mệnh",
    description: "Gìn giữ, diễn giải và phát triển giá trị di sản Việt Nam bằng nghiên cứu, công nghệ và sáng tạo; đồng hành cùng cộng đồng, doanh nghiệp và tổ chức để đưa văn hóa đến gần hơn với công chúng một cách có trách nhiệm.",
  },
};

export const expertise = {
  eyebrow: "02 / OUR EXPERTISE",
  heading: "Chúng tôi có thể làm gì cho bạn?",
  description:
    "Từ nghiên cứu và tư vấn đến sáng tạo, công nghệ và triển khai, GVN cung cấp giải pháp phù hợp với từng đề bài văn hóa.",
  cta: { label: "Trao đổi về nhu cầu của bạn", href: "#contact" },
};

type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string;
};

export type Pillar = {
  id: "heritage" | "technology" | "creativity";
  number: string;
  title: string;
  titleEn: string;
  summary: string;
  services: readonly Service[];
};

export const pillars = [
  {
    id: "heritage",
    number: "01",
    title: "Di sản",
    titleEn: "Heritage",
    summary: "Hiểu đúng giá trị văn hóa để phát triển dự án có trách nhiệm.",
    services: [
      {
        id: "truyen-thong-van-hoa",
        number: "01",
        title: "Truyền thông và quảng bá văn hóa",
        description:
          "Xây dựng chiến lược, thông điệp, nội dung và chiến dịch quảng bá cho dự án văn hóa, bảo tàng, thiết chế văn hóa và sự kiện cộng đồng.",
        deliverables:
          "Chiến lược truyền thông, kế hoạch chiến dịch, hệ thống thông điệp.",
      },
      {
        id: "phat-trien-du-an-van-hoa",
        number: "02",
        title: "Phát triển dự án văn hóa sáng tạo",
        description:
          "Tư vấn cấu trúc chương trình, mô hình hoạt động, định hướng nội dung và phương án triển khai cho dự án văn hóa, giáo dục cộng đồng và địa phương.",
        deliverables: "Đề án, concept chương trình, mô hình vận hành.",
      },
      {
        id: "nghien-cuu-van-hoa",
        number: "03",
        title: "Nghiên cứu văn hóa và công chúng",
        description:
          "Khảo sát bối cảnh, phân tích công chúng, hệ thống hóa tư liệu và xác định câu chuyện văn hóa phù hợp với mục tiêu truyền thông.",
        deliverables:
          "Hồ sơ chất liệu văn hóa, báo cáo nghiên cứu.",
      },
      {
        id: "ra-soat-phap-ly",
        number: "04",
        title: "Hỗ trợ rà soát pháp lý dự án di sản văn hóa",
        description:
          "Hỗ trợ rà soát quyền sử dụng tư liệu, hình ảnh, âm thanh, biểu tượng văn hóa, thỏa thuận với nghệ nhân và cộng đồng, nhận diện rủi ro pháp lý.",
        deliverables:
          "Danh mục quyền sử dụng, checklist rủi ro, đầu mối chuyên gia pháp lý khi cần.",
      },
    ],
  },
  {
    id: "technology",
    number: "02",
    title: "Công nghệ",
    titleEn: "Technology",
    summary: "Mở rộng khả năng tiếp cận và tương tác với di sản.",
    services: [
      {
        id: "phat-trien-nen-tang-so",
        number: "05",
        title: "Phát triển nền tảng số",
        description:
          "Tư vấn và xây dựng website, landing page, hệ thống đăng ký, thư viện số, bản đồ tương tác và nền tảng kết nối cộng đồng.",
        deliverables: "Website, thư viện số, hồ sơ nghệ nhân, hệ thống đăng ký.",
      },
      {
        id: "so-hoa-tu-lieu",
        number: "06",
        title: "Số hóa tư liệu và dữ liệu văn hóa",
        description:
          "Hệ thống hóa thông tin, tổ chức dữ liệu và xây dựng cấu trúc lưu trữ để tư liệu dễ truy cập, quản lý và phát triển lâu dài.",
        deliverables: "Cấu trúc dữ liệu, danh mục tư liệu, kho lưu trữ số.",
      },
      {
        id: "ung-dung-ai",
        number: "07",
        title: "Ứng dụng AI trong truyền thông văn hóa",
        description:
          "Tư vấn quy trình AI hỗ trợ nghiên cứu, sáng tạo nội dung, chatbot và công cụ tương tác phục vụ truyền thông, giáo dục văn hóa.",
        deliverables: "AI workflow, chatbot, công cụ hỗ trợ nội dung.",
      },
      {
        id: "trai-nghiem-tuong-tac",
        number: "08",
        title: "Trải nghiệm tương tác",
        description:
          "Thiết kế điểm chạm số giúp công chúng khám phá di sản thông qua giao diện, dữ liệu, hình ảnh, âm thanh và câu chuyện.",
        deliverables: "Bản mẫu tương tác, trải nghiệm số, giao diện diễn giải.",
      },
    ],
  },
  {
    id: "creativity",
    number: "03",
    title: "Sáng tạo",
    titleEn: "Creativity",
    summary: "Chuyển hóa chất liệu văn hóa thành nội dung và trải nghiệm đương đại.",
    services: [
      {
        id: "san-xuat-noi-dung",
        number: "09",
        title: "Sản xuất nội dung đa nền tảng",
        description:
          "Phát triển nội dung cho mạng xã hội, website, báo chí, video, documentary, ấn phẩm truyền thông và nội dung giáo dục.",
        deliverables: "Bài viết, video, bộ nội dung social, ấn phẩm.",
      },
      {
        id: "creative-art-direction",
        number: "10",
        title: "Creative Direction & Art Direction",
        description:
          "Xây dựng định hướng sáng tạo, hệ thống hình ảnh, key visual, concept truyền thông và ngôn ngữ thị giác cho dự án văn hóa.",
        deliverables: "Creative concept, moodboard, key visual, định hướng hình ảnh.",
      },
      {
        id: "to-chuc-su-kien",
        number: "11",
        title: "Tổ chức sự kiện và trải nghiệm văn hóa",
        description:
          "Thiết kế và vận hành workshop, triển lãm, talkshow, school tour, city tour, trình diễn và không gian trải nghiệm di sản.",
        deliverables: "Concept trải nghiệm, kịch bản, kế hoạch tổ chức và điều phối.",
      },
      {
        id: "chien-dich-van-hoa",
        number: "12",
        title: "Chiến dịch và sản phẩm văn hóa",
        description:
          "Phát triển chiến dịch, sản phẩm văn hóa, nội dung cộng đồng và hoạt động đồng sáng tạo để công chúng tham gia kể lại và lan tỏa di sản.",
        deliverables: "Campaign concept, sản phẩm truyền thông, mô hình đồng sáng tạo.",
      },
    ],
  },
] as const satisfies readonly Pillar[];

export type ServiceId = (typeof pillars)[number]['services'][number]['id'];

export const works = {
  eyebrow: "03 / SELECTED WORKS",
  heading: "Từ ý tưởng đến những giá trị hiện hữu.",
  description:
    "Khám phá các dự án GVN phát triển và đồng hành, từ nghiên cứu văn hóa đến truyền thông, sáng tạo và trải nghiệm.",
};

export type Project = {
  id: "dan-choi-dan-ca" | "go-chau-thien-hoi" | "art-aquarium";
  title: string;
  year: string;
  role: string;
  summary: string;
  published: boolean;
  url?: string;
};

export const projects: readonly Project[] = [
  {
    id: "dan-choi-dan-ca",
    title: "Dân Chơi Dân Ca",
    year: "2026",
    role: "Tư vấn văn hóa & điều phối chuyên môn",
    summary:
      "Đồng hành nghiên cứu chất liệu dân ca, kết nối chuyên gia, nghệ nhân và cộng đồng trong quá trình phát triển dự án.",
    published: true,
  },
  {
    id: "go-chau-thien-hoi",
    title: "Gõ Chầu Thiên Hội",
    year: "2025–2026",
    role: "Dự án truyền thông di sản",
    summary:
      "Kết nối công chúng trẻ với thực hành tín ngưỡng thờ Mẫu thông qua nội dung số, triển lãm và trải nghiệm văn hóa.",
    published: true,
  },
  {
    id: "art-aquarium",
    title: "ART AQUARIUM — NƯỚC NON NGÀN DẶM",
    year: "2026",
    role: "Tham vấn văn hóa & di sản",
    summary:
      "Tham vấn nội dung văn hóa, định hướng diễn giải di sản và đề xuất giải pháp trải nghiệm, góp phần kết nối giá trị văn hóa Việt Nam với nghệ thuật trình chiếu đương đại.",
    published: true,
  },
];

export const approach = {
  eyebrow: "04 / OUR APPROACH",
  heading: "Từ hiểu đúng đến làm hiệu quả.",
  description:
    "Chúng tôi đồng hành theo hành trình của dự án, từ nghiên cứu đến triển khai và đánh giá.",
};

export const approachSteps = [
  {
    number: "01",
    title: "Nghiên cứu",
    titleEn: "Research",
    description:
      "Tìm hiểu bối cảnh, công chúng và chất liệu văn hóa; xác định vấn đề cần giải quyết.",
  },
  {
    number: "02",
    title: "Chiến lược & sáng tạo",
    titleEn: "Strategy & Create",
    description:
      "Xây dựng giải pháp, phát triển câu chuyện và định hướng thể hiện phù hợp.",
  },
  {
    number: "03",
    title: "Triển khai & đánh giá",
    titleEn: "Deliver",
    description:
      "Phối hợp sản xuất, truyền thông, tổ chức trải nghiệm và đánh giá kết quả theo mục tiêu.",
  },
];

export const partnersIntro = {
  eyebrow: "06 / CLIENTS & PARTNERS",
  heading: "Kết nối chuyên môn. Cùng tạo giá trị.",
  description:
    "GVN kết nối nhà nghiên cứu, chuyên gia, nghệ nhân, cộng đồng thực hành và các đối tác sáng tạo để xây dựng giải pháp phù hợp với từng dự án.",
  logoHeading: "Khách hàng & đối tác",
};

export const contact = {
  eyebrow: "07 / CONTACT",
  heading: "Hãy cùng tạo nên những dự án có giá trị.",
  description:
    "Bạn đang phát triển một dự án văn hóa, tìm kiếm chất liệu sáng tạo hay cần một đối tác triển khai? Hãy chia sẻ đề bài của bạn với GVN.",
};

export const socialLinks = [
  { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/govietnameze' },
  { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/govietnameze/' },
  { id: 'threads', name: 'Threads', href: 'https://www.threads.com/@govietnameze' },
];

const postalAddress = {
  streetAddress: 'Tầng 2, số 02 Song Hành, Phường Bình Trưng',
  addressLocality: 'Thành phố Hồ Chí Minh',
  addressCountry: 'VN',
};

export const company = {
  name: "GOVIETNAMEZE",
  alternateName: 'GVN',
  legalName: "CÔNG TY TNHH TRUYỀN THÔNG VÀ QUẢNG BÁ VĂN HÓA GOVIETNAMEZE",
  internationalName: "GOVIETNAMEZE CULTURAL MEDIA AND PROMOTION COMPANY LIMITED",
  shortName: "GOVIETNAMEZE CO., LTD",
  taxCode: "0319327338",
  address: `${postalAddress.streetAddress}, ${postalAddress.addressLocality}, Việt Nam.`,
  postalAddress,
  email: "contact@govietnameze.vn",
  phone: "0356437530",
  phoneInternational: "+84356437530",
};

export const seo = {
  language: 'vi',
  locale: 'vi_VN',
  title: 'GOVIETNAMEZE | Tư vấn văn hóa & Truyền thông sáng tạo',
  description: 'GOVIETNAMEZE cung cấp giải pháp tư vấn văn hóa, chiến lược truyền thông, phát triển dự án di sản, sản xuất nội dung và ứng dụng công nghệ sáng tạo.',
  openGraphTitle: 'GOVIETNAMEZE — Di sản. Công nghệ. Sáng tạo.',
  socialDescription: 'Kết nối giá trị di sản với công chúng đương đại thông qua nghiên cứu, chiến lược, sáng tạo và công nghệ.',
};
