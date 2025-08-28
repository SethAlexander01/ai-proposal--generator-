import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Pricing() {
  const [user, setUser] = useState(null);

  useEffect(() => { supabase.auth.getSession().then(({data}) => setUser(data.session?.user || null)); }, []);

  async function upgrade() {
    if (!user) return (window.location.href = '/auth');
    const r = await fetch('/api/checkout', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ userId: user.id, email: user.email })
    });
    const { url } = await r.json();
    window.location.href = url;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold mb-2">Pro Plan</h1>
        <p className="text-zinc-600 mb-6">$39/month — unlimited proposals.</p>
        <ul className="text-zinc-700 space-y-2 mb-6">
          <li>✔ Unlimited generations</li>
          <li>✔ Priority support</li>
          <li>✔ Save & export history</li>
        </ul>
        <button onClick={upgrade} className="w-full bg-indigo-600 text-white py-3 rounded-xl">Upgrade</button>
      </div>
    </div>
  );
}
