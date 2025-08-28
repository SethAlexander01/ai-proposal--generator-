export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-bold">AI Proposal Generator</h1>
        <nav className="space-x-6">
          <a href="#features" className="hover:underline">Features</a>
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center text-center justify-center flex-1 px-6 py-16 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight max-w-3xl">
          Generate Professional Proposals <span className="text-yellow-300">In Seconds</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg/relaxed text-white/90">
          Stop wasting hours formatting proposals. Let AI create polished, client-ready proposals instantly.
        </p>
        <div className="mt-8 flex gap-4">
          <a
            href="#pricing"
            className="px-6 py-3 bg-yellow-400 text-indigo-900 font-semibold rounded-xl shadow-lg hover:bg-yellow-300 transition"
          >
            Get Started
          </a>
          <a
            href="#features"
            className="px-6 py-3 border border-white/70 rounded-xl font-medium hover:bg-white/10 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white text-zinc-900 py-20 px-6">
        <h3 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-8 rounded-2xl shadow-sm ring-1 ring-zinc-200 bg-white">
            <h4 className="text-xl font-bold mb-3">AI-Powered</h4>
            <p className="text-zinc-700">Automatically generate polished proposals that impress clients.</p>
          </div>
          <div className="p-8 rounded-2xl shadow-sm ring-1 ring-zinc-200 bg-white">
            <h4 className="text-xl font-bold mb-3">Customizable</h4>
            <p className="text-zinc-700">Edit templates to match your brand and client needs instantly.</p>
          </div>
          <div className="p-8 rounded-2xl shadow-sm ring-1 ring-zinc-200 bg-white">
            <h4 className="text-xl font-bold mb-3">Fast & Secure</h4>
            <p className="text-zinc-700">Export to PDF or share online with complete data privacy.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 text-center bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white">
        <h3 className="text-4xl font-bold mb-8">Simple Pricing</h3>
        <div className="max-w-md mx-auto p-10 rounded-2xl bg-white text-zinc-900 shadow-xl">
          <h4 className="text-2xl font-bold mb-4">Pro Plan</h4>
          <p className="text-5xl font-extrabold mb-6">$30<span className="text-xl font-normal">/month</span></p>
          <ul className="space-y-3 text-zinc-700 mb-6 text-left">
            <li>✔ Unlimited Proposals</li>
            <li>✔ Custom Branding</li>
            <li>✔ Priority Support</li>
          </ul>
          <a
            href="#"
            className="block w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-500 transition"
          >
            Upgrade Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-8 text-center text-zinc-600">
        <p>© {new Date().getFullYear()} AI Proposal Generator. All rights reserved.</p>
      </footer>
    </div>
  );
}
