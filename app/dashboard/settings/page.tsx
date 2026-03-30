'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Bell, Moon, Globe } from 'lucide-react';

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    readingReminders: true,
    weeklyReport: true,
  });
  const [preferences, setPreferences] = useState({
    theme: 'light',
    language: 'en',
  });

  useEffect(() => {
    // TODO: Load user settings from Supabase
    setFullName('User Name');
    setEmail('user@example.com');
    setLoading(false);
  }, []);

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      // TODO: Save settings to Supabase
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
      <p className="text-muted-foreground mb-8">
        Manage your account and preferences
      </p>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
        </div>
      ) : (
        <div className="grid gap-8 max-w-2xl">
          {/* Profile Section */}
          <div className="rounded-lg bg-card border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-6">
              Profile
            </h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName" className="text-base font-semibold">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-base font-semibold">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  disabled
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Email cannot be changed
                </p>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="rounded-lg bg-card border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-6">
              Notifications
            </h2>
            <div className="space-y-4">
              {[
                {
                  id: 'emailNotifications',
                  label: 'Email Notifications',
                  description: 'Receive email notifications',
                  icon: Bell,
                },
                {
                  id: 'readingReminders',
                  label: 'Reading Reminders',
                  description: 'Get reminders for scheduled reading sessions',
                  icon: Bell,
                },
                {
                  id: 'weeklyReport',
                  label: 'Weekly Report',
                  description: 'Receive weekly progress reports',
                  icon: Bell,
                },
              ].map(({ id, label, description, icon: Icon }) => (
                <div
                  key={id}
                  className="flex items-center justify-between py-4 border-b border-border last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-semibold text-foreground">{label}</p>
                      <p className="text-sm text-muted-foreground">
                        {description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setNotifications((prev) => ({
                        ...prev,
                        [id]: !prev[id as keyof typeof notifications],
                      }))
                    }
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      notifications[id as keyof typeof notifications]
                        ? 'bg-primary'
                        : 'bg-muted'
                    }`}
                  >
                    <div
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications[id as keyof typeof notifications]
                          ? 'translate-x-5'
                          : 'translate-x-1'
                      }`}
                    ></div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Preferences Section */}
          <div className="rounded-lg bg-card border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-6">
              Preferences
            </h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="theme" className="text-base font-semibold">
                  Theme
                </Label>
                <select
                  id="theme"
                  value={preferences.theme}
                  onChange={(e) =>
                    setPreferences((prev) => ({
                      ...prev,
                      theme: e.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto (System)</option>
                </select>
              </div>

              <div>
                <Label htmlFor="language" className="text-base font-semibold">
                  Language
                </Label>
                <select
                  id="language"
                  value={preferences.language}
                  onChange={(e) =>
                    setPreferences((prev) => ({
                      ...prev,
                      language: e.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <Button
            onClick={handleSaveSettings}
            disabled={saving}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-12"
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      )}
    </div>
  );
}
