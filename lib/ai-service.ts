import { Groq } from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface Chapter {
  title: string;
  content: string;
  summary: string;
  readingTime: number;
}

export interface ProcessingResult {
  chapters: Chapter[];
  totalReadingTime: number;
  summary: string;
}

export async function divideContentIntoChapters(
  content: string,
  title: string
): Promise<ProcessingResult> {
  try {
    const prompt = `
You are an expert content organizer. Analyze the following text and divide it into logical chapters/sections.

Text to analyze:
"""
${content}
"""

Please respond in JSON format with this structure:
{
  "chapters": [
    {
      "title": "Chapter Title",
      "content": "The chapter content",
      "summary": "A brief 2-3 sentence summary",
      "readingTime": 5
    }
  ],
  "totalReadingTime": 45,
  "summary": "Overall book/content summary"
}

Guidelines:
- Divide into 5-15 chapters depending on content length
- Each chapter should be 1000-2000 words
- Reading time is in minutes (assume 200 words per minute)
- Make chapters logical and well-structured
- Summaries should be concise and informative
`;

    const message = await groq.messages.create({
      model: 'mixtral-8x7b-32768',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : '';
    
    // Parse JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response');
    }

    const result: ProcessingResult = JSON.parse(jsonMatch[0]);
    return result;
  } catch (error) {
    console.error('Error dividing content:', error);
    throw new Error('Failed to process content with AI');
  }
}

export async function generateQuestions(
  chapterContent: string,
  chapterTitle: string
): Promise<
  Array<{
    text: string;
    type: 'multiple_choice' | 'short_answer';
    options?: string[];
    correctAnswer?: string;
  }>
> {
  try {
    const prompt = `
You are an expert educator. Generate 3-5 questions to test understanding of the following chapter.

Chapter: ${chapterTitle}

Content:
"""
${chapterContent}
"""

Please respond in JSON format with this structure:
[
  {
    "text": "Question text?",
    "type": "multiple_choice",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Option A"
  },
  {
    "text": "Short answer question?",
    "type": "short_answer",
    "correctAnswer": "Expected answer"
  }
]

Guidelines:
- Mix multiple choice and short answer questions
- Questions should test comprehension, not just memorization
- Multiple choice should have 4 options
- Questions should cover main concepts from the chapter
`;

    const message = await groq.messages.create({
      model: 'mixtral-8x7b-32768',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : '';

    // Parse JSON from response
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response');
    }

    const questions = JSON.parse(jsonMatch[0]);
    return questions;
  } catch (error) {
    console.error('Error generating questions:', error);
    throw new Error('Failed to generate questions');
  }
}

export async function extractPdfText(buffer: Buffer): Promise<string> {
  // TODO: Implement PDF text extraction using a library like pdf-parse
  // For now, returning a placeholder
  return 'PDF content would be extracted here';
}

export async function fetchWebContent(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch URL: ${response.statusText}`);
    }

    const html = await response.text();

    // Simple HTML to text extraction
    // In production, use a library like cheerio or jsdom
    const text = html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return text;
  } catch (error) {
    console.error('Error fetching web content:', error);
    throw new Error('Failed to fetch web content');
  }
}
