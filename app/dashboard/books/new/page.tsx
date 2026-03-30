'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Upload, Link as LinkIcon, ArrowLeft } from 'lucide-react';
import { useRouter as useNextRouter } from 'next/navigation';

type InputMethod = 'pdf' | 'url' | null;

export default function NewReadingSpacePage() {
  const router = useRouter();
  const [inputMethod, setInputMethod] = useState<InputMethod>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error('Please upload a PDF file');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error('Please enter a title for your reading space');
      return;
    }

    if (inputMethod === 'pdf' && !file) {
      toast.error('Please select a PDF file');
      return;
    }

    if (inputMethod === 'url' && !url.trim()) {
      toast.error('Please enter a valid URL');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('inputMethod', inputMethod || '');

      if (inputMethod === 'pdf' && file) {
        formData.append('file', file);
      } else if (inputMethod === 'url') {
        formData.append('url', url);
      }

      // TODO: Create reading space in Supabase
      // const response = await fetch('/api/books/create', {
      //   method: 'POST',
      //   body: formData,
      // });

      // if (!response.ok) throw new Error('Failed to create reading space');

      toast.success('Reading space created! Processing content...');
      router.push('/dashboard/books');
    } catch (error) {
      toast.error('Failed to create reading space');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="mb-8 flex items-center gap-2 text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Create Reading Space
        </h1>
        <p className="text-muted-foreground mb-8">
          Start your reading journey by uploading a PDF or sharing a link
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title and Description */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="title" className="text-base font-semibold">
                Reading Space Title
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="e.g., Atomic Habits, The Lean Startup"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-2"
                required
              />
            </div>

            <div>
              <Label htmlFor="description" className="text-base font-semibold">
                Description (Optional)
              </Label>
              <textarea
                id="description"
                placeholder="What are you hoping to learn from this?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                rows={3}
              />
            </div>
          </div>

          {/* Input Method Selection */}
          <div>
            <Label className="text-base font-semibold mb-4 block">
              Choose Input Method
            </Label>
            <div className="grid gap-4 md:grid-cols-2">
              {/* PDF Upload */}
              <button
                type="button"
                onClick={() => setInputMethod('pdf')}
                className={`rounded-lg border-2 p-6 text-left transition-all ${
                  inputMethod === 'pdf'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                      inputMethod === 'pdf'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <Upload className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Upload PDF
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Max 50MB
                    </p>
                  </div>
                </div>
              </button>

              {/* URL Input */}
              <button
                type="button"
                onClick={() => setInputMethod('url')}
                className={`rounded-lg border-2 p-6 text-left transition-all ${
                  inputMethod === 'url'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                      inputMethod === 'url'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <LinkIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Paste Link
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Article or web page
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* PDF Upload Input */}
          {inputMethod === 'pdf' && (
            <div>
              <Label className="text-base font-semibold mb-4 block">
                Select PDF File
              </Label>
              <div className="rounded-lg border-2 border-dashed border-border p-8 text-center">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input"
                />
                <label htmlFor="file-input" className="cursor-pointer">
                  {file ? (
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {file.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-4 border-primary text-primary hover:bg-secondary"
                      >
                        Change File
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm font-semibold text-foreground">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF files up to 50MB
                      </p>
                    </div>
                  )}
                </label>
              </div>
            </div>
          )}

          {/* URL Input */}
          {inputMethod === 'url' && (
            <div>
              <Label htmlFor="url" className="text-base font-semibold">
                Article or Web Page URL
              </Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com/article"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="mt-2"
                required
              />
              <p className="mt-2 text-sm text-muted-foreground">
                We&apos;ll extract the content from the page and create your reading space
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-12"
              disabled={loading || !inputMethod}
            >
              {loading ? 'Creating space...' : 'Create Reading Space'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="flex-1 border-primary text-primary hover:bg-secondary h-12"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
