import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db/dbClient';
import { z } from 'zod';

const blogUpdateSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  excerpt: z.string().min(5, 'Excerpt must be at least 5 characters'),
  image: z.string().min(1, 'Image path is required'),
  category: z.string().min(1, 'Category is required'),
  author: z.string().min(2, 'Author is required'),
  readTime: z.string().default('3 min read'),
});

// GET: Retrieve a specific blog by ID or Slug
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const blog = await db.blog.findFirst({
      where: {
        OR: [
          { id: id },
          { slug: id }
        ]
      }
    });

    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json(blog);
  } catch (error) {
    console.error('API blog item GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch blog post' }, { status: 500 });
  }
}

// PUT: Update a specific blog (Admin only)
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
    const result = blogUpdateSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error.flatten().fieldErrors }, { status: 400 });
    }

    const data = result.data;

    // Verify blog exists
    const blog = await db.blog.findUnique({ where: { id } });
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    // Regenerate slug only if the title changed
    let slug = blog.slug;
    if (data.title !== blog.title) {
      slug = data.title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/-+/g, '-');

      const slugCollision = await db.blog.findFirst({
        where: { slug, id: { not: id } }
      });
      if (slugCollision) {
        return NextResponse.json({ error: { title: ['Blog title already exists'] } }, { status: 400 });
      }
    }

    const updatedBlog = await db.blog.update({
      where: { id },
      data: {
        title: data.title,
        slug,
        content: data.content,
        excerpt: data.excerpt,
        image: data.image,
        category: data.category,
        author: data.author,
        readTime: data.readTime,
      },
    });

    return NextResponse.json(updatedBlog);
  } catch (error) {
    console.error('API blog item PUT error:', error);
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
  }
}

// DELETE: Delete a specific blog (Admin only)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    // Verify blog exists
    const blog = await db.blog.findUnique({ where: { id } });
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    await db.blog.delete({ where: { id } });
    return NextResponse.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('API blog item DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
  }
}
