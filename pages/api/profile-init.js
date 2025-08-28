import { createClient } from '@supabase/supabase-js';
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export default async function handler(req, res) {
  const { id, email } = req.body || {};
  if (!id) return res.status(400).json({ ok: false });
  const { data } = await db.from('profiles').select('id').eq('id', id).single();
  if (!data) await db.from('profiles').insert({ id, email, plan: 'free' });
  res.json({ ok: true });
}
