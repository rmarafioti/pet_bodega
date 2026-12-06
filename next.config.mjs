// Next.js config. next/image may load remote images only from this site's own Cloudinary folder,
// pet_bodega, never from all of res.cloudinary.com.

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // This site's own images (src/app/_data/photos.js).
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dzpne110u/image/upload/**/pet_bodega/**",
      },
    ],
  },
};

export default nextConfig;
