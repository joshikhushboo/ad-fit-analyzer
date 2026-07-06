
# AdFit AI – Ad-to-Landing Page Fit Analyzer

## Overview

AdFit AI is an LLM-powered tool that analyzes whether a landing page matches the promise made in an advertisement. Users can paste an ad copy and a landing page URL to receive an AI-generated CRO (Conversion Rate Optimization) report highlighting alignment, mismatches, and actionable recommendations.

This project was built using **Next.js**, **Google Gemini**, and **Jina AI Reader**.

---

## Features

* Analyze the match between ad copy and landing page content
* Extract real landing page content using Jina AI Reader
* AI-powered CRO analysis using Google Gemini
* Match score (0–100)
* Persona match analysis
* Offer match analysis
* Trust signal evaluation
* Actionable optimization recommendations
* Responsive UI built with Tailwind CSS

---

## Tech Stack

* **Frontend:** Next.js 16, React, TypeScript
* **Styling:** Tailwind CSS
* **AI Model:** Google Gemini
* **Web Content Extraction:** Jina AI Reader
* **Deployment:** Vercel

---

## How It Works

1. User enters an advertisement copy.
2. User provides a landing page URL.
3. The application retrieves the landing page content using Jina AI Reader.
4. The ad copy and landing page content are sent to Google Gemini.
5. Gemini evaluates:

   * Persona Match
   * Offer Match
   * Trust Signals
   * Overall Match Score
6. The structured analysis is displayed in an easy-to-read report.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/joshikhushboo/ad-fit-analyzer.git
```

Navigate into the project:

```bash
cd ad-fit-analyzer
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Run the development server:

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## Environment Variables

| Variable       | Description           |
| -------------- | --------------------- |
| GEMINI_API_KEY | Google Gemini API Key |

---

## Project Structure

```
app/
 ├── api/
 │    └── analyze/
 ├── page.tsx

components/
 ├── AnalysisForm.tsx
 ├── Navbar.tsx
 ├── Footer.tsx
 └── ResultCard.tsx

lib/
 └── fetchPage.ts
```

---

## Future Improvements

* Support image-based advertisements
* Landing page screenshot comparison
* Competitor analysis
* PDF report generation
* Multi-language support
* Historical analysis dashboard
* Improved scoring consistency with weighted evaluation

---

## Design Decisions

* Used **Jina AI Reader** instead of direct HTML scraping to simplify content extraction and improve reliability across websites.
* Structured Gemini responses as JSON to ensure predictable rendering in the UI.
* Focused on a clean and intuitive user experience with concise AI-generated insights.

---

## Live Demo

**Vercel:** *https://ad-fit-analyzer-self.vercel.app/*

## GitHub Repository

https://github.com/joshikhushboo/ad-fit-analyzer

---

## Author

**Khushboo Joshi**

Computer Science Engineer | Frontend Developer | AI Enthusiast
