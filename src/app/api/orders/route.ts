import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';

const orderSchema = z.object({
  customerName: z.string().min(2, 'Name is required'),
  customerEmail: z.string().email('Valid email is required'),
  customerPhone: z.string().min(10, 'Valid phone number is required'),
  address: z.string().min(5, 'Delivery address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(6, 'Valid ZIP code is required'),
  paymentMethod: z.enum(['COD', 'UPI', 'CARD']),
  paymentStatus: z.enum(['PENDING', 'COMPLETED', 'FAILED']),
  items: z.array(z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    image: z.string(),
    size: z.string(),
    price: z.number(),
    quantity: z.number()
  })),
  totalAmount: z.number()
});

// GET: Fetch orders list (Admin Only)
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const orders = await db.order.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error('API orders GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

// POST: Create Customer Order
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = orderSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const { items, ...orderData } = result.data;

    const newOrder = await db.order.create({
      data: {
        ...orderData,
        itemsJson: JSON.stringify(items),
        orderStatus: 'PENDING'
      }
    });

    // Generate Items HTML Table for emails
    const itemsTableRows = items.map(item => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.name} (${item.size})</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price * item.quantity}</td>
      </tr>
    `).join('');

    // Send Customer Order Receipt
    await sendEmail({
      to: orderData.customerEmail,
      subject: `Vemula Foods - Order Confirmed! #${newOrder.id.slice(-6).toUpperCase()}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0; border-radius: 8px;">
          <h2 style="color: #2E7D32; text-align: center;">Order Confirmed!</h2>
          <p>Dear ${orderData.customerName},</p>
          <p>Thank you for shopping with <strong>Vemula Foods</strong>. Your order has been registered and is being processed for dispatch.</p>
          
          <h3 style="color: #D4A017; border-bottom: 1px solid #eee; padding-bottom: 8px;">Order Details</h3>
          <p><strong>Order ID:</strong> #${newOrder.id.toUpperCase()}<br/>
             <strong>Date:</strong> ${new Date().toLocaleDateString()}<br/>
             <strong>Payment Method:</strong> ${orderData.paymentMethod} (${orderData.paymentStatus})</p>

          <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 14px;">
            <thead>
              <tr style="background-color: #fcfcfc;">
                <th style="padding: 8px; border-bottom: 2px solid #eee; text-align: left;">Product</th>
                <th style="padding: 8px; border-bottom: 2px solid #eee; text-align: center;">Qty</th>
                <th style="padding: 8px; border-bottom: 2px solid #eee; text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsTableRows}
              <tr>
                <td colspan="2" style="padding: 8px; font-weight: bold; text-align: right;">Grand Total:</td>
                <td style="padding: 8px; font-weight: bold; text-align: right; color: #2E7D32;">₹${orderData.totalAmount}</td>
              </tr>
            </tbody>
          </table>

          <h3 style="color: #D4A017; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-top: 20px;">Shipping Address</h3>
          <p>${orderData.address},<br/>${orderData.city}, ${orderData.state} - ${orderData.zipCode}</p>

          <p style="font-size: 12px; color: #666; margin-top: 20px;">
            Our logistics dispatcher will coordinate a delivery tracking ID within 24 hours. For support, reach us at +91 63018 70343.
          </p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 11px; color: #999; text-align: center;">Vemula Foods © 2026. Pure Grains. Pure Trust.</p>
        </div>
      `
    });

    // Send Admin Notification
    await sendEmail({
      to: 'vigneshvemula93@gmail.com',
      subject: `[New Order] Received Order #${newOrder.id.slice(-6).toUpperCase()} - ₹${orderData.totalAmount}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0; border-radius: 8px;">
          <h2 style="color: #2E7D32;">New E-commerce Customer Order</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
            <tr><td style="padding: 6px 0; font-weight: bold; width: 140px;">Customer Name:</td><td>${orderData.customerName}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${orderData.customerEmail}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${orderData.customerPhone}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Shipping address:</td><td>${orderData.address}, ${orderData.city}, ${orderData.state} - ${orderData.zipCode}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Payment Method:</td><td>${orderData.paymentMethod}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Payment Status:</td><td>${orderData.paymentStatus}</td></tr>
          </table>

          <h3 style="color: #D4A017; border-bottom: 1px solid #eee; padding-bottom: 8px;">Ordered Items</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <thead>
              <tr style="background-color: #fcfcfc;">
                <th style="padding: 8px; border-bottom: 1px solid #eee; text-align: left;">Product</th>
                <th style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">Qty</th>
                <th style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsTableRows}
              <tr>
                <td colspan="2" style="padding: 8px; font-weight: bold; text-align: right;">Order Total:</td>
                <td style="padding: 8px; font-weight: bold; text-align: right; color: #2E7D32; font-size: 16px;">₹${orderData.totalAmount}</td>
              </tr>
            </tbody>
          </table>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 11px; color: #999; text-align: center;">Vemula Foods Admin Notification Portal</p>
        </div>
      `
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('API orders POST error:', error);
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 });
  }
}
