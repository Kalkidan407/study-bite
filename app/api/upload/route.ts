import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const userId = formData.get('userId') as string;

    if (!file || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Upload file to Vercel Blob
    const filename = `${Date.now()}-${file.name}`;
    const buffer = await file.arrayBuffer();

    const blob = await put(filename, buffer, {
      access: 'private',
    });

    // Create book record in Supabase
    const { data: bookData, error: bookError } = await supabase
      .from('books')
      .insert({
        user_id: userId,
        title: title,
        description: description,
        file_url: blob.url,
        source_type: 'pdf',
        status: 'processing',
      })
      .select()
      .single();

    if (bookError) {
      console.error('Error creating book record:', bookError);
      return NextResponse.json(
        { error: 'Failed to create book record' },
        { status: 500 }
      );
    }

    // TODO: Extract PDF text and process with AI
    // For now, trigger async processing
    // In production, use a background job queue

    return NextResponse.json(
      {
        success: true,
        bookId: bookData.id,
        message: 'File uploaded successfully. Processing content...',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}
