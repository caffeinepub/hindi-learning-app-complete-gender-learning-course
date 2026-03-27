# Hindi Learning App - Complete Gender Learning Course

## Overview
An interactive Hindi learning application focused on teaching grammatical gender (masculine vs feminine) of Hindi nouns through audio-visual activities across 5 comprehensive modules.

## Authentication
- Internet Identity login system for user data persistence
- User progress and quiz results are stored per authenticated user

## Core Features

### Home Screen
- Display all 5 modules with clear progression path
- Module unlocking system: each module unlocks after completion of the previous
- Module titles:
  - Module 1: Introduction to Gender in Hindi
  - Module 2: Gender Through Adjectives
  - Module 3: Gender Through Pronouns
  - Module 4: Gender Through Verbs
  - Module 5: Rules & Exceptions
- Progress indicators showing completion status for each module
- "Start Lesson" button for available modules

### Module 1: Introduction to Gender in Hindi
- Text-based explanation of masculine (पुल्लिंग) and feminine (स्त्रीलिंग) gender concepts
- Rule overview section explaining common patterns:
  - Words ending in –आ are typically masculine
  - Words ending in –ई are typically feminine
  - Warning about exceptions to these rules
- Interactive activity with 4 Hindi noun objects as tappable image cards: लड़का, लड़की, कमरा, साड़ी
- Each card shows the Hindi word and corresponding image
- On card tap: play audio clip saying "यह क्या है?" (What is this?)
- Present two choice buttons: "Masculine" and "Feminine"
- Immediate feedback system with green/red visual indicators and audio

### Module 2: Gender Through Adjectives
- Interactive drag-and-drop activity matching adjectives with noun images
- Adjective pairs: बड़ा/बड़ी, अच्छा/अच्छी, छोटा/छोटी, नया/नई
- Noun images: लड़का, लड़की, कमरा, साड़ी, घर, किताब
- Drag adjective cards to match with appropriate noun images based on gender agreement
- Real-time audio pronunciation for each adjective-noun combination when matched
- Immediate visual feedback with green/red indicators for correct/incorrect matches
- Multiple-choice quiz section with fill-in-the-blank questions
- Star-based scoring system (1-3 stars based on accuracy and attempts)
- Audio clips play automatically when correct matches are made

### Module 3: Gender Through Pronouns
- Click-select activity focusing on possessive pronoun agreement (मेरा/मेरी)
- Interactive scenes with clickable objects: कमरा, साड़ी, नदी, घर, किताब
- Present pronoun choices for each object: "मेरा" or "मेरी"
- Examples: "मेरा कमरा", "मेरी साड़ी", "मेरी नदी", "मेरा घर", "मेरी किताब"
- Instant visual feedback with correct/incorrect icons
- Native pronunciation audio plays for complete phrases when correct choice is selected
- Touch/tap optimized selection interface
- Progress tracking within the module

### Module 4: Gender Through Verbs
- Interactive verb ending selection activity with animated visuals
- Focus on subject-verb gender agreement with flowing water/river animations
- Present scenarios with different subjects and verb choices
- Verb ending options: –ता है (masculine) / –ती है (feminine)
- Examples: "नदी बहती है", "पानी बहता है", "लड़का आता है", "लड़की आती है"
- Animated river and water visuals to illustrate the concepts
- Fill-in-the-blank style interaction where users select proper verb endings
- Visual confirmation with animated feedback for correct/incorrect choices
- Audio pronunciation for complete sentences when correct endings are selected

### Module 5: Rules & Exceptions
- "Rule or Exception?" sorting mini-game using draggable word cards
- Word categories: rivers, water, night, sun, chair, and other examples
- Specific words: पानी, नदी, ब्रह्मपुत्र, रात, सूर्य, कुर्सी
- Two drop zones: "Follows Rule" and "Exception"
- Card-based sorting interface with drag-and-drop functionality
- Audio guidance plays when cards are picked up, providing pronunciation
- Detailed explanations appear when cards are correctly sorted
- Visual feedback with corrected audio for wrong placements
- Comprehensive review section summarizing all learned concepts from previous modules

### Audio System
- Click-to-listen functionality for all Hindi examples across all modules
- Native speaker audio clips for Hindi words, phrases, and sentences
- Audio feedback for correct/incorrect responses
- Pronunciation guides for adjective-noun combinations and verb forms
- Automatic audio playback for successful matches and completions

### Progress Tracking
- Progress bar showing completion status within each module
- Star-based scoring system (1-3 stars per activity based on accuracy)
- Overall course progress indicator
- Module-specific completion tracking
- Adaptive difficulty based on user performance

### Gamification
- Star-based scoring system across all modules
- Visual feedback for achievements
- Module unlock progression system
- Performance tracking across multiple attempts
- Reward system for consistent progress

## User Interface
- Consistent UI theme, fonts, icons, and button styles across all modules
- Bilingual interface: Hindi + English for clarity (Hindi primary, English instructional support)
- Responsive design for various screen sizes
- Drag-and-drop functionality for interactive activities
- Touch/tap optimized interactions
- Animated visual elements for engaging learning experience

## Backend Data Storage
- User progress data for all 5 modules (completion percentage, scores)
- Quiz results and attempt history for each module
- User authentication state
- Activity completion status per user per module
- Star ratings and performance metrics for each module
- Module unlock status tracking
- Individual activity scores within each module
- Drag-and-drop activity results and accuracy tracking
- Sorting game performance data

## Backend Operations
- Store and retrieve user progress data across all modules
- Save quiz results and scoring information for each module
- Manage user session data
- Track completion status for activities within each module
- Handle module unlock logic based on completion status
- Manage star ratings and performance analytics
- Store drag-and-drop activity results and user interactions
- Track sorting game performance and accuracy metrics
- Handle adaptive difficulty adjustments based on user performance
