import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { env } from '../../../lib/env';
import { supabaseAdmin } from '../../../lib/supabase';

export async function POST(request: NextRequest) {
  const payload = await request.text();
  const signature = request.headers.get('x-paystack-signature') || '';
  const expected = crypto.createHmac('sha512', env.PAYSTACK_WEBHOOK_SECRET).update(payload).digest('hex');

  if (signature !== expected) {
    return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(payload) as { event: string; data: { reference: string; amount: number; customer: { email: string } } };

  if (event.event === 'charge.success') {
    await supabaseAdmin.from('payments').insert({
      provider: 'paystack',
      status: 'success',
      amount: event.data.amount / 100,
      reference: event.data.reference,
      metadata: event.data
    });
    await supabaseAdmin.rpc('distribute_commission_for_payment', { payment_reference: event.data.reference });
  }

  return NextResponse.json({ ok: true });
}
