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

export const heroMedia = media('hero', 640, 1080, 1620, 'Người thực hành nghi lễ hầu đồng trong trang phục thêu trên nền tối');
export const aboutMedia = media('about', 660, 1320, 880, 'Tượng mặc trang phục truyền thống bên ban thờ và lễ vật');

export const projectMedia = {
  'dan-choi-dan-ca': media('dan-choi-dan-ca', 680, 1350, 900, 'Các nghệ sĩ trên sân khấu Dân Chơi Dân Ca'),
  'go-chau-thien-hoi': media('go-chau-thien-hoi', 680, 1360, 904, 'Người tham gia nghi lễ trong không gian thờ tự tại Gõ Chầu Thiên Hội'),
};

export const socialImage = '/assets/brand/og-govietnameze.jpg';
