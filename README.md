# SalesCoach AI

An intelligent sales coaching platform that transforms sales call recordings into actionable insights. Upload an audio file and get instant AI-powered analysis including speaker diarization, sentiment tracking, and personalized coaching recommendations.

## Features

- **Audio Upload**: Drag-and-drop or browse to upload sales call recordings (MP3, WAV, M4A, OGG, WebM)
- **Speaker Diarization**: AI identifies and separates speakers (Salesperson vs Customer) throughout the call
- **Sentiment Graph**: Interactive visualization showing engagement levels over the duration of the call
- **AI Coaching Card**: Personalized insights highlighting:
  - 3 things the salesperson did well
  - 3 missed opportunities with suggested improvements
  - Key takeaway and recommended resources
- **Call Metrics Dashboard**: Real-time metrics including talk ratio, questions asked, filler words, and more

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  components/
    AudioUploader.jsx    # Audio file upload with drag-and-drop
    Dashboard.jsx        # Main dashboard container
    TranscriptViewer.jsx # Diarized transcript with speaker labels
    SentimentGraph.jsx   # Interactive engagement/sentiment visualization
    CoachingCard.jsx     # AI-generated coaching insights
    CallMetrics.jsx      # Key call performance metrics
  utils/
    mockAnalysis.js      # Mock data generation for demo
  App.jsx               # Main application component
  index.css             # Tailwind CSS imports and base styles
  main.jsx              # React entry point
```

## Dashboard Components

### Diarized Transcript
- Color-coded speaker labels (Salesperson in purple, Customer in green)
- Timestamps for each segment
- Sentiment indicators for each statement
- Filter by speaker
- Click to expand for confidence scores and keywords

### Sentiment Graph
- Dual-line chart showing both salesperson and customer engagement
- Key moment markers (positive moments and missed opportunities)
- Hover tooltips with detailed information
- Color-coded engagement zones (High/Medium/Low)

### AI Coaching Card
- **Strengths**: 3 specific things done well with timestamps
- **Improvements**: 3 missed opportunities with suggested alternative phrases
- **Key Takeaway**: Summary coaching advice
- **Resources**: Recommended training materials

### Call Metrics
- Talk Ratio (Salesperson vs Customer)
- Questions Asked
- Average Response Time
- Filler Word Count
- Interruptions
- Positive Language Percentage

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 3
- Canvas API for sentiment visualization

## Integration Notes

In production, this platform would integrate with:
- **Speech-to-Text**: OpenAI Whisper, AssemblyAI, or Google Speech-to-Text for transcription
- **Speaker Diarization**: pyannote.audio or AssemblyAI for speaker identification
- **Sentiment Analysis**: Custom NLP models or API services
- **AI Coaching**: OpenAI GPT-4 or Anthropic Claude for generating coaching insights

## Design Principles

- Dark, professional aesthetic suitable for enterprise sales teams
- Real-time processing feedback with stage indicators
- Accessible and responsive design
- Clear visual hierarchy with actionable insights
