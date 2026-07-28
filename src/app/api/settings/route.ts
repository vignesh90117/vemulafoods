import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const homepageCmsSchema = z.object({
  heroTitle: z.string().min(5, 'Hero title must be at least 5 characters'),
  heroSubtitle: z.string().min(10, 'Hero subtitle must be at least 10 characters'),
  heroBgImage: z.string().min(1, 'Hero background image path is required'),
  whyChooseUs: z.array(z.object({
    title: z.string().min(2),
    description: z.string().min(5)
  })),
  process: z.array(z.object({
    step: z.string().min(1),
    title: z.string().min(2),
    description: z.string().min(5)
  }))
});

export async function GET() {
  try {
    let settings = await db.homepageCMS.findUnique({
      where: { id: 'homepage_content' },
    });

    if (!settings) {
      // Fallback/init if DB didn't seed it
      settings = {
        id: 'homepage_content',
        heroTitle: 'Pure Grains. Pure Trust.',
        heroSubtitle: 'Sourcing the finest quality rice, premium pulses, and superfood millets directly from Indian farmers to bring nourishment to your family.',
        heroBgImage: '/images/hero/hero_bg.jpg',
        whyChooseUsJson: JSON.stringify([
          { title: 'Farmer Direct Sourcing', description: 'We source directly from farm unions, ensuring fair pricing for farmers and pure crops for consumers.' },
          { title: 'Optical Sorting Technology', description: 'Advanced sortex machines remove impurities, damaged grains, and foreign particles completely.' },
          { title: 'Zero Polishing', description: 'No artificial oil, powder, or water polishing is done to our dals, keeping their nutrition intact.' }
        ]),
        processJson: JSON.stringify([
          { step: '1', title: 'Farm Sourcing', description: 'Selecting prime fields and sourcing directly at harvest.' },
          { step: '2', title: 'Rigorous Testing', description: 'Verifying grain size, moisture, and chemical-free status.' },
          { step: '3', title: 'Optical Sorting', description: 'Passing through multi-channel sortex color cleaners.' },
          { step: '4', title: 'Premium Packaging', description: 'Nitrogen-flushed packing to prevent oxidation and moisture.' }
        ])
      };
    }

    // Unpack stringified JSONs
    const formatted = {
      id: settings.id,
      heroTitle: settings.heroTitle,
      heroSubtitle: settings.heroSubtitle,
      heroBgImage: settings.heroBgImage,
      whyChooseUs: JSON.parse(settings.whyChooseUsJson),
      process: JSON.parse(settings.processJson)
    };

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('API settings GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch homepage settings' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = homepageCmsSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;

    // Check if record exists first
    const existing = await db.homepageCMS.findUnique({
      where: { id: 'homepage_content' }
    });

    let updated;
    if (existing) {
      updated = await db.homepageCMS.update({
        where: { id: 'homepage_content' },
        data: {
          heroTitle: data.heroTitle,
          heroSubtitle: data.heroSubtitle,
          heroBgImage: data.heroBgImage,
          whyChooseUsJson: JSON.stringify(data.whyChooseUs),
          processJson: JSON.stringify(data.process),
        }
      });
    } else {
      updated = await db.homepageCMS.create({
        data: {
          id: 'homepage_content',
          heroTitle: data.heroTitle,
          heroSubtitle: data.heroSubtitle,
          heroBgImage: data.heroBgImage,
          whyChooseUsJson: JSON.stringify(data.whyChooseUs),
          processJson: JSON.stringify(data.process),
        }
      });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('API settings POST error:', error);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
