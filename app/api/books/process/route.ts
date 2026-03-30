import { NextRequest, NextResponse } from 'next/server';
import { divideContentIntoChapters, generateQuestions } from '@/lib/ai-service';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookId, content, title } = body;

    if (!bookId || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Process content with AI
    const processingResult = await divideContentIntoChapters(content, title);

    // Save chapters to Supabase
    const chapters = [];
    for (let i = 0; i < processingResult.chapters.length; i++) {
      const chapter = processingResult.chapters[i];

      // Generate questions for this chapter
      const questions = await generateQuestions(chapter.content, chapter.title);

      // Insert chapter into Supabase
      const { data: chapterData, error: chapterError } = await supabase
        .from('chapters')
        .insert({
          book_id: bookId,
          title: chapter.title,
          content: chapter.content,
          summary: chapter.summary,
          reading_time: chapter.readingTime,
          order: i + 1,
        })
        .select()
        .single();

      if (chapterError) {
        console.error('Error inserting chapter:', chapterError);
        continue;
      }

      // Insert questions for this chapter
      if (questions && chapterData) {
        const questionsData = questions.map((q) => ({
          chapter_id: chapterData.id,
          text: q.text,
          type: q.type,
          options: q.options || null,
          correct_answer: q.correctAnswer || null,
        }));

        const { error: questionsError } = await supabase
          .from('questions')
          .insert(questionsData);

        if (questionsError) {
          console.error('Error inserting questions:', questionsError);
        }
      }

      chapters.push(chapterData);
    }

    // Update book with total chapters and summary
    const { error: updateError } = await supabase
      .from('books')
      .update({
        total_chapters: chapters.length,
        summary: processingResult.summary,
        estimated_reading_time: processingResult.totalReadingTime,
        status: 'processed',
      })
      .eq('id', bookId);

    if (updateError) {
      console.error('Error updating book:', updateError);
      return NextResponse.json(
        { error: 'Failed to update book' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        chaptersCount: chapters.length,
        totalReadingTime: processingResult.totalReadingTime,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing content:', error);
    return NextResponse.json(
      { error: 'Failed to process content' },
      { status: 500 }
    );
  }
}
