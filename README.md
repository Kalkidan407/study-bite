# StudyBit - Learning Platform Guide

## Overview

StudyBit is a web application designed for busy professionals and students to learn from books and articles in bite-sized, personalized reading sessions. The app uses AI to automatically divide content into chapters and generate comprehension questions.

## Project Structure

```
studybit/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── auth/
│   │   ├── login/page.tsx      # Login page
│   │   └── signup/page.tsx     # Sign up page
│   ├── dashboard/
│   │   ├── layout.tsx          # Dashboard layout with sidebar
│   │   ├── page.tsx            # Main dashboard
│   │   ├── books/
│   │   │   ├── page.tsx        # Books listing
│   │   │   ├── new/page.tsx    # Create new reading space
│   │   │   └── [id]/
│   │   │       ├── page.tsx    # Book detail page
│   │   │       └── schedule/page.tsx # Schedule configuration
│   │   ├── progress/page.tsx   # Progress/analytics
│   │   ├── schedule/page.tsx   # Overall schedule
│   │   └── settings/page.tsx   # User settings
│   ├── read/
│   │   └── [id]/page.tsx       # Reading interface with questions
│   ├── api/
│   │   ├── upload/route.ts     # File upload endpoint
│   │   └── books/
│   │       ├── create/route.ts # Create reading space
│   │       ├── process/route.ts # AI content processing
│   │       └── fetch-url/route.ts # Web content fetching
│   └── globals.css             # Global styles with design tokens
├── lib/
│   ├── supabase.ts            # Supabase client and auth helpers
│   ├── ai-service.ts          # Groq AI integration for content processing
│   └── utils.ts               # Utility functions
└── components/
    └── ui/                     # shadcn/ui components
```

## Key Features

### 1. Authentication
- User registration with email and password
- Secure password hashing
- Session management with Supabase Auth
- Profile management

### 2. Reading Spaces
- Create reading spaces for each book/article
- Upload PDFs or paste URLs
- Track progress for each space
- View chapter breakdown

### 3. AI Content Processing
- Automatic division of content into chapters using Groq LLM
- Generate summaries for each chapter
- Estimate reading time
- Create comprehension questions (multiple choice & short answer)

### 4. Flexible Reading Schedule
- Choose fixed reading frequency (1-5 times daily)
- Set custom reading times
- Receive daily reading assignments
- Track completion status

### 5. Reading Interface
- Clean, distraction-free reading experience
- Display chapter content
- Answer comprehension questions
- Get instant feedback on answers
- Track quiz scores

### 6. Progress Tracking
- Overall reading progress per book
- Weekly activity statistics
- Quiz performance trends
- Reading streak counter
- Estimated time remaining per book

### 7. User Preferences
- Notification settings
- Theme preferences (light/dark)
- Language selection
- Email notification controls

## Database Schema

### Users
- id (UUID)
- email (string)
- full_name (string)
- avatar_url (string, optional)
- created_at (timestamp)

### Books
- id (UUID)
- user_id (UUID, FK)
- title (string)
- description (string, optional)
- source_type ('pdf' | 'url')
- file_url (string, optional) - Vercel Blob URL
- source_url (string, optional) - Original article URL
- summary (text, optional)
- total_chapters (integer)
- estimated_reading_time (integer) - in minutes
- status ('draft' | 'processing' | 'processed')
- created_at (timestamp)
- updated_at (timestamp)

### Chapters
- id (UUID)
- book_id (UUID, FK)
- title (string)
- content (text)
- summary (text)
- reading_time (integer) - in minutes
- order (integer)
- created_at (timestamp)

### Questions
- id (UUID)
- chapter_id (UUID, FK)
- text (string)
- type ('multiple_choice' | 'short_answer')
- options (JSON array, optional) - for multiple choice
- correct_answer (string)
- created_at (timestamp)

### Reading Schedules
- id (UUID)
- book_id (UUID, FK)
- schedule_type ('fixed' | 'custom')
- frequency (integer) - for fixed schedules
- custom_times (JSON array) - for custom schedules
- start_date (date)
- created_at (timestamp)
- updated_at (timestamp)

### Daily Readings
- id (UUID)
- schedule_id (UUID, FK)
- chapter_id (UUID, FK)
- assigned_date (date)
- assigned_time (time)
- completed (boolean)
- completed_at (timestamp, optional)
- created_at (timestamp)

### Question Answers
- id (UUID)
- user_id (UUID, FK)
- question_id (UUID, FK)
- daily_reading_id (UUID, FK)
- answer (string)
- is_correct (boolean)
- created_at (timestamp)

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or pnpm
- Supabase account
- Groq API key
- Vercel account (for Blob storage)

### Environment Variables
Create a `.env.local` file with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
GROQ_API_KEY=your_groq_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
BLOB_READ_WRITE_TOKEN=your_vercel_blob_token
```

### Installation
```bash
npm install
# or
pnpm install
```

### Running the Development Server
```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - User logout

### Books Management
- `POST /api/books/create` - Create new reading space
- `POST /api/upload` - Upload PDF file
- `POST /api/books/fetch-url` - Fetch and process URL content
- `POST /api/books/process` - Process content with AI

### Reading Sessions
- `GET /api/readings/daily` - Get today's reading assignments
- `POST /api/readings/complete` - Mark reading as complete
- `POST /api/questions/submit-answers` - Submit question answers

## Design System

### Color Palette
- **Primary**: Purple/Lavender (#8b5cf6) - Main accent color
- **Secondary**: Light purple (#f3e8ff) - Secondary backgrounds
- **Background**: Near-white (#f9f5ff) - Main background
- **Foreground**: Dark gray (#1f2937) - Text color
- **Muted**: Light gray (#d1d5db) - Disabled/secondary elements
- **Border**: Light border (#e5e7eb)

### Typography
- **Headings**: Geist font family
- **Body**: Geist font family
- **Mono**: Geist Mono for code

### Components Used
- shadcn/ui for accessible components
- Tailwind CSS v4 for styling
- Recharts for data visualization
- Lucide icons for UI icons

## Future Enhancements

1. **Social Features**
   - Share reading progress with friends
   - Leaderboards
   - Reading groups/communities

2. **Advanced Analytics**
   - Learning curve analysis
   - Personalized recommendations
   - Reading speed analysis

3. **AI Improvements**
   - Better content summarization
   - Adaptive question difficulty
   - Personalized learning paths

4. **Content Sources**
   - Integration with popular book APIs
   - Podcast transcripts
   - YouTube video transcripts
   - Academic papers

5. **Mobile App**
   - Native iOS/Android apps
   - Offline reading capability
   - Mobile optimizations

## Troubleshooting

### Groq API Rate Limits
- Groq has rate limits on free tier
- Implement exponential backoff for retries
- Consider caching AI responses

### PDF Processing
- Large PDFs may need chunking
- Text extraction quality varies by PDF type
- Consider using pdf-parse or similar libraries

### Database Connections
- Ensure Supabase project is active
- Check RLS policies are correctly configured
- Verify service role key permissions

## Contributing

This is a personal project. Feel free to fork and extend!

## License

MIT License - feel free to use this project for learning.
