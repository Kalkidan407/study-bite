'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Plus, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

interface ReadingSpace {
  id: string;
  title: string;
  progress: number;
  lastRead?: string;
  nextReadingTime?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [readingSpaces, setReadingSpaces] = useState<ReadingSpace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const { user } = await getCurrentUser();
      setUser(user);
      // TODO: Load reading spaces from Supabase
      setLoading(false);
    }
    loadUser();
  }, []);

  const fullName = user?.user_metadata?.full_name || 'Reader';
  const streak = 2; // TODO: Calculate from database

  return (
    <div className="p-8">
      {/* Greeting Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-foreground">
          Hello {fullName}! 👋
        </h1>
        <p className="mt-2 text-muted-foreground">
          Track your reading spaces, tasks, and progress.
        </p>
      </div>

      {/* Reading Streak Card */}
      <div className="mb-8 rounded-lg bg-card p-6 border border-border">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase">
              Reading Streak
            </h2>
            <p className="mt-2 text-3xl font-bold text-primary">{streak} days</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Keep moving forward!
            </p>
          </div>
          <div className="flex gap-2">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className={`h-10 w-10 rounded-full flex items-center justify-center text-xs font-semibold ${
                  i < 2
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <div className="h-1 flex-1 rounded-full bg-primary"></div>
          <div className="h-1 flex-1 rounded-full bg-primary"></div>
          <div className="h-1 flex-1 rounded-full bg-muted"></div>
          <div className="h-1 flex-1 rounded-full bg-muted"></div>
          <div className="h-1 flex-1 rounded-full bg-muted"></div>
        </div>
      </div>

      {/* Continue Learning Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">
            Continue Learning
          </h2>
          <Link
            href="/dashboard/books"
            className="flex items-center gap-2 text-primary hover:underline"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {readingSpaces.length === 0 ? (
          <div className="rounded-lg bg-card p-12 border border-border text-center">
            <Book className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No reading spaces yet
            </h3>
            <p className="text-muted-foreground mb-6">
              Create your first reading space to get started
            </p>
            <Link href="/dashboard/books/new">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Create First Space
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {readingSpaces.map((space) => (
              <div
                key={space.id}
                className="rounded-lg bg-card p-6 border border-border hover:border-primary transition-colors"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {space.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {space.lastRead && `Last read: ${space.lastRead}`}
                  </p>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Progress
                    </span>
                    <span className="text-sm font-semibold text-primary">
                      {space.progress}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary transition-all"
                      style={{ width: `${space.progress}%` }}
                    ></div>
                  </div>
                </div>

                <Link href={`/dashboard/books/${space.id}`}>
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-secondary"
                  >
                    Continue Reading
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-card p-6 border border-border">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                Scheduled for Today
              </h3>
              <p className="text-sm text-muted-foreground">3 reading sessions</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-card p-6 border border-border">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Next Session</h3>
              <p className="text-sm text-muted-foreground">2:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Create New Space CTA */}
      {readingSpaces.length === 0 && (
        <div className="mt-8 flex justify-center">
          <Link href="/dashboard/books/new">
            <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-base">
              <Plus className="h-5 w-5" />
              Create New Reading Space
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}

// Dummy Book icon component
function Book({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V8z" />
    </svg>
  );
}
