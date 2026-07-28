import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';
import { sendEmail } from '@/lib/email';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone is required'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const messages = await db.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(messages);
  } catch (error) {
    console.error('API contacts GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch contact messages' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;

    const newMessage = await db.contactMessage.create({
      data: {
        ...data,
        status: 'UNREAD',
      },
    });

    // Send confirmation email
    await sendEmail({
      to: data.email,
      subject: `Vemula Foods - Contact Query: ${data.subject}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0; border-radius: 8px;">
          <h2 style="color: #2E7D32;">Hello ${data.name},</h2>
          <p>Thank you for reaching out to <strong>Vemula Foods</strong>. We have received your query regarding: <em>"${data.subject}"</em>.</p>
          <p>Our support team will review your request and get back to you within 24 hours.</p>
          
          <h3 style="color: #D4A017; border-bottom: 1px solid #eee; padding-bottom: 8px;">Your Message</h3>
          <blockquote style="margin: 15px 0; padding: 10px 15px; border-left: 4px solid #D4A017; background-color: #fcfcfc; color: #555; font-style: italic;">
            ${data.message}
          </blockquote>
          
          <p style="font-size: 13px; color: #666;">
            Have an urgent query? Feel free to reply directly to this mail, or reach our customer care desk at +91 63018 70343.
          </p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #999; text-align: center;">
            Vemula Foods © ${new Date().getFullYear()}. Pure Grains. Pure Trust.
          </p>
        </div>
      `,
    });

    // Send admin notification email
    await sendEmail({
      to: 'vigneshvemula93@gmail.com',
      subject: `[New Inquiry] Contact Form Submission from ${data.name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0; border-radius: 8px;">
          <h2 style="color: #2E7D32;">New Contact Query Received</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
            <tr><td style="padding: 6px 0; font-weight: bold; width: 120px;">Name:</td><td>${data.name}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${data.email}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${data.phone || 'Not provided'}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Subject:</td><td>${data.subject}</td></tr>
          </table>
          <h3 style="color: #D4A017; border-bottom: 1px solid #eee; padding-bottom: 8px;">Message Content</h3>
          <blockquote style="margin: 15px 0; padding: 10px 15px; border-left: 4px solid #D4A017; background-color: #fcfcfc; color: #555; font-style: italic;">
            ${data.message}
          </blockquote>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 11px; color: #999; text-align: center;">Vemula Foods Admin Notification Portal</p>
        </div>
      `,
    });

    return NextResponse.json(newMessage, { status: 201 });
  } catch (error) {
    console.error('API contacts POST error:', error);
    return NextResponse.json({ error: 'Failed to submit message' }, { status: 500 });
  }
}
