'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

interface Question {
  id: string;
  text: string;
  type: 'multiple_choice' | 'short_answer';
  options?: string[];
  correctAnswer?: string;
  answered: boolean;
  userAnswer?: string;
}

interface ReadingSession {
  id: string;
  chapterId: string;
  chapterTitle: string;
  bookTitle: string;
  content: string;
  readingTime: number;
  questions: Question[];
  completed: boolean;
}

export default function ReadingPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.id as string;

  const [session, setSession] = useState<ReadingSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // TODO: Load reading session from Supabase
    setLoading(false);
  }, [sessionId]);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = async () => {
    // Validate all questions are answered
    if (!session || session.questions.some((q) => !answers[q.id])) {
      toast.error('Please answer all questions before submitting');
      return;
    }

    try {
      // TODO: Save answers to Supabase
      setSubmitted(true);
      toast.success('Great! Answers submitted.');
      
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (error) {
      toast.error('Failed to submit answers');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="p-8">
        <Link href="/dashboard" className="flex items-center gap-2 text-primary hover:underline mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
        <p className="text-muted-foreground">Reading session not found</p>
      </div>
    );
  }

  const allAnswered = session.questions.every((q) => answers[q.id]);
  const correctCount = session.questions.filter(
    (q) => answers[q.id] === q.correctAnswer
  ).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{session.bookTitle}</p>
            <h1 className="text-2xl font-bold text-foreground">
              {session.chapterTitle}
            </h1>
          </div>
          <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Reading Content */}
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-muted">
              <div className="h-2 rounded-full bg-primary w-1/3"></div>
            </div>
            <span className="text-sm font-semibold text-muted-foreground">
              {session.readingTime} min
            </span>
          </div>

          <div className="rounded-lg bg-card border border-border p-8 prose prose-invert max-w-none">
            <div className="text-lg leading-relaxed text-foreground whitespace-pre-wrap">
              {session.content}
            </div>
          </div>
        </div>

        {/* Questions Section */}
        {!submitted ? (
          <div className="rounded-lg bg-card border border-border p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Check Your Understanding
            </h2>

            <div className="space-y-4">
              {session.questions.map((question, index) => (
                <div
                  key={question.id}
                  className="rounded-lg border border-border overflow-hidden"
                >
                  {/* Question Header */}
                  <button
                    onClick={() =>
                      setExpandedQuestion(
                        expandedQuestion === index ? null : index
                      )
                    }
                    className="w-full flex items-center justify-between p-4 bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-4 text-left flex-1">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold text-sm ${
                          answers[question.id]
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {question.text}
                        </p>
                        {answers[question.id] && (
                          <p className="text-sm text-primary">Answered</p>
                        )}
                      </div>
                    </div>
                    {expandedQuestion === index ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>

                  {/* Question Content */}
                  {expandedQuestion === index && (
                    <div className="p-4 border-t border-border">
                      {question.type === 'multiple_choice' ? (
                        <div className="space-y-3">
                          {question.options?.map((option) => (
                            <label
                              key={option}
                              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary cursor-pointer transition-colors"
                            >
                              <input
                                type="radio"
                                name={question.id}
                                value={option}
                                checked={answers[question.id] === option}
                                onChange={(e) =>
                                  handleAnswerChange(question.id, e.target.value)
                                }
                                className="h-4 w-4 cursor-pointer"
                              />
                              <span className="text-foreground">{option}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <input
                          type="text"
                          placeholder="Type your answer..."
                          value={answers[question.id] || ''}
                          onChange={(e) =>
                            handleAnswerChange(question.id, e.target.value)
                          }
                          className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                        />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex gap-4">
              <Button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-12"
              >
                Submit Answers
              </Button>
              <Link href="/dashboard" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-secondary h-12"
                >
                  Skip for Now
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          /* Results Screen */
          <div className="rounded-lg bg-card border border-border p-12 text-center">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Great Job!
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              You answered {correctCount} out of {session.questions.length} questions correctly
            </p>

            <div className="inline-flex items-center gap-4 rounded-lg bg-muted/50 px-6 py-4 mb-8">
              <div>
                <p className="text-sm text-muted-foreground">Score</p>
                <p className="text-3xl font-bold text-primary">
                  {Math.round(
                    (correctCount / session.questions.length) * 100
                  )}%
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-6">
              Your progress has been saved. Keep reading to build your streaks!
            </p>

            <Link href="/dashboard">
              <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
