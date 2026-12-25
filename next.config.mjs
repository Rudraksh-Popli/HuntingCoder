/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    basePath: '/HuntingCoder',
    images: {
        unoptimized: true,
    },
    reactStrictMode: true,
    trailingSlash: true,
};

export default nextConfig;
