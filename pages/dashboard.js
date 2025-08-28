import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import Link from 'next/link';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [plan, setPlan] = useState('free');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user;
      setUser(u || null);
      if (!u) return;

      // ensure profile exists
      await fetch('/api/profile-init', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ id: u.id, email: u.email }) });

      // load plan + recent proposals
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // load plan from DB
      const { data: profile } = await fetch('/api/profile-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: u.id })
      }).then(r=>r.json());
      setPlan(profile?.plan || 'free');

      const { data: proposals } = await fetch('/api/proposals-list', {
        method: 'POST', headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ id: u.id })
      }).then(r=>r.json());
      setHistory(proposals || []);
    });
  }, []);

  async function generate() {
    if (!user) return;
    setLoading(true);
    setOutput('');
    const r = await fetch('/api/generate', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ userId: user.id, input })
    });
    const data = await r.json();
    if (r.ok) {
      setOutput(data.output);
      // prepend to history
      setHistory(prev => [{ input, output: data.output, created_at: new Date().toISOString() }, ...prev]);
    } else {
      setOutput(data.error || 'Error');
    }
    setLoading(false);
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="text-sm">
          Plan: <span className="font-medium">{plan}</span>{' '}
          {plan === 'free' && (
            <Link href="/pricing" className="ml-3 px-3 py-1 bg-indigo-600 text-white rounded">
              Upgrade
            </Link>
          )}
        </div>
      </div>

      {!user ? (
        <p>Not logged in. <a href="/auth" className="text-indigo-600 underline">Login</a></p>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow p-6 mb-8">
            <label className="block font-medium mb-2">Paste job description / client brief</label>
            <textarea value={input} onChange={e=>setInput(e.target.value)}
              rows={8} className="w-full border rounded p-3 mb-4" placeholder="Paste job post here..." />
            <button onClick={generate} disabled={loading}
              className="px-5 py-2 bg-indigo-600 text-white rounded disabled:opacity-50">
              {loading ? 'Generating…' : 'Generate Proposal'}
            </button>
          </div>

          {output && (
            <div className="bg-white rounded-xl shadow p-6 mb-8">
              <h2 className="font-bold mb-2">Generated Proposal</h2>
              <pre className="whitespace-pre-wrap text-sm">{output}</pre>
            </div>
          )}

          <div>
            <h2 className="font-bold mb-3">History</h2>
            <div className="space-y-3">
              {history.map((p, i) => (
                <div key={i} className="bg-white rounded-xl shadow p-4">
                  <div className="text-xs text-zinc-500 mb-2">{new Date(p.created_at).toLocaleString()}</div>
                  <div className="text-sm font-medium mb-1">Input</div>
                  <pre className="text-sm whitespace-pre-wrap mb-2">{p.input}</pre>
                  <div className="text-sm font-medium mb-1">Output</div>
                  <pre className="text-sm whitespace-pre-wrap">{p.output}</pre>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
