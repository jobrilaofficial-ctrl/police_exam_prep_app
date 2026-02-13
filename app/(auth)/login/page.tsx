import { GlowButton } from '../../components/glow-button';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <form className="glow-card w-full max-w-md p-8 space-y-4">
        <h1 className="text-2xl font-bold">Single Login</h1>
        <p className="text-sm text-slate-300">Sign in with Supabase Auth. Routing uses role field from profiles table.</p>
        <input placeholder="Email" className="w-full rounded-lg bg-slate-900 px-3 py-2" />
        <input placeholder="Password" type="password" className="w-full rounded-lg bg-slate-900 px-3 py-2" />
        <GlowButton label="Continue" className="w-full" />
      </form>
    </main>
  );
}
