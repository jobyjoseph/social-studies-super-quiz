# Social Studies Super Quiz

An interactive quiz application built with Next.js that allows students to test their knowledge through multiple-choice questions.

## Features

- ✅ Interactive multiple-choice questions
- ✅ Real-time progress tracking
- ✅ Instant feedback on submission
- ✅ Score calculation with percentage
- ✅ Visual indicators for correct/incorrect answers
- ✅ Retake quiz functionality
- ✅ Responsive design with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd social-studies-super-quiz
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
social-studies-super-quiz/
├── app/
│   ├── chapter-1/          # Chapter 1 quiz route
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx            # Home page
│   └── globals.css
├── data/
│   └── chapter-1.json      # Quiz questions for Chapter 1
├── pngs/
│   └── chapter-1/          # Source images for Chapter 1
└── generate-quiz-from-images.py  # OCR script
```

## Quiz Data Format

Questions are stored in JSON format in the `data/` directory:

```json
[
  {
    "id": "ch1_q001",
    "question": "Your question here?",
    "options": {
      "A": "Option A text",
      "B": "Option B text",
      "C": "Option C text",
      "D": "Option D text"
    },
    "answer": "B",
    "sourcePages": [1]
  }
]
```

## Creating New Quizzes

### Method 1: Manual Creation

1. Create a new JSON file in the `data/` directory (e.g., `chapter-2.json`)
2. Follow the question format shown above
3. Create a new route: `app/chapter-2/page.tsx`
4. Copy and modify the quiz component from Chapter 1

### Method 2: Using OCR from Images

If you have images with quiz content:

1. Place images in `pngs/chapter-X/` directory
2. Run the OCR script:

```bash
python3 generate-quiz-from-images.py
```

3. Review the extracted text in `data/chapter-X-extracted-text.txt`
4. Create questions based on the extracted content
5. Save questions in `data/chapter-X.json`

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS v4** - Utility-first CSS framework
- **Python** - For OCR processing (optional)
- **Tesseract** - OCR engine (optional)

## Current Chapters

- **Chapter 1**: ✅ 69 questions available
- **Chapter 2**: 🚧 Coming soon

## Development

To add a new chapter:

1. Create quiz data in `data/chapter-X.json`
2. Create route at `app/chapter-X/page.tsx`
3. Update home page to include link to new chapter

## Building for Production

```bash
npm run build
npm start
```

## License

This project is for educational purposes.
