import type { NextConfig } from 'next';
import { alternateHostnames, siteUrl } from './content/site-url';

const config: NextConfig = {
  async redirects() {
    return alternateHostnames.map((hostname) => ({
      source: '/:path*',
      has: [{ type: 'host', value: hostname.replaceAll('.', '\\.') }],
      destination: `${siteUrl.href}:path*`,
      permanent: true,
    }));
  },
};

export default config;
