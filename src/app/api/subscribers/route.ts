import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const subscriberSchema = z.object({
  email: z.string().email('Valid email is required'),
});

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const subscribers = await db.subscriber.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(subscribers);
  } catch (error) {
    console.error('API subscribers GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = subscriberSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors.email?.[0] || 'Invalid email' }, { status: 400 });
    }

    const { email } = result.data;

    // Check if already subscribed
    const existing = await db.subscriber.findUnique({
      where: { email },
    });

    if (existing) {
      if (existing.active) {
        return NextResponse.json({ error: 'This email is already subscribed' }, { status: 400 });
      } else {
        // Reactivate subscription
        const updated = await db.subscriber.update({
          where: { email },
          data: { active: true },
        });
        return NextResponse.json(updated);
      }
    }

    const newSubscriber = await db.subscriber.create({
      data: {
        email,
        active: true,
      },
    });

    return NextResponse.json(newSubscriber, { status: 201 });
  } catch (error) {
    console.error('API subscribers POST error:', error);
    return NextResponse.json({ error: 'Failed to register subscriber' }, { status: 500 });
  }
}
