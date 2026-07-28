import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const blogSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  excerpt: z.string().min(5, 'Excerpt must be at least 5 characters'),
  image: z.string().min(1, 'Image path is required'),
  category: z.string().min(1, 'Category is required'),
  author: z.string().min(2, 'Author is required'),
  readTime: z.string().default('3 min read'),
});

export async function GET() {
  try {
    const blogs = await db.blog.findMany({
      orderBy: { publishedAt: 'desc' },
    });
    return NextResponse.json(blogs);
  } catch (error) {
    console.error('API blogs GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const result = blogSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;
    const slug = data.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/-+/g, '-');

    const existing = await db.blog.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: { title: ['Blog title already exists'] } }, { status: 400 });
    }

    const newBlog = await db.blog.create({
      data: {
        title: data.title,
        slug,
        content: data.content,
        excerpt: data.excerpt,
        image: data.image,
        category: data.category,
        author: data.author,
        readTime: data.readTime,
        publishedAt: new Date().toISOString(),
      },
    });

    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    console.error('API blogs POST error:', error);
    return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 });
  }
}
