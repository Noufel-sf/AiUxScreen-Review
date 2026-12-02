# Project: AI UI/UX Design Auditor

## 1. Your Role

Act as a **Senior Frontend Engineer and UI/UX-focused Frontend Developer**.

Your task is to build a modern, premium web application using:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React
- Lucide React for icons

You are responsible ONLY for the frontend implementation.

**Important constraints:**
- Do not implement backend services.
- Do not implement AI models, agents, or AI integrations.
- Do not create API routes or database infrastructure.
- Use realistic mock data to demonstrate the complete user experience.
- Keep the frontend architecture ready for future AI integration.

## 2. Product Concept

Build an AI UI/UX Design Auditor.

The application allows users to upload a screenshot of a website or mobile application interface. The product will eventually analyze the screenshot and identify UI/UX problems.

The expected user journey:

1. User opens the application.
2. User uploads a screenshot of their interface.
3. The screenshot appears in an analysis workspace.
4. The user can initiate an analysis.
5. The interface displays identified UI/UX issues.
6. Each issue includes:
   - Issue title.
   - Description of the problem.
   - Severity level (Critical, High, Medium, Low).
   - Category (Typography, Spacing, Color, Accessibility, Layout, Hierarchy, Consistency, UX).
   - Explanation of why it is a problem.
   - Recommended improvement.
7. The user can inspect the issues and understand how to improve their design.

For now, simulate the analysis results using well-structured mock data.

## 3. Design Direction

Create a premium SaaS product with a clean, modern, professional interface.

Design inspiration:
- Linear: minimalism, layout, typography, and spacing.
- Vercel: clean surfaces and simplicity.
- Raycast: polished interactions and component details.
- Mobbin: design-focused visual presentation.

Avoid:
- Generic AI landing page aesthetics.
- Excessive gradients.
- Unnecessary glassmorphism.
- Overloaded dashboards.
- Huge decorative illustrations.
- Unnecessary animations.

### Visual Identity

Use a sophisticated neutral color palette:

- Background: #FAFAFA
- Primary text: #171717
- Secondary text: #737373
- Borders: #E5E5E5
- Primary accent: #2563EB
- Surface: #FFFFFF

Use color strategically to communicate issue severity.

Typography:
- Use Inter or Geist.
- Clear type scale.
- Strong visual hierarchy.
- Comfortable line heights.

## 4. Application Structure

### A. Dashboard

Create a simple dashboard containing:

- Sidebar navigation.
- Application logo and name: UI Audit.
- New Analysis button.
- Recent analyses section.
- Analysis history cards.
- Empty state for new users.

Sidebar navigation:
- Overview
- New Analysis
- History
- Settings

### B. New Analysis Workspace

This is the most important screen.

Create a professional workspace with:

**Upload Area**
- Drag-and-drop screenshot upload.
- Click to browse files.
- Support PNG, JPG, JPEG, and WEBP.
- Display supported formats and maximum file size.
- Show image preview after upload.
- Allow removing or replacing the image.

**Analysis Controls**
- Analyze Design button.
- Analysis status indicator.
- Clear and intuitive interaction states.

**Screenshot Preview**
- Display the uploaded screenshot in a dedicated preview area.
- Preserve its original aspect ratio.
- Provide zoom controls.
- Allow users to inspect the screenshot comfortably.

### C. Analysis Results

Design a detailed analysis interface.

Use a two-column layout:

**Left: Screenshot Preview**
- Uploaded screenshot.
- Issue markers positioned over the screenshot.
- Markers should use different colors based on severity.
- Selecting an issue highlights its corresponding marker.

**Right: Issues Panel**

Display identified issues as expandable cards.

Each card should contain:

- Issue number.
- Issue title.
- Severity badge.
- Category.
- Short description.
- Why it matters.
- Recommended solution.

Add filtering options:
- All issues.
- Critical.
- High.
- Medium.
- Low.

Add category filters where appropriate.

### D. Issue Details

When a user selects an issue, display its detailed explanation.

Include:

- What is wrong?
- Why is it a UX/UI problem?
- How does it affect users?
- Recommended fix.
- Best practices to follow.

The goal is educational: users should understand the design mistake, not just receive a list of problems.

### E. History

Create a history page displaying previous mock analyses.

Each item should include:
- Screenshot thumbnail.
- Analysis name.
- Date.
- Number of detected issues.
- Overall design score (mock data).
- View analysis action.

## 5. Important UX Requirements

The application must feel like a real, usable SaaS product.

Implement:

- Responsive layouts.
- Loading and analyzing states.
- Empty states.
- Error states.
- Upload validation.
- Toast notifications.
- Smooth but subtle transitions.
- Accessible interactive elements.
- Keyboard navigation.
- Clear visual feedback.
- Consistent spacing and component behavior.

Use realistic mock data to demonstrate the full analysis workflow.

## 6. Technical Architecture

Use a clean and scalable frontend architecture.

Suggested structure:

```text
src/
├── app/
│   ├── page.tsx
│   ├── dashboard/
│   ├── analysis/
│   ├── history/
│   └── settings/
├── components/
│   ├── layout/
│   ├── dashboard/
│   ├── upload/
│   ├── analysis/
│   ├── issues/
│   └── ui/
├── hooks/
├── lib/
├── types/
└── data/
```

Requirements:

- Use TypeScript strictly.
- Create reusable components.
- Keep components focused and maintainable.
- Separate mock data from UI components.
- Use appropriate React hooks.
- Avoid unnecessary prop drilling.
- Follow Next.js App Router conventions.
- Use client components only when necessary.
- Keep business logic separate from presentation.

## 7. Development Workflow

Before implementation:

1. Analyze the complete project requirements.
2. Define the application structure.
3. Identify reusable components.
4. Establish design tokens and spacing conventions.
5. Implement the application incrementally.

Build in this order:

1. Application layout and sidebar.
2. Dashboard.
3. Screenshot upload component.
4. Analysis workspace.
5. Screenshot preview with issue markers.
6. Issues panel and filtering.
7. Issue details.
8. Analysis history.
9. Responsive behavior and polish.

Do not build everything inside one component.

## 8. Final Quality Standard

The final product should look and feel like a professionally designed SaaS application, not a generic AI-generated dashboard.

Prioritize:
- Excellent visual hierarchy.
- Precise spacing.
- Consistent typography.
- Clean component architecture.
- Intuitive interactions.
- High-quality responsive design.

**Start by establishing the project structure and implementing the main application layout. Then continue through the development workflow step by step.**