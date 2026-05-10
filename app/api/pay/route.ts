import { NextResponse } from 'next/server';
import { getAccessToken, submitOrder } from '@/lib/pesapal';

export async function POST(request: Request) {
  try {
    const { amount, email, firstName, lastName } = await request.json();

    if (!amount || isNaN(amount) || amount <= 0) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    const token = await getAccessToken();

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const callbackUrl = `${baseUrl}/callback`;
    const ipnId = process.env.PESAPAL_IPN_ID;

    if (!ipnId) {
      throw new Error('PESAPAL_IPN_ID is not configured');
    }

    const orderRequest = {
      id: `ORDER-${Date.now()}`,
      currency: 'KES',
      amount: parseFloat(amount),
      description: 'Support the Creator',
      callback_url: callbackUrl,
      notification_id: ipnId,
      billing_address: {
        email_address: email || 'test@example.com',
        first_name: firstName || 'Guest',
        last_name: lastName || 'User',
      },
    };

    const orderResponse = await submitOrder(token, orderRequest);

    return NextResponse.json({ redirect_url: orderResponse.redirect_url });
  } catch (error) {
    console.error('Payment initiation error:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
