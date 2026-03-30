'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

export default function ScheduleConfigPage() {
  const params = useParams();
  const router = useRouter();
  const bookId = params.id as string;

  const [scheduleType, setScheduleType] = useState<'fixed' | 'custom'>('fixed');
  const [frequency, setFrequency] = useState(3);
  const [customTimes, setCustomTimes] = useState(['09:00', '14:00', '19:00']);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      // TODO: Save schedule to Supabase
      toast.success('Schedule updated successfully');
      router.back();
    } catch (error) {
      toast.error('Failed to save schedule');
    } finally {
      setSaving(false);
    }
  };

  const handleAddTime = () => {
    if (customTimes.length < 5) {
      setCustomTimes([...customTimes, '08:00']);
    }
  };

  const handleRemoveTime = (index: number) => {
    setCustomTimes(customTimes.filter((_, i) => i !== index));
  };

  const handleTimeChange = (index: number, value: string) => {
    const newTimes = [...customTimes];
    newTimes[index] = value;
    setCustomTimes(newTimes);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <Link href={`/dashboard/books/${bookId}`} className="flex items-center gap-2 text-primary hover:underline mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>

      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Reading Schedule
        </h1>
        <p className="text-muted-foreground mb-8">
          Customize when you want to receive reading sessions
        </p>

        <div className="rounded-lg bg-card border border-border p-8 space-y-8">
          {/* Schedule Type Selection */}
          <div>
            <label className="text-base font-semibold text-foreground block mb-4">
              How often would you like to read?
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              {/* Fixed Schedule */}
              <button
                onClick={() => setScheduleType('fixed')}
                className={`rounded-lg border-2 p-6 text-left transition-all ${
                  scheduleType === 'fixed'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                      scheduleType === 'fixed'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Fixed Times Daily
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Choose how many times per day
                    </p>
                  </div>
                </div>
              </button>

              {/* Custom Times */}
              <button
                onClick={() => setScheduleType('custom')}
                className={`rounded-lg border-2 p-6 text-left transition-all ${
                  scheduleType === 'custom'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                      scheduleType === 'custom'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Custom Times
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Set specific times you prefer
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Fixed Schedule Options */}
          {scheduleType === 'fixed' && (
            <div>
              <label className="text-base font-semibold text-foreground block mb-4">
                Reading Sessions Per Day
              </label>
              <div className="grid gap-3 md:grid-cols-5">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => setFrequency(num)}
                    className={`rounded-lg py-3 font-semibold transition-all border-2 ${
                      frequency === num
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border text-foreground hover:border-primary'
                    }`}
                  >
                    {num}x
                  </button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                We&apos;ll divide your reading into {frequency} equal sessions throughout the day
              </p>
            </div>
          )}

          {/* Custom Times */}
          {scheduleType === 'custom' && (
            <div>
              <label className="text-base font-semibold text-foreground block mb-4">
                Reading Times
              </label>
              <div className="space-y-3 mb-4">
                {customTimes.map((time, index) => (
                  <div key={index} className="flex gap-3 items-end">
                    <div className="flex-1">
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => handleTimeChange(index, e.target.value)}
                        className="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                      />
                    </div>
                    {customTimes.length > 1 && (
                      <button
                        onClick={() => handleRemoveTime(index)}
                        type="button"
                        className="px-4 py-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {customTimes.length < 5 && (
                <button
                  onClick={handleAddTime}
                  type="button"
                  className="text-primary hover:underline font-semibold"
                >
                  + Add Time
                </button>
              )}
            </div>
          )}

          {/* Preview */}
          <div className="rounded-lg bg-muted/50 p-4">
            <h3 className="font-semibold text-foreground mb-3">Your Schedule</h3>
            <div className="space-y-2">
              {scheduleType === 'fixed' ? (
                <p className="text-sm text-muted-foreground">
                  You will receive {frequency} reading sessions daily, evenly spaced throughout the day.
                </p>
              ) : (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    You will receive reading sessions at:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {customTimes.map((time) => (
                      <span
                        key={time}
                        className="inline-block rounded-full bg-primary/20 px-3 py-1 text-sm font-semibold text-primary"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-12"
          >
            {saving ? 'Saving...' : 'Save Schedule'}
          </Button>
          <Link href={`/dashboard/books/${bookId}`} className="flex-1">
            <Button
              variant="outline"
              className="w-full border-primary text-primary hover:bg-secondary h-12"
            >
              Cancel
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
