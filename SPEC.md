# AI Voice Assistant - Specification Document

## 1. Project Overview

**Project Name:** Nova - AI Voice Assistant  
**Type:** Full-stack Next.js Web Application  
**Core Functionality:** Voice-enabled AI assistant that listens to user voice input, processes it through OpenRouter AI, and responds with synthesized speech  
**Target Users:** Anyone seeking a voice-powered AI assistant experience

---

## 2. UI/UX Specification

### Layout Structure

- **Page Sections:**
  - Fixed header (app title + settings toggle)
  - Main chat area (scrollable message container)
  - Fixed bottom control bar (mic button + voice toggle)

- **Responsive Breakpoints:**
  - Mobile: < 640px (single column, full width)
  - Tablet: 640px - 1024px (centered container, max-width 640px)
  - Desktop: > 1024px (centered container, max-width 640px)

### Visual Design

**Color Palette:**
- Background Primary: `#0a0a0f` (deep space black)
- Background Secondary: `#12121a` (card background)
- Background Glass: `rgba(18, 18, 26, 0.8)` (glassmorphism)
- Accent Primary: `#8b5cf6` (violet-500)
- Accent Glow: `#a78bfa` (violet-400)
- Accent Secondary: `#06b6d4` (cyan-500)
- Text Primary: `#f8fafc` (slate-50)
- Text Secondary: `#94a3b8` (slate-400)
- Text Muted: `#64748b` (slate-500)
- User Message BG: `#8b5cf6` (violet-500)
- AI Message BG: `#1e1e2e` (dark purple)
- Success: `#10b981` (emerald-500)
- Error: `#ef4444` (red-500)

**Typography:**
- Font Family: `"Outfit", sans-serif` (Google Fonts)
- Heading (App Title): 24px, font-weight 700
- Message Text: 16px, font-weight 400
- Timestamp: 12px, font-weight 400
- Button Text: 14px, font-weight 500

**Spacing System:**
- Container Padding: 16px (mobile), 24px (desktop)
- Message Gap: 12px
- Button Padding: 16px
- Border Radius: 16px (cards), 24px (buttons)

**Visual Effects:**
- Glassmorphism: `backdrop-filter: blur(12px)`
- Glow Effect: `box-shadow: 0 0 30px rgba(139, 92, 246, 0.3)`
- Pulse Animation: Keyframes for listening state
- Fade In: Message appear animation (0.3s ease)
- Typing Indicator: Dancing dots animation

### Components

**1. Header**
- App logo/title "Nova"
- Subtitle "AI Voice Assistant"
- Voice toggle switch (on/off)

**2. Chat Container**
- Scrollable message list
- Auto-scroll to bottom on new message
- User messages (right-aligned, violet bg)
- AI messages (left-aligned, dark bg)
- Timestamps on each message
- Typing indicator (3 bouncing dots)

**3. Mic Button**
- Circular button (64px)
- Default state: Violet background, mic icon
- Listening state: Pulsing red, animated rings
- Disabled state: Gray, reduced opacity
- Hover: Glow effect

**4. Voice Toggle**
- Pill-shaped toggle
- Speaker icon + "Voice" label
- On/Off visual states

**5. Settings Panel (optional)**
- API key input (masked)
- Voice selection dropdown

---

## 3. Functionality Specification

### Core Features

**A. Voice Input (Speech Recognition)**
- Use Web Speech API (`window.SpeechRecognition` or `webkitSpeechRecognition`)
- Button click starts listening
- Button click during listening stops
- Show "Listening..." with animated feedback
- Capture transcript automatically
- Handle permission denied errors
- Handle no speech detected

**B. AI Integration (OpenRouter API)**
- API Route: `/api/chat`
- Endpoint: `https://openrouter.ai/api/v1/chat/completions`
- Model: `mistralai/mistral-7b-instruct`
- Send conversation history
- Return AI response
- Handle API errors gracefully

**C. Voice Output (Speech Synthesis)**
- Use `window.speechSynthesis`
- Default voice (system default)
- Auto-play AI response
- Can toggle on/off
- Handle auto-play blocked (user interaction required)

**D. Chat UI**
- Display user message after speech ends
- Show loading state while waiting for AI
- Display AI response when received
- Scroll to latest message
- Show timestamp
- Show typing indicator during AI processing

**E. State Management**
- `messages`: Array of { role, content, timestamp }
- `isListening`: Boolean
- `isLoading`: Boolean
- `voiceEnabled`: Boolean (default true)
- `transcript`: Current recognition transcript

### User Interactions

1. **Start Listening:** Click mic button → Button animates → "Listening..." shows → Speech captured → Auto-sends to AI
2. **Stop Listening:** Click mic again → Recognition stops → Final transcript sent
3. **Receive Response:** Loading shows → AI responds → Response displayed → Voice plays (if enabled)
4. **Toggle Voice:** Click voice toggle → Enable/disable speech synthesis

### Edge Cases

- Microphone permission denied → Show error message
- No speech detected → Show "No speech detected" toast
- API error → Show error, allow retry
- Network offline → Show offline message
- Empty message → Don't send
- Auto-play blocked → Show "Click to play" button

---

## 4. Technical Architecture

### Folder Structure
```
/app
  /page.jsx         - Main page
  /layout.jsx       - Root layout
  /globals.css     - Global styles
  /api/chat/
    route.js       - AI chat API endpoint
/components
  ChatContainer.jsx
  Message.jsx
  MicButton.jsx
  VoiceToggle.jsx
  Header.jsx
  TypingIndicator.jsx
/lib
  speechRecognition.js
  speechSynthesis.js
.env.local
```

### Environment Variables
```
OPENROUTER_API_KEY=your_api_key_here
```

---

## 5. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with violet accents loads
- [ ] Glassmorphism effect visible on cards
- [ ] Mic button has glow effect on hover
- [ ] Listening state shows pulsing animation
- [ ] Messages appear with fade animation
- [ ] Typing indicator shows bouncing dots
- [ ] Responsive on mobile and desktop

### Functional Checkpoints
- [ ] Mic button starts speech recognition
- [ ] Transcript appears while speaking
- [ ] AI response loads and displays
- [ ] Voice output plays AI response
- [ ] Voice toggle enables/disables speech
- [ ] Chat history persists (in memory)
- [ ] Error states display properly

### Performance
- [ ] Page loads in < 2 seconds
- [ ] No console errors on load
- [ ] Smooth animations (60fps)