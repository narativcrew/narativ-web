/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'static.wixstatic.com' },
            { protocol: 'https', hostname: 'images.prismic.io' },
        ],
    },
};

module.exports = nextConfig;
