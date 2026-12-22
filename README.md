# FluentPulse

Speak 1 minute. Get feedback. Watch your line go up.

FluentPulse is a simple speaking practice app for English learners. No login, no setup. Pick a topic, speak, get instant feedback on fluency, vocabulary, and grammar.

Live: https://fluentpulse-04.netlify.app

## What it does

- 110 speaking tasks across 11 categories: Daily Life, IELTS Part 1 / 2 / 3, Opinion, Storytelling, Work, Travel, Image Description, Video Description, Listen and Speak
- Levels A1 to C1 with filters
- Real-time transcription in the browser
- Instant feedback: Band, WPM, filler words, unique words, linking words, grammar notes
- Progress graph: First Band → Current Band → Improvement
- Recommended tasks based on your last feedback
- Streak tracking
- Export My Progress (CSV) - download your history
- Progress saved on your device (localStorage)

## How scoring works

Your voice is transcribed in your browser using Web Speech API. No audio is uploaded.

From the transcript we measure:
- Words and Words Per Minute (WPM)
- Filler words: um, uh, like, you know, actually, basically
- Unique words (vocabulary range)
- Linking words: because, for example, however, in my opinion
- Basic grammar checks

These are mapped to an IELTS-style band estimate to guide practice. It is not an official IELTS score.

## How to run locally

Just open `index.html` in Chrome, or use Live Server in VS Code.

Best in Chrome on desktop. Allow microphone permission when asked.

## Files

- `index.html` - layout + modals
- `app.js` - tasks, recording, transcription, scoring, progress, export
- `style.css` - styling

## Notes

- Works best in Chrome with a quiet room
- Transcription can struggle with background noise
- Progress is saved in the same browser (not in Incognito)