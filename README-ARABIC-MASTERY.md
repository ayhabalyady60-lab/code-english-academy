# Arabic Mastery Learning Hub

This upgrade adds an Arabic-first C++ learning path, technical English vocabulary practice, and university-style programming questions.

## Student-facing features

- Ten structured C++ modules, from the meaning of programming and the first C++ program through variables, conditions, loops, functions, arrays, OOP, algorithms/data structures, testing, Git, and project workflow.
- Each module explains concepts in Arabic, includes an annotated C++ example, and gives a practice direction.
- A technical English glossary with Arabic translations, flashcards, reveal/hide translation, learned-word tracking, and self-testing.
- A university question practice area with immediate answer feedback and Arabic explanations.
- Responsive styling integrated into the existing Classroom view. Existing curriculum, English lessons, project studio, progress storage, and earlier assessment bank remain in place.

## University material grounding

The question bank was built from the programming course files available in the connected Library, including:
- CF117 Lab Manual 1: programming concepts, compiler/interpreter, variables, data types, constants, input/output, and introductory tasks.
- CF117 Lab Manual 2: comparison/logical operators, if/else, else-if, nested if, switch, break/continue, and lab exercises.
- CF117 Lab Manual 3: while, do-while, for, nested loops, break/continue, and loop tasks.
- CF117 Functions in C++ Lab Manual: function definitions/calls, parameters/arguments, return values, scope, pass-by-value/reference, overloading, and tasks.
- CF117 Programming Questions: problem solving, input/process/output, data types, expressions, constants, conditionals, loops, factorial, validation, and shop receipt case study.

The practice questions are adapted from these materials and include explanations. They are not claimed to be a complete archive of every university exam or every course handout.

## Learning design

Recommended sequence per topic:
1. Read the Arabic explanation.
2. Copy and understand the example manually.
3. Memorize the English terms and translate them both ways.
4. Answer the university questions without looking at the explanation.
5. Build or modify a small program and explain how it works.

## Important boundaries

- Vocabulary learned status is saved locally in this browser using localStorage.
- The question bank is a curated starter set from the files found in the Library; additional university sheets and exams can be added when available.
- This remains a static learning website. It does not yet provide accounts, cloud sync, AI tutoring, automatic C++ compilation, or instructor grading.
- Completion tracking is self-reported; the site cannot independently prove mastery.

## Preservation

The changes are isolated on `academy/arabic-mastery-v2`. No existing files are deleted. Existing files are only updated where needed to load the new module.
