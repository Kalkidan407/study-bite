'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, BookOpen, Settings } from 'lucide-react';

interface Chapter {
  id: string;
  title: string;
  readingTime: number;
  completed: boolean;
  order: number;
}

interface BookDetail {
  id: string;
  title: string;
  totalChapters: number;
  completedChapters: number;
  progress: number;
  estimatedTimeRemaining: number;
  schedule: {
    frequency: number;
    times: string[];
  };
  chapters: Chapter[];
}

export default function BookDetailPage() {
  const params = useParams();
  const bookId = params.id as string;
  const [book, setBook] = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Load book details from Supabase
    setLoading(false);
  }, [bookId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="p-8">
        <Link href="/dashboard/books" className="flex items-center gap-2 text-primary hover:underline mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Books
        </Link>
        <p className="text-muted-foreground">Book not found</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <Link href="/dashboard/books" className="flex items-center gap-2 text-primary hover:underline mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Books
      </Link>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">{book.title}</h1>
        <p className="text-muted-foreground">
          {book.completedChapters} of {book.totalChapters} chapters completed
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <div className="rounded-lg bg-card border border-border p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Chapters</p>
              <p className="text-2xl font-bold text-foreground">
                {book.totalChapters}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-card border border-border p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time Remaining</p>
              <p className="text-2xl font-bold text-foreground">
                {book.estimatedTimeRemaining}h
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-card border border-border p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Settings className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Reading Frequency</p>
              <p className="text-2xl font-bold text-foreground">
                {book.schedule.frequency}x daily
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8 rounded-lg bg-card border border-border p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Overall Progress</h2>
          <span className="text-2xl font-bold text-primary">{book.progress}%</span>
        </div>
        <div className="h-3 w-full rounded-full bg-muted">
          <div
            className="h-3 rounded-full bg-primary transition-all"
            style={{ width: `${book.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Chapters List */}
      <div className="rounded-lg bg-card border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Chapters</h2>
        <div className="space-y-2">
          {book.chapters.map((chapter) => (
            <Link
              key={chapter.id}
              href={`/dashboard/read/${chapter.id}`}
              className="block rounded-lg border border-border p-4 hover:border-primary hover:bg-secondary transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-foreground">
                    Chapter {chapter.order}: {chapter.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {chapter.readingTime} min read
                  </p>
                </div>
                <div>
                  {chapter.completed ? (
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                      <svg
                        className="h-4 w-4 text-primary-foreground"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  ) : (
                    <div className="h-6 w-6 rounded-full border-2 border-muted"></div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4">
        <Link href={`/dashboard/books/${book.id}/schedule`} className="flex-1">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12">
            Update Schedule
          </Button>
        </Link>
        <Link href={`/dashboard/read/${book.chapters[0]?.id}`} className="flex-1">
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12">
            Start Reading
          </Button>
        </Link>
      </div>
    </div>
  );
}
