import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#17251f', forest:'#163b2d', moss:'#315d48', lime:'#c9f36a', paper:'#f7f8f3', muted:'#718078' }, fontFamily: { sans:['Inter','ui-sans-serif','system-ui','sans-serif'], display:['Georgia','serif'] }, boxShadow:{ soft:'0 18px 60px rgba(22,59,45,.08)' } } }, plugins: [] };
export default config;
