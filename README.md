# CODE & ENGLISH ACADEMY

A mobile-friendly, dark-themed learning portal combining beginner C++ programming, English practice, staged assessments, practical tasks, and project milestones.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. No build tools or package installation are required.

## Publish with GitHub Pages
1. Create a GitHub repository named `CODE-ENGLISH-ACADEMY`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL appears in the Pages settings.

## Features
- Unified C++ and English curriculum with ten sequential stages.
- Each stage requires both subject checks and a practical task.
- Quizzes require 80% in a production system; this starter version uses one checkpoint question per subject, so the question must be answered correctly.
- Project milestone checklist.
- Responsive dark interface for desktop and mobile.
- Progress saved locally in the current browser with `localStorage`.

## Important limitations
- This is a front-end learning prototype, not a hosted learning-management system.
- Progress is stored only in the browser/device where it is used. There is no login, database, cloud sync, teacher dashboard, or server-side grade validation.
- Practical task completion is self-reported in this starter version.
- English listening audio and automatic speech assessment are not included yet.
- The Google Fonts import requires an internet connection; system fonts are used if unavailable.

## Suggested next upgrades
- Multi-question randomized exams with score thresholds.
- Code editor and safe code execution environment.
- Accounts and cloud progress sync.
- Audio-based listening and pronunciation practice.
- Teacher/admin dashboard and downloadable certificates.

## Safety
Never commit passwords, API keys, private tokens, or personal student data.
