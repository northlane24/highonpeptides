import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer } from '@/components/brand';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'https://highonpeptides.com'),title:{default:'HighOnPeptides — The Global Peptide Business Directory',template:'%s | HighOnPeptides'},description:'Discover peptide businesses, manufacturers, research suppliers and specialist services across global markets.',openGraph:{title:'HighOnPeptides — The Global Peptide Business Directory',description:'A clearer way to explore the global peptide business landscape.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}
