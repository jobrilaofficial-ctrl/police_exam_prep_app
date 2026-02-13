import { NextResponse } from 'next/server';
import { execSync } from 'node:child_process';

export async function POST() {
  execSync('node scripts/apply-migrations.js', { stdio: 'inherit' });
  return NextResponse.json({ ok: true, message: 'Migrations applied' });
}
