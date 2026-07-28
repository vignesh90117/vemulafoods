import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';

const updateStatusSchema = z.object({
  orderStatus: z.enum(['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED']).optional(),
  paymentStatus: z.enum(['PENDING', 'COMPLETED', 'FAILED']).optional()
});

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const result = updateStatusSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const existing = await db.order.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const updatedOrder = await db.order.update({
      where: { id },
      data: result.data
    });

    // If orderStatus was updated, notify customer via email
    if (result.data.orderStatus && result.data.orderStatus !== existing.orderStatus) {
      let statusDesc = '';
      if (result.data.orderStatus === 'PROCESSING') statusDesc = 'is now being milled and packed';
      if (result.data.orderStatus === 'SHIPPED') statusDesc = 'has been handed over to cargo dispatch and is on its way';
      if (result.data.orderStatus === 'DELIVERED') statusDesc = 'has been successfully delivered to your location';

      await sendEmail({
        to: existing.customerEmail,
        subject: `Vemula Foods - Order Status Update: ${result.data.orderStatus}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: #2E7D32;">Order Status Update</h2>
            <p>Dear ${existing.customerName},</p>
            <p>We want to inform you that your order <strong>#${existing.id.toUpperCase()}</strong> ${statusDesc}.</p>
            
            <div style="background-color: #fcfcfc; border-left: 4px solid #D4A017; padding: 12px; font-size: 14px; margin: 15px 0;">
              <strong>New Status:</strong> ${result.data.orderStatus}<br/>
              <strong>Total Amount:</strong> ₹${existing.totalAmount}
            </div>

            <p style="font-size: 12px; color: #666; margin-top: 20px;">
              For any help, reply directly to this mail or contact customer service at +91 63018 70343.
            </p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size: 11px; color: #999; text-align: center;">Vemula Foods © 2026. Pure Grains. Pure Trust.</p>
          </div>
        `
      });
    }

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error('API order status PUT error:', error);
    return NextResponse.json({ error: 'Failed to update order status' }, { status: 500 });
  }
}
