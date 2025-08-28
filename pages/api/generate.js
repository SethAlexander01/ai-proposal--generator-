import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { userId, input } = req.body;
  if (!userId || !input) return res.status(400).json({ error: 'Missing userId or input' });

  // fetch user plan
  const { data: profile } = await supabaseAdmin
    .from('profiles').select('plan').eq('id', userId).single();
  const plan = profile?.plan || 'free';

  // simple free tier limit (5/day). You can also store counts by date.
  if (plan === 'free') {
    const today = new Date().toISOString().slice(0,10);
    const { data: todayRows } = await supabaseAdmin
      .from('proposals')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .gte('created_at', today);
    if ((todayRows?.length ?? 0) >= 5) {
      return res.status(402).json({ error: 'Daily limit reached. Upgrade for unlimited.' });
    }
  }

  // prompt engineering (short, persuasive, tailored)
  const system = `You are a world-class freelance proposal writer. 
Write concise, persuasive proposals that mirror the client's language, include 3-5 bullet points of deliverables, 
a short timeline, and a confident close with a CTA.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: `Job details:\n${input}\n\nWrite the proposal.` }
      ],
      temperature: 0.6,
      max_tokens: 600
    });

    const text = completion.choices?.[0]?.message?.content?.trim() || 'No output';

    // store proposal
    await supabaseAdmin.from('proposals').insert({ user_id: userId, input, output: text });

    res.status(200).json({ output: text, plan });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Generation failed' });
  }
}
