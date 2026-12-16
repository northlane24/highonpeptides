import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
export const dynamic='force-dynamic';
export async function GET(){
  const db=supabaseAdmin();
  if(!db) return NextResponse.json({listings:[],source:'empty'});
  const {data,error}=await db.from('businesses').select('id,name,slug,description,country,region,category,website,logo_url,verification_status,sponsored').eq('status','published').order('sponsored',{ascending:false}).order('name');
  if(error) return NextResponse.json({error:'Unable to load listings.'},{status:500});
  return NextResponse.json({listings:data||[]});
}
