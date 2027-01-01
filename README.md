# UK car theory test in simple English and Urdu

A free practice site for Urdu speakers who are preparing for the UK car theory test.

**Open the site:** https://asadravian.github.io/car-theory-test-demo/

## The problem

The theory test in Great Britain cannot be taken in Urdu, and translators are not allowed. Many people know how to drive safely but lose marks because of the English: words such as "unless", "except" and "must not" change the answer.

## The approach

The site teaches the driving rules and the exam English together, then slowly takes the Urdu away.

1. **Urdu always:** every line has Urdu beside or under it.
2. **Tap to see:** read the English first and open the Urdu only when needed.
3. **English only:** practise in the same language as the real test.

## Features

- A guided path of 11 steps, from first visit to test day, that fills in as you study
- Lessons for all 14 theory test topics
- 98 exam words with Urdu meanings and a quiz
- 66 road signs, road markings and traffic lights, drawn in code
- 178 multiple choice questions with a reason for each answer
- 10 animated hazard perception clips with scoring and a slow replay
- Timed mock test: 50 questions in 57 minutes, with flags and video questions
- Tap a word for its Urdu meaning, or listen to the question in English
- Installs on Android and iPhone as a web app and works offline
- Flashcards with spaced repetition, key numbers and a test day checklist

## How it is built

Plain HTML, CSS and JavaScript. There is no framework, build step, account or tracking. Progress stays in the browser.

| File | What it holds |
|---|---|
| `index.html` | Pages, styles and app logic |
| `q.js` | Questions in English and Urdu |
| `learn.js` | Lessons, exam words, road signs and links |
| `hazard.js` | Hazard clips and scoring |
| `sw.js`, `manifest.webmanifest` | Offline use and installing as an app |

To run it on your computer, download the files and open `index.html`.

The project was designed by [Muhammad Asadullah](https://github.com/asadravian) and built with the help of AI.

## Please note

- This is not a DVSA website. The questions are original practice questions, not the real DVSA questions.
- The rules were checked on GOV.UK in December 2026 and may change. Always confirm them on [GOV.UK](https://www.gov.uk/theory-test).
- Found a mistake in the Urdu or the facts? Please open an issue.
