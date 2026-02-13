const cards = [
  'Mock Exams',
  'Interview Simulator',
  'Analytics',
  'Referral Earnings',
  'Wallet',
  'Withdraw Earnings',
  'Upgrade Plan'
];

export default function CandidateDashboard() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold">Candidate Dashboard</h1>
      <section className="grid md:grid-cols-3 gap-4">
        {cards.map((card) => (
          <article key={card} className="glow-card p-5">{card}</article>
        ))}
      </section>
      <section className="glow-card p-6 grid md:grid-cols-3 gap-4">
        <div><p className="text-slate-300">Available Balance</p><p className="text-2xl font-bold">₦0</p></div>
        <div><p className="text-slate-300">Pending Commission</p><p className="text-2xl font-bold">₦0</p></div>
        <div><p className="text-slate-300">Withdrawal History</p><p className="text-sm">No payouts yet.</p></div>
      </section>
    </main>
  );
}
