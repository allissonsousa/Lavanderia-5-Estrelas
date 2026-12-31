/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // As fotos do site ficam em public/assets/fotos. O Unsplash gratuito segue liberado para novos posts;
    // plus.unsplash.com saiu porque é o acervo pago (Unsplash+).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
