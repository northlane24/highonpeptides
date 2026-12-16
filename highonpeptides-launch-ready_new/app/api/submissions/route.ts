import {NextRequest,NextResponse} from 'next/server';
import {supabaseAdmin} from '@/lib/supabase';
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export async function POST(req:NextRequest){
  try{
    const raw=await req.text();
    if(raw.length>12000) return NextResponse.json({error:'Submission is too large.'},{status:413});
    const body=JSON.parse(raw) as Record<string,unknown>;
    const name=String(body.name||'').trim(),website=String(body.website||'').trim(),email=String(body.email||'').trim(),country=String(body.country||'').trim(),category=String(body.category||'').trim(),description=String(body.description||'').trim();
    if(!name||!website||!email||!country||!category||!description) return NextResponse.json({error:'Please complete all required fields.'},{status:400});
    if(name.length>160||website.length>500||email.length>254||country.length>100||category.length>100||description.length>500) return NextResponse.json({error:'One or more fields exceed the allowed length.'},{status:400});
    if(!emailPattern.test(email)) return NextResponse.json({error:'Enter a valid email address.'},{status:400});
    let parsed:URL;try{parsed=new URL(website.startsWith('http')?website:`https://${website}`)}catch{return NextResponse.json({error:'Enter a valid business website.'},{status:400})}
    if(!['http:','https:'].includes(parsed.protocol)) return NextResponse.json({error:'Enter a valid business website.'},{status:400});
    const db=supabaseAdmin();
    if(!db) return NextResponse.json({error:'Submissions are not open yet. Please contact the directory team.'},{status:503});
    const {error}=await db.from('listing_submissions').insert({business_name:name,website:parsed.toString(),contact_email:email,country,category,description,regions_served:Array.isArray(body.regions)?body.regions.filter((v:unknown)=>typeof v==='string').slice(0,20):[],contact_name:String(body.contactName||'').trim()||null,source:'website',status:'pending'});
    if(error){console.error('Submission insert failed',error);return NextResponse.json({error:'We could not submit your listing right now. Please try again later.'},{status:500});}
    return NextResponse.json({success:true});
  }catch{return NextResponse.json({error:'Invalid submission.'},{status:400})}
}
