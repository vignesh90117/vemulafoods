import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';
import { sendEmail } from '@/lib/email';

const updateStatusSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['dealer', 'distributor']),
  status: z.enum(['APPROVED', 'REJECTED']),
});

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = updateStatusSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const { id, type, status } = result.data;
    let updatedRecord: any = null;

    if (type === 'dealer') {
      const existing = await db.dealerRequest.findUnique({ where: { id } });
      if (!existing) return NextResponse.json({ error: 'Dealer request not found' }, { status: 404 });
      
      updatedRecord = await db.dealerRequest.update({
        where: { id },
        data: { status },
      });

      // Send status update email notification
      await sendEmail({
        to: existing.email,
        subject: `Vemula Foods - Dealership Onboarding Update: ${status}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: ${status === 'APPROVED' ? '#2E7D32' : '#c62828'};">
              Partnership Request: ${status === 'APPROVED' ? 'Approved' : 'Deferred'}
            </h2>
            <p>Dear ${existing.name},</p>
            <p>Your dealership onboarding request for <strong>${existing.companyName}</strong> has been marked as <strong>${status}</strong> by our area sales administration.</p>
            
            ${status === 'APPROVED' 
              ? `<p style="background-color: #f1f8e9; border-left: 4px solid #2E7D32; padding: 12px; font-size: 14px; font-weight: bold; color: #2E7D32;">
                  Congratulations! Our logistics coordinator will call you within 24 hours to set up your retailer account details and coordinate first delivery cargo.
                 </p>` 
              : `<p style="background-color: #ffebee; border-left: 4px solid #c62828; padding: 12px; font-size: 14px; color: #c62828;">
                  Thank you for your interest. Unfortunately, we currently have full distributor coverage in your city territory. We have saved your credentials for future zoning expansions.
                 </p>`
            }
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size: 12px; color: #999; text-align: center;">
              Vemula Foods © ${new Date().getFullYear()}. Pure Grains. Pure Trust.
            </p>
          </div>
        `
      });

    } else {
      const existing = await db.distributorRequest.findUnique({ where: { id } });
      if (!existing) return NextResponse.json({ error: 'Distributor request not found' }, { status: 404 });
      
      updatedRecord = await db.distributorRequest.update({
        where: { id },
        data: { status },
      });

      // Send status update email notification
      await sendEmail({
        to: existing.email,
        subject: `Vemula Foods - Distributorship Onboarding Update: ${status}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: ${status === 'APPROVED' ? '#2E7D32' : '#c62828'};">
              Distributorship Request: ${status === 'APPROVED' ? 'Approved' : 'Deferred'}
            </h2>
            <p>Dear ${existing.name},</p>
            <p>Your distributor onboarding request for <strong>${existing.companyName}</strong> has been marked as <strong>${status}</strong> by our corporate zoning board.</p>
            
            ${status === 'APPROVED' 
              ? `<p style="background-color: #f1f8e9; border-left: 4px solid #2E7D32; padding: 12px; font-size: 14px; font-weight: bold; color: #2E7D32;">
                  Congratulations! Exclusive territory contracts and wholesale price sheets are approved. Our business development manager will call you to schedule a plant visit.
                 </p>` 
              : `<p style="background-color: #ffebee; border-left: 4px solid #c62828; padding: 12px; font-size: 14px; color: #c62828;">
                  Thank you for your interest. Unfortunately, we currently have full area coverage in your target city. We have logged your details for future logistics expansion.
                 </p>`
            }
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <p style="font-size: 12px; color: #999; text-align: center;">
              Vemula Foods © ${new Date().getFullYear()}. Pure Grains. Pure Trust.
            </p>
          </div>
        `
      });
    }

    return NextResponse.json(updatedRecord);
  } catch (error) {
    console.error('API inquiries PUT status update error:', error);
    return NextResponse.json({ error: 'Failed to update request status' }, { status: 500 });
  }
}
