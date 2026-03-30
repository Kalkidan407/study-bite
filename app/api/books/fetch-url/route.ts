import { NextRequest, NextResponse } from 'next/server';
import { fetchWebContent } from '@/lib/ai-service';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, title, description, userId } = body;

    if (!url || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate URL
    try {
      new URL(url);
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL' },
        { status: 400 }
      );
    }

    // Fetch content from URL
    const content = await fetchWebContent(url);

    if (!content || content.length < 100) {
      return NextResponse.json(
        { error: 'Could not extract content from URL' },
        { status: 400 }
      );
    }

    // Create book record in Supabase
    const { data: bookData, error: bookError } = await supabase
      .from('books')
      .insert({
        user_id: userId,
        title: title,
        description: description,
        source_url: url,
        source_type: 'url',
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

    // TODO: Process content with AI in background job
    // Trigger processing endpoint
    try {
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/books/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: bookData.id,
          content: content.substring(0, 50000), // Limit to first 50k chars
          title: title,
        }),
      });
    } catch (error) {
      console.error('Error triggering processing:', error);
      // Continue anyway - processing will happen asynchronously
    }

    return NextResponse.json(
      {
        success: true,
        bookId: bookData.id,
        message: 'Content fetched successfully. Processing...',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error fetching web content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}
