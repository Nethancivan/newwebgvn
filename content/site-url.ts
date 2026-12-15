export const siteUrl = new URL('https://www.govietnameze.vn/');

export const alternateHostnames = ['govietnameze.vn', 'newwebgvn.vercel.app'];

export const localePaths = { vi: '/', en: '/en' } as const;
export type Locale = keyof typeof localePaths;
