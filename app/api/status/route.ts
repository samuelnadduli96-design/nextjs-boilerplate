import { NextResponse } from 'next/server';
import { getAccessToken, getTransactionStatus } from '@/lib/pesapal';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderTrackingId = searchParams.get('orderTrackingId');

    if (!orderTrackingId) {
      return NextResponse.json({ error: 'Missing orderTrackingId' }, { status: 400 });
    }

    const token = await getAccessToken();
    const statusResponse = await getTransactionStatus(token, orderTrackingId);

    return NextResponse.json(statusResponse);
  } catch (error) {
    console.error('Status check error:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
