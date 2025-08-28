import { createClient } from '@supabase/supabase-js';
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export default async function handler(req, res) {
  const { id } = req.body || {};
  const { data } = await db.from('proposals').select('input,output,created_at').eq('user_id', id).order('created_at', { ascending: false }).limit(20);
  res.json({ data });
}
