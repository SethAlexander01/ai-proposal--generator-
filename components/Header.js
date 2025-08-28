import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <div className="text-xl font-bold">AI Proposal Generator</div>
      <nav>
        <Link href="/dashboard" className="mr-4">Dashboard</Link>
        <Link href="/auth">Login / Sign Up</Link>
      </nav>
    </header>
  );
}
