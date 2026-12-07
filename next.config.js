/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['avatars.githubusercontent.com', 'avatar.vercel.sh', '0.gravatar.com',
    '1.gravatar.com',
    '2.gravatar.com',
    'secure.gravatar.com',
    'www.jobrapide.org',]
  },
  serverExternalPackages: ['@tremor/react']
};

module.exports = nextConfig;
