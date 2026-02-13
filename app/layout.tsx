import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nigerian Police Applicant AI Mock Examination Portal',
  description: 'AI mock exams, interview simulations, analytics, and referral earnings for Nigerian police applicants.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
