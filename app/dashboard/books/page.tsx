'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Eye } from 'lucide-react';

interface ReadingSpace {
  id: string;
  title: string;
  description?: string;
  progress: number;
  chaptersCompleted: number;
  totalChapters: number;
  lastUpdated: string;
}

export default function BooksPage() {
  const [spaces, setSpaces] = useState<ReadingSpace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Load reading spaces from Supabase
    setSpaces([]);
    setLoading(false);
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this reading space?')) return;
    // TODO: Delete from Supabase
    setSpaces(spaces.filter((s) => s.id !== id));
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Books</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your reading spaces and track your progress
          </p>
        </div>
        <Link href="/dashboard/books/new">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="h-5 w-5" />
            New Reading Space
          </Button>
        </Link>
      </div>

      {/* Books Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
        </div>
      ) : spaces.length === 0 ? (
        <div className="rounded-lg bg-card border border-border p-12 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
            <svg
              className="h-8 w-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m0 0h6m0-6a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No reading spaces yet
          </h3>
          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
            Create your first reading space by uploading a PDF or pasting a link
          </p>
          <Link href="/dashboard/books/new">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Create First Space
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {spaces.map((space) => (
            <div
              key={space.id}
              className="rounded-lg bg-card border border-border p-6 hover:border-primary transition-colors"
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-foreground truncate">
                  {space.title}
                </h3>
                {space.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                    {space.description}
                  </p>
                )}
              </div>

              <div className="mb-6">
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
                <p className="text-xs text-muted-foreground mt-2">
                  {space.chaptersCompleted} of {space.totalChapters} chapters
                </p>
              </div>

              <div className="flex gap-2">
                <Link href={`/dashboard/books/${space.id}`} className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-secondary"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </Link>
                <button
                  onClick={() => handleDelete(space.id)}
                  className="rounded-lg border border-destructive px-3 py-2 text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                Last updated: {space.lastUpdated}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
