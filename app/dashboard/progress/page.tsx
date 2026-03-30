'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, BookOpen, Zap, Target } from 'lucide-react';

interface WeeklyData {
  day: string;
  readings: number;
  questions: number;
}

interface BookProgress {
  title: string;
  progress: number;
  daysLeft: number;
}

export default function ProgressPage() {
  const [weeklyData, setWeeklyData] = useState<WeeklyData[]>([]);
  const [bookProgress, setBookProgress] = useState<BookProgress[]>([]);
  const [stats, setStats] = useState({
    totalReadings: 0,
    totalQuestions: 0,
    averageScore: 0,
    currentStreak: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Load progress data from Supabase
    setWeeklyData([
      { day: 'Mon', readings: 3, questions: 12 },
      { day: 'Tue', readings: 4, questions: 16 },
      { day: 'Wed', readings: 2, questions: 8 },
      { day: 'Thu', readings: 5, questions: 20 },
      { day: 'Fri', readings: 3, questions: 12 },
      { day: 'Sat', readings: 6, questions: 24 },
      { day: 'Sun', readings: 4, questions: 16 },
    ]);

    setStats({
      totalReadings: 27,
      totalQuestions: 108,
      averageScore: 87,
      currentStreak: 2,
    });

    setLoading(false);
  }, []);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Your Progress</h1>
        <p className="mt-2 text-muted-foreground">
          Track your reading journey and learning achievements
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Readings
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="text-3xl font-bold text-foreground">
                {stats.totalReadings}
              </span>
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Questions Answered
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="text-3xl font-bold text-foreground">
                {stats.totalQuestions}
              </span>
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Score
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-3xl font-bold text-foreground">
                {stats.averageScore}%
              </span>
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Streak
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Target className="h-5 w-5 text-primary" />
              <span className="text-3xl font-bold text-foreground">
                {stats.currentStreak}d
              </span>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-8 lg:grid-cols-2 mb-8">
        {/* Weekly Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>
              Your reading sessions this week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="readings" fill="var(--color-primary)" />
                <Bar dataKey="questions" fill="var(--color-accent)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Progress Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Trend</CardTitle>
            <CardDescription>
              Your quiz score progression
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={[
                  { day: 'Day 1', score: 75 },
                  { day: 'Day 2', score: 78 },
                  { day: 'Day 3', score: 82 },
                  { day: 'Day 4', score: 85 },
                  { day: 'Day 5', score: 88 },
                  { day: 'Day 6', score: 87 },
                  { day: 'Day 7', score: 90 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="var(--color-primary)"
                  dot={{ fill: 'var(--color-primary)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Books Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Books in Progress</CardTitle>
          <CardDescription>
            Your reading spaces and completion status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Sample book progress items */}
            {[
              { title: 'Atomic Habits', progress: 65, daysLeft: 12 },
              { title: 'The Lean Startup', progress: 40, daysLeft: 20 },
              { title: 'Deep Work', progress: 85, daysLeft: 4 },
            ].map((book) => (
              <div key={book.title}>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-foreground">{book.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {book.progress}% • {book.daysLeft}d left
                  </p>
                </div>
                <div className="h-2 w-full rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary transition-all"
                    style={{ width: `${book.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
