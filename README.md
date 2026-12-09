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
- A browser-local C++ practice runner for supported beginner examples, with stdin, stdout, syntax errors, and a time limit. Code stays on the device.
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
- Full C++ compiler support for advanced topics such as OOP, filesystem, and complete STL.
- Accounts and cloud progress sync.
- Audio-based listening and pronunciation practice.
- Teacher/admin dashboard and downloadable certificates.

## Safety
Never commit passwords, API keys, private tokens, or personal student data.


## Install as an app (PWA)

The academy now includes a web app manifest, a branded app icon, an install control, and a service worker for offline caching.

1. Publish the repository with **GitHub Pages** over HTTPS (Settings → Pages → Deploy from a branch → main → / (root)).
2. Open the published HTTPS site in Chrome or Edge on Android/desktop.
3. Select **Install app** in the academy header, or use the browser menu → **Install app** / **Add to Home screen**.
4. On iPhone/iPad, open the site in Safari → Share → **Add to Home Screen**.

After installation, the academy opens in its own app window and its cached learning files can load offline after the first successful visit. Browser support and install prompts vary by device. This is an installable web app, not a Play Store APK or a native iOS package.

## In-browser C++ practice runner

The classroom includes an offline-capable practice editor powered by the JSCPP interpreter, with lesson example buttons, standard input/output, error messages, and a timeout. This is an educational subset interpreter, not a standards-complete C++ compiler: advanced OOP, filesystem, and some STL features are not supported. The interpreter is bundled locally and its license/attribution is in `JSCPP-LICENSE.txt`.

## Offline programming advisor

The **المستشار البرمجي** tab searches a bundled local knowledge base and the academy's C++ lessons. It can answer common programming questions, explain pasted code line by line using simple static rules, and perform basic arithmetic. It makes no network requests and does not run submitted code. It is a local educational helper, not a general-purpose AI model, so it may not know every question. Unknown questions receive an honest fallback. Chat messages are not saved. After the PWA has been installed/visited online once and the updated service worker has cached its files, the advisor is available offline.


## Expanded programming learning path

The academy includes an ordered, offline nineteen-lesson C++ path. Each lesson contains a complete English definition, Arabic explanation, key terms, accessible SVG diagram, line-by-line code walkthrough, hand trace table, common bugs, and independent practice. Topics include algorithm design, the source/compiler/linker pipeline, data and I/O, conditions and switch, for/while/do-while and nested loops, functions and recursion, arrays and strings, pointers and references, class lifecycles, composition/inheritance/polymorphism, files, testing, debugging, the standard library, and projects. Learners progress with previous/next controls; lesson completion is stored locally.

The offline advisor indexes these full lesson records along with the existing academy curriculum. It returns longer explanations, code walkthroughs, execution traces, common errors, and exercises for supported topics. It remains a local knowledge-base tutor; it does not use an unrestricted generative model, execute arbitrary submitted code, or send questions to a cloud service. Cloud progress sync remains disabled; local storage is the selected mode for now.

Curriculum design was informed by public international and Egyptian course outlines, then rewritten as original bilingual explanations inside this academy: [Harvard CS50 programming notes](https://cs50.harvard.edu/ap/2022/curriculum/technology/notes/programming/), [ITI MaharaTech C++ OOP course](https://maharatech.gov.eg/course/view.php?id=2206&lang=en), and [Egypt 24's C++ fundamentals outline](https://eg-24.com/courses/fundamentals-of-programming-with-c/). No lesson in the academy sends learners to those sites.

Run the lightweight content and integration checks with node verify-academy-updates.cjs.
