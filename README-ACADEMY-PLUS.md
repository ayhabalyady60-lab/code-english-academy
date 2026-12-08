# CODE & ENGLISH ACADEMY — Upgrade Notes

This branch adds optional learning tools while retaining the existing curriculum and progress model.

## Added features

- **Expanded assessments:** five questions for each of ten levels in both C++ and English (100 questions total). A pass requires 4/5 correct. Feedback explains each answer.
- **Focus timer:** a 25-minute study timer on the dashboard.
- **Progress backup:** export and import the browser-local progress record as JSON.
- **Search:** filter curriculum levels and project cards by text.
- **C++ practice notebook:** edit a small code sample, copy it, or download it as a .cpp file.
- **Accessibility and responsive styling:** visible keyboard focus and mobile-friendly layouts.

## How to use

Open index.html through a static web server or GitHub Pages. The added scripts and styles are loaded by index.html after the existing application scripts.

## Important limitations

- Progress is stored in the current browser using localStorage. Export/import is a manual backup, not cloud sync.
- There is no account system, server database, teacher dashboard, or multi-device synchronization in this static version.
- The C++ notebook is an editor and file exporter. It does not compile or execute C++ code in the browser.
- The English coach provides guided prompts and basic feedback; it is not an AI conversation service and does not provide full grammar correction.
- Practical task completion is self-reported by the learner. It is not independently verified.

## Suggested next engineering phase

1. Add automated browser tests for navigation, assessment scoring, unlock rules, backup validation, and mobile layouts.
2. Add a secure backend before implementing user accounts, cloud progress, teacher roles, or AI services.
3. Add a sandboxed compiler service only with server-side isolation, resource limits, and abuse controls.
4. Add teacher-authored question management and reviewed lesson content.

## Safety and preservation

All changes in this upgrade are isolated on academy/professional-upgrade-v1. The main branch remains unchanged until the pull request is reviewed and merged. No existing project files were deleted.