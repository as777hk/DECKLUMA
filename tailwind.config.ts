import type { Config } from "tailwindcss";
const config: Config = { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],theme:{extend:{colors:{ink:"#171717",ivory:"#F5F2EC",sand:"#C5A77B"}}},plugins:[] };
export default config;
