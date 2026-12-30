export const brandLogo = {
  src: '/assets/brand/gvn-logo.webp',
  width: 1160,
  height: 541,
};

export type EditorialMedia = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
};

const media = (name: string, small: number, large: number, height: number, alt: string): EditorialMedia => ({
  src: `/assets/projects/${name}-${large}.webp`,
  srcSet: `/assets/projects/${name}-${small}.webp ${small}w, /assets/projects/${name}-${large}.webp ${large}w`,
  width: large,
  height,
  alt,
});

const heroAsset = '/assets/brand/a0e944dd-2229-40ad-9067-57f5324cfa26';
export const heroMedia = {
  src: `${heroAsset}.webp`,
  srcSet: `${heroAsset}-480.webp 480w, ${heroAsset}-640.webp 640w, ${heroAsset}.webp 1024w`,
  sizes: '(max-width: 767px) clamp(226px, 65vw, 364px), clamp(278px, 37.27vw, 520px)',
  width: 1024,
  height: 1536,
  alt: 'Người thực hành nghi lễ trong khăn phủ đỏ, nâng ba nén hương',
};
export const aboutMedia = media('about', 660, 1320, 880, 'Tượng mặc trang phục truyền thống bên ban thờ và lễ vật');

export const projectMedia = {
  'dan-choi-dan-ca': media('dan-choi-dan-ca', 680, 1350, 900, 'Các nghệ sĩ trên sân khấu Dân Chơi Dân Ca'),
  'go-chau-thien-hoi': media('go-chau-thien-hoi', 680, 1360, 904, 'Người tham gia nghi lễ trong không gian thờ tự tại Gõ Chầu Thiên Hội'),
  'art-aquarium': media('art-aquarium', 680, 1360, 850, 'Các bể trưng bày phát sáng trong không gian triển lãm ART AQUARIUM'),
};

const socialImageSize = { width: 1200, height: 630, type: 'image/jpeg' };
export const socialImages = {
  vi: {
    ...socialImageSize,
    path: '/og-image-vi-v42.jpg',
    alt: 'GOVIETNAMEZE — Văn hóa bắt đầu từ những điều ta nhìn thấy.',
  },
  en: {
    ...socialImageSize,
    path: '/og-image-en-v42.jpg',
    alt: 'GOVIETNAMEZE — Culture begins with what we see.',
  },
};
