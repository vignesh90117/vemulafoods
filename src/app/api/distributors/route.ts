import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';
import { sendEmail } from '@/lib/email';

const distributorSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  companyName: z.string().min(2, 'Company name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone is required'),
  state: z.string().min(1, 'State is required'),
  city: z.string().min(1, 'City is required'),
  investmentRange: z.string().min(1, 'Investment capacity is required'),
  experience: z.string().min(1, 'Experience is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const requests = await db.distributorRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(requests);
  } catch (error) {
    console.error('API distributors GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch distributor requests' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = distributorSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;

    const newRequest = await db.distributorRequest.create({
      data: {
        ...data,
        status: 'PENDING',
      },
    });

    // Send confirmation email
    await sendEmail({
      to: data.email,
      subject: 'Vemula Foods - Distributor Dealership Application Received',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0; border-radius: 8px;">
          <h2 style="color: #2E7D32;">Namaste ${data.name},</h2>
          <p>Thank you for applying to become an authorized <strong>Vemula Foods</strong> distributor.</p>
          <p>Your application has been logged in our sales registry. Our corporate distribution team will analyze the local market presence in your city and review the investment and experience details provided.</p>
          <p>We will schedule a discovery telephone conference with you within 2 to 3 business days.</p>
          
          <h3 style="color: #D4A017; border-bottom: 1px solid #eee; padding-bottom: 8px;">Onboarding Details</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 180px;">Company Entity:</td>
              <td>${data.companyName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Investment Capacity:</td>
              <td>${data.investmentRange}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">FMCG Experience:</td>
              <td>${data.experience}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold;">Target Market:</td>
              <td>${data.city}, ${data.state}</td>
            </tr>
          </table>
          
          <p style="margin-top: 20px; font-size: 13px; color: #666;">
            If you have any supporting documents (GST certificate, warehouse blueprints), you may keep them ready for the upcoming verification call.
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
      subject: `[New Inquiry] Distributor Application from ${data.name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0; border-radius: 8px;">
          <h2 style="color: #2E7D32;">New Area Distributor Application</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 6px 0; font-weight: bold; width: 180px;">Applicant Name:</td><td>${data.name}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${data.email}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${data.phone}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Company Name:</td><td>${data.companyName}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Investment Range:</td><td>${data.investmentRange}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">FMCG Experience:</td><td>${data.experience}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Target Territory:</td><td>${data.city}, ${data.state}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Additional Notes:</td><td>${data.message || 'None'}</td></tr>
          </table>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 11px; color: #999; text-align: center;">Vemula Foods Admin Notification Portal</p>
        </div>
      `,
    });

    return NextResponse.json(newRequest, { status: 201 });
  } catch (error) {
    console.error('API distributors POST error:', error);
    return NextResponse.json({ error: 'Failed to submit distributor application' }, { status: 500 });
  }
}
