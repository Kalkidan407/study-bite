'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BookOpen, Zap, Clock } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const { user } = await getCurrentUser();
      if (user) {
        router.push('/dashboard');
      } else {
        setLoading(false);
      }
    }
    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-br from-background via-secondary to-background">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Navigation */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">StudyBit</h1>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-foreground hover:bg-secondary">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Read Books in{' '}
          <span className="text-primary">Bite-Sized</span> Pieces
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Perfect for busy professionals. Transform any book into personalized reading sessions tailored to your schedule. Study during your commute or lunch break.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/auth/signup">
            <Button className="h-12 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90">
              Start Reading Today
            </Button>
          </Link>
          <Button
            variant="outline"
            className="h-12 px-8 text-base border-primary text-primary hover:bg-secondary"
          >
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center text-foreground mb-12">
          Why Choose StudyBit?
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="rounded-lg bg-card border border-border p-8 hover:border-primary transition-colors">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold text-foreground mb-2">
              Smart Content Division
            </h4>
            <p className="text-muted-foreground">
              AI automatically breaks down books into manageable chapters. Focus on what matters with generated summaries.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-lg bg-card border border-border p-8 hover:border-primary transition-colors">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold text-foreground mb-2">
              Flexible Scheduling
            </h4>
            <p className="text-muted-foreground">
              Choose how often you read—1 to 5 times daily or set custom times. We send reading sessions to your schedule.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-lg bg-card border border-border p-8 hover:border-primary transition-colors">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold text-foreground mb-2">
              Interactive Learning
            </h4>
            <p className="text-muted-foreground">
              Test your knowledge with AI-generated questions and track your progress as you read.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center text-foreground mb-12">
          How It Works
        </h3>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '1', title: 'Upload', desc: 'Add a PDF or paste a link' },
            { step: '2', title: 'Configure', desc: 'Set your reading schedule' },
            { step: '3', title: 'Learn', desc: 'Receive daily reading sessions' },
            { step: '4', title: 'Progress', desc: 'Track your learning journey' },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl mx-auto mb-4">
                {item.step}
              </div>
              <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center bg-card rounded-lg border border-border">
        <h3 className="text-3xl font-bold text-foreground mb-4">
          Ready to Read Smarter?
        </h3>
        <p className="text-lg text-muted-foreground mb-8">
          Join thousands of busy professionals learning at their own pace.
        </p>
        <Link href="/auth/signup">
          <Button className="h-12 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90">
            Get Started for Free
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center text-muted-foreground">
          <p>&copy; 2024 StudyBit. Read smarter, not harder.</p>
        </div>
      </footer>
    </div>
  );
}
