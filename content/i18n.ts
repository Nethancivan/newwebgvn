import { english, englishServices } from './en';
import { leadershipProfiles, type LeadershipProfile } from './leadership';
import { about, approach, approachSteps, company, contact, expertise, hero, navigation, partnersIntro, pillars, projects, seo, works, type Pillar, type Project } from './site';
import type { Locale } from './site-url';

const vi = {
  navigation, hero, about, expertise, works, approach, approachSteps, partnersIntro, contact, seo,
  pillars: pillars as readonly Pillar[],
  projects: projects as readonly Project[],
  leadership: { heading: 'Cùng một niềm tin. Những góc nhìn khác biệt.', profiles: leadershipProfiles as readonly LeadershipProfile[] },
  images: {
    hero: 'Người thực hành nghi lễ trong khăn phủ đỏ, nâng ba nén hương',
    about: 'Tượng mặc trang phục truyền thống bên ban thờ và lễ vật',
    'dan-choi-dan-ca': 'Các nghệ sĩ trên sân khấu Dân Chơi Dân Ca',
    'go-chau-thien-hoi': 'Người tham gia nghi lễ trong không gian thờ tự tại Gõ Chầu Thiên Hội',
    'art-aquarium': 'Các bể trưng bày phát sáng trong không gian triển lãm ART AQUARIUM',
    portrait: 'Chân dung',
    partners: {} as Record<string, string>,
  },
  labels: {
    skip: 'Chuyển đến nội dung', toTop: 'Về đầu trang', brandTop: 'GOVIETNAMEZE, đầu trang',
    mainNav: 'Điều hướng chính', footerNav: 'Điều hướng cuối trang', language: 'Ngôn ngữ',
    vietnamese: 'Tiếng Việt', english: 'Tiếng Anh',
    menu: { open: 'Mở menu', close: 'Đóng menu', title: 'Menu chính', nav: 'Điều hướng trên thiết bị di động', fallback: 'Điều hướng ↓' },
    scroll: 'Cuộn để khám phá', deliverables: 'Đầu ra tham khảo', viewProject: 'Xem dự án',
    pause: 'Tạm dừng dải logo', resume: 'Tiếp tục dải logo',
    email: 'Email', phone: 'Điện thoại', socials: 'Kết nối với GOVIETNAMEZE', socialOn: 'trên',
  },
  footer: {
    name: company.legalName, international: 'Tên quốc tế' as string | null,
    short: 'Tên viết tắt', tax: 'Mã số thuế', addressLabel: 'Địa chỉ', address: company.address,
    phone: company.phone, rights: 'All rights reserved.',
  },
};

export type Dictionary = typeof vi;

const en: Dictionary = {
  navigation: navigation.map((link, index) => ({ ...link, label: english.navigation[index] })),
  hero: {
    ...hero,
    eyebrow: english.hero.eyebrow,
    heading: english.hero.heading,
    description: english.hero.description,
    contactCta: { ...hero.contactCta, label: english.hero.contact },
    worksCta: { ...hero.worksCta, label: english.hero.works },
  },
  about: {
    ...english.about, eyebrow: about.eyebrow,
    vision: { ...english.about.vision, label: '' },
    mission: { ...english.about.mission, label: '' },
  },
  expertise: { ...expertise, ...english.expertise, cta: { ...expertise.cta, label: english.expertise.cta } },
  pillars: pillars.map((pillar) => ({
    ...pillar,
    title: pillar.titleEn,
    summary: english.pillarSummaries[pillar.id],
    services: pillar.services.map((service) => ({ ...service, ...englishServices[service.id] })),
  })),
  works: { ...works, ...english.works },
  projects: projects.map((project) => ({ ...project, ...english.projects[project.id] })),
  approach: { ...approach, ...english.approach },
  approachSteps: approachSteps.map((step, index) => ({ ...step, ...english.steps[index] })),
  leadership: {
    heading: english.leadership.heading,
    profiles: leadershipProfiles.map((profile, index) => ({ ...profile, quote: english.leadership.quotes[index] })),
  },
  partnersIntro: { ...partnersIntro, ...english.partners },
  contact: { ...contact, ...english.contact },
  seo: english.seo,
  images: {
    hero: 'Ritual practitioner under a red veil holding three incense sticks',
    about: 'Statue in traditional dress beside an altar and offerings',
    'dan-choi-dan-ca': 'Performers on stage at Dân Chơi Dân Ca',
    'go-chau-thien-hoi': 'Participants in a worship space during Gõ Chầu Thiên Hội',
    'art-aquarium': 'Illuminated display tanks inside the ART AQUARIUM exhibition',
    portrait: 'Portrait of',
    partners: {
      'hoi-di-san-van-hoa-viet-nam.webp': 'Vietnam Cultural Heritage Association',
      'bao-cuu-khai-tan.webp': 'Bảo cựu khai tân emblem',
      'silver-emblem.webp': 'Silver emblem on a black background',
      'nxb-khoa-hoc-cong-nghe-truyen-thong.webp': 'Science, Technology and Communication Publishing House',
      'cao-dang-du-lich-sai-gon.webp': 'Saigon Tourism College',
    },
  },
  labels: {
    skip: 'Skip to content', toTop: 'Back to top', brandTop: 'GOVIETNAMEZE, back to top',
    mainNav: 'Main navigation', footerNav: 'Footer navigation', language: 'Language',
    vietnamese: 'Vietnamese', english: 'English',
    menu: { open: 'Open menu', close: 'Close menu', title: 'Main menu', nav: 'Mobile navigation', fallback: 'Navigation ↓' },
    scroll: english.hero.scroll, deliverables: 'Example deliverables', viewProject: 'View project',
    pause: 'Pause partner logos', resume: 'Resume partner logos',
    email: 'Email', phone: 'Phone', socials: 'Connect with us', socialOn: 'on',
  },
  footer: {
    name: company.internationalName, international: null, short: 'Abbreviated name', tax: 'Tax Identification Number',
    addressLabel: 'Address', address: '2nd Floor, No. 02 Song Hanh Street, Binh Trung Ward, Ho Chi Minh City, Vietnam.',
    phone: '+84 356 437 530', rights: 'All rights reserved.',
  },
};

const dictionaries: Record<Locale, Dictionary> = { vi, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
