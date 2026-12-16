export const regions = [
  { name: 'United States', short: 'US', slug: 'united-states', note: 'Explore the US market', count: 'Explore' },
  { name: 'Latin America', short: 'LATAM', slug: 'latin-america', note: 'Across Central & South America', count: 'Explore' },
  { name: 'Europe', short: 'EU', slug: 'europe', note: 'Explore European businesses', count: 'Explore' },
  { name: 'United Kingdom', short: 'UK', slug: 'united-kingdom', note: 'Explore the UK market', count: 'Explore' },
  { name: 'Australia & Oceania', short: 'AU', slug: 'australia-oceania', note: 'Across Australia and Oceania', count: 'Explore' },
  { name: 'Southeast Asia', short: 'SEA', slug: 'southeast-asia', note: 'Across Southeast Asia', count: 'Explore' },
  { name: 'Africa', short: 'AF', slug: 'africa', note: 'Explore African markets', count: 'Explore' }
];
export const categories = [
  { name: 'Research suppliers', description: 'Businesses supplying research-use materials', icon: '◈' },
  { name: 'Manufacturers', description: 'Peptide and biotechnology manufacturing', icon: '⌘' },
  { name: 'Distributors & wholesalers', description: 'Wholesale and distribution networks', icon: '↗' },
  { name: 'Biotechnology', description: 'Biotech and life-science companies', icon: '✳' },
  { name: 'Testing laboratories', description: 'Analytical testing and quality services', icon: '⌕' },
  { name: 'Research services', description: 'Specialist research and laboratory services', icon: '◎' }
];
export type Listing = { id:string; name:string; slug:string; description:string; country:string; region:string; category:string; website:string; logo_url?:string|null; verification_status?:string; sponsored?:boolean };
