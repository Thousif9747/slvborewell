import type {NextConfig} from 'next';
const config:NextConfig={experimental:{turbopackPluginRuntimeStrategy:'workerThreads'},async redirects(){return ['slvborewell.vercel.app','slvborewell.com'].map(host=>({source:'/:path*',has:[{type:'host' as const,value:host}],destination:'https://www.slvborewell.com/:path*',permanent:true}))}};
export default config;
