import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const openingSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  department: z.string().min(2, 'Department is required'),
  location: z.string().min(2, 'Location is required'),
  type: z.string().min(1, 'Type is required'),
  experience: z.string().min(1, 'Experience is required'),
  description: z.string().min(10, 'Description is required'),
  requirements: z.string().min(5, 'Requirements are required'), // semicolon-separated
});

const applicationSchema = z.object({
  openingId: z.string().min(1, 'Job opening is required'),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone is required'),
  resumeUrl: z.string().min(1, 'Resume path is required'),
  coverLetter: z.string().optional(),
});

// GET: Fetch openings or applications (Applications is admin only)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const getApps = searchParams.get('applications') === 'true';

    if (getApps) {
      const session = await getServerSession(authOptions);
      if (!session || (session.user as any).role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }

      const applications = await db.careerApplication.findMany({
        orderBy: { createdAt: 'desc' },
      });
      return NextResponse.json(applications);
    }

    // Default: return list of openings
    const openings = await db.careerOpening.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(openings);
  } catch (error) {
    console.error('API careers GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch career details' }, { status: 500 });
  }
}

// POST: Create opening (Admin) or Apply (Public)
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Check if this is a job application submission
    if ('openingId' in body) {
      const result = applicationSchema.safeParse(body);
      if (!result.success) {
        return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
      }

      const data = result.data;
      
      // Verify opening exists
      const opening = await db.careerOpening.findUnique({ where: { id: data.openingId } });
      if (!opening) {
        return NextResponse.json({ error: 'Job opening not found' }, { status: 404 });
      }

      const newApplication = await db.careerApplication.create({
        data: {
          openingId: data.openingId,
          name: data.name,
          email: data.email,
          phone: data.phone,
          resumeUrl: data.resumeUrl,
          coverLetter: data.coverLetter || null,
        },
      });

      return NextResponse.json(newApplication, { status: 201 });
    }

    // Otherwise, this is creating a job opening (Admin only)
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const result = openingSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;
    const newOpening = await db.careerOpening.create({
      data,
    });

    return NextResponse.json(newOpening, { status: 201 });
  } catch (error) {
    console.error('API careers POST error:', error);
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}

// DELETE: Delete career opening (Admin only)
export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Opening ID is required' }, { status: 400 });
    }

    await db.careerOpening.delete({ where: { id } });
    return NextResponse.json({ message: 'Job opening deleted successfully' });
  } catch (error) {
    console.error('API careers DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete opening' }, { status: 500 });
  }
}
