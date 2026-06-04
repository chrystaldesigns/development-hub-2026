# Development Hub 2026

FSCJ Development Hub is a React, Vite, Firebase, and Firestore starter app for creating instructional design document drafts for SMEs.

## Core features

- Course and module setup form
- Instructional Materials and Module Overview generators
- Activity, assignment, discussion, quiz, project, and rubric draft generators
- QM alignment checklist
- FSCJ inspired theme using Inter and institutional colors
- Firestore save/load with localStorage fallback
- Word document export using .docx

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your Firebase web app values to `.env.local`.

## Build

```bash
npm run build
```

## Deploy to Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase use --add development-hub-2026
firebase deploy
```

## Word Document Output Styles

Development Hub exports Word documents using these default styles:

- Normal: Aptos, regular, 12 pt, 0 pt before, 8 pt after, 1.3 line spacing, no indentation.
- Heading 1: Aptos, bold, 20 pt, 12 pt before, 8 pt after, 1.15 line spacing, no indentation.
- Heading 2: Aptos, bold, 16 pt, 12 pt before, 8 pt after, 1.15 line spacing, no indentation.
- Heading 3: Aptos, bold italic, 14 pt, 12 pt before, 8 pt after, 1.15 line spacing, no indentation.
- Heading 4: Aptos, bold, 14 pt, 8 pt before, 4 pt after, 1.15 line spacing, left .25 inch indentation.
- Title: Aptos, bold, 24 pt, 12 pt before, 12 pt after, 1.3 line spacing, no indentation.
- Subtitle: Aptos, regular, 14 pt, 8 pt before, 8 pt after, 1.3 line spacing, no indentation.
- Emphasis: Aptos, italic, 12 pt, 0 pt before, 8 pt after, 1.3 line spacing, no indentation.
- Strong: Aptos, bold, 12 pt, 0 pt before, 8 pt after, 1.3 line spacing, no indentation.
- Bibliography: Aptos, bold, 12 pt, 0 pt before, 8 pt after, 1.3 line spacing, .5 inch hanging indent.
- Message Header: Aptos, regular, 11 pt, 0 pt before, 0 pt after, 1.5 line spacing, no indentation, 3 pt left paragraph border, shaded fill #E7E6E6.
