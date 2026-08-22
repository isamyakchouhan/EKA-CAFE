/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * Allow the site to be opened from other devices on the same Wi-Fi during
   * `next dev` (e.g. http://192.168.1.3:3000 from a phone).
   * Without this, Next.js blocks cross-origin dev assets, so the page never
   * hydrates and the Book-a-Table modal + About/Gallery/Reviews/Contact
   * sections (which are revealed by JavaScript) stay broken/blank.
   * Add or remove your own local IPs / hostnames as needed.
   */
  allowedDevOrigins: ["192.168.1.3", "192.168.1.*", "*.local"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.unsplash.com" },
    ],
  },
};

export default nextConfig;