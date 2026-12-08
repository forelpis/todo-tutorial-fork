/** @type {import('next').NextConfig} */
const nextConfig = {
  // dev 서버에 localhost가 아닌 IP 주소로 접속할 때 JS(하이드레이션·HMR)가 막히지 않도록 허용
  allowedDevOrigins: ["10.232.101.59"],
}

export default nextConfig
