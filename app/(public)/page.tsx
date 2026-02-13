import Link from 'next/link';
import { CountdownBanner } from '../components/countdown-banner';
import { GlowButton } from '../components/glow-button';

const tiers = [
  { name: 'Free', price: '₦0', detail: '10 daily questions' },
  { name: 'Basic', price: '₦2,500', detail: 'Unlimited mock exams' },
  { name: 'Premium', price: '₦6,000', detail: 'Exams + interview AI + earnings boost' }
];

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 space-y-10">
      <section className="text-center space-y-5">
        <p className="inline-block rounded-full border border-electric/60 px-4 py-1 animate-pulseSlow">🔥 2026 Recruitment Prep Special</p>
        <h1 className="text-4xl md:text-6xl font-bold">Pass the Nigerian Police Exam on Your First Attempt.</h1>
        <p className="text-lg text-slate-300">AI-powered mock exams, interview simulations, and now — earn while preparing.</p>
        <Link href="/login"><GlowButton label="Start Free Practice Now" /></Link>
      </section>

      <CountdownBanner />

      <section className="grid md:grid-cols-4 gap-4">
        {['Smart AI Mock Exams', 'AI Interviewer', 'Performance Tracking', 'Referral Earnings'].map((item) => (
          <article key={item} className="glow-card p-5 text-center">{item}</article>
        ))}
      </section>

      <section className="glow-card p-6 text-center">
        <h2 className="text-2xl font-bold">💸 Earn 30% Commission From Every Referral — And Earn From Their Referrals Too!</h2>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <article key={tier.name} className="glow-card p-6 hover:scale-[1.02] transition-transform">
            <p className="text-electric font-semibold">{tier.name}</p>
            <h3 className="text-3xl font-bold">{tier.price}</h3>
            <p className="text-slate-300 mb-4">{tier.detail}</p>
            <GlowButton label="Choose Plan" className="w-full" />
          </article>
        ))}
      </section>
    </main>
  );
}
