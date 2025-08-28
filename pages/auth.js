import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  async function signIn() {
    const { error } = await supabase.auth.signInWithOtp({ email });
    setMsg(error ? error.message : 'Check your email for the magic link.');
  }

  return (
    <div className="max-w-md mx-auto py-20 px-6">
      <h1 className="text-2xl font-bold mb-4">Login / Sign up</h1>
      <input className="w-full border rounded p-2 mb-3" placeholder="you@email.com"
        value={email} onChange={e=>setEmail(e.target.value)} />
      <button onClick={signIn} className="w-full bg-indigo-600 text-white py-2 rounded">Send link</button>
      {msg && <p className="mt-3 text-sm text-zinc-600">{msg}</p>}
    </div>
  );
}
