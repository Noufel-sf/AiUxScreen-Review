import { AuditAnalysis, AuditIssue } from "@/types/audit";

export const INITIAL_ANALYSES: AuditAnalysis[] = [
  {
    id: "audit-fintech-checkout",
    name: "AcmePay Checkout Flow",
    createdAt: "2026-12-01T14:20:00.000Z",
    imageUrl: "/mockups/fintech-checkout.svg",
    score: 68,
    platform: "Web",
    issues: [
      {
        id: "fc-1",
        number: 1,
        title: "Insufficient contrast on form placeholder text",
        description:
          "Input placeholder values use #CBD5E1 on a #FFFFFF background, yielding a 1.5:1 contrast ratio.",
        severity: "critical",
        category: "Accessibility",
        elementTarget: "Email & Card Inputs",
        whyItMatters:
          "WCAG 2.1 AA requires at least 4.5:1 contrast for normal text. Low-contrast placeholders disappear on glare-heavy displays and for users with low vision.",
        howItAffectsUsers:
          "Users scanning the form struggle to identify expected formats (such as MM/YY or CVC), leading to validation errors and checkout abandonment.",
        recommendedFix:
          "Darken placeholder text to at least #64748B (4.8:1 on white) and pair it with persistent, clearly visible field labels above every input.",
        bestPractices: [
          "Never rely on placeholder text as the sole label for an input.",
          "Target a minimum 4.5:1 contrast ratio for all instructional text.",
          "Test forms in bright ambient light and grayscale mode.",
        ],
        marker: { x: 22, y: 32 },
      },
      {
        id: "fc-2",
        number: 2,
        title: "Competing primary call-to-action buttons",
        description:
          "Two solid high-contrast buttons ('Pay $49.00' and 'Pay with Link') sit side by side with equal visual weight.",
        severity: "high",
        category: "Hierarchy",
        elementTarget: "Payment Action Row",
        whyItMatters:
          "When two adjacent actions share identical size, elevation, and solid fills, the interface forces an unnecessary cognitive pause at the moment of conversion.",
        howItAffectsUsers:
          "Shoppers hesitate over which payment method is recommended or whether 'Pay with Link' skips form validation, increasing drop-off.",
        recommendedFix:
          "Elevate 'Pay $49.00' as the sole full-width primary CTA, and demote 'Pay with Link' to an express checkout option at the top or a secondary outlined button.",
        bestPractices: [
          "Keep one clear primary action per decision step.",
          "Place express wallet buttons above the manual card form, separated by an 'Or pay with card' divider.",
        ],
        marker: { x: 32, y: 72 },
      },
      {
        id: "fc-3",
        number: 3,
        title: "Tight vertical spacing between card number and expiry row",
        description:
          "Only 2px separates the Card Number field from the Expiry/CVC row, making them read as a single merged control.",
        severity: "medium",
        category: "Spacing",
        elementTarget: "Card Information Group",
        whyItMatters:
          "Connected borders work when styled as a unified compound input, but here separate rounded corners collide with inconsistent 2px gaps.",
        howItAffectsUsers:
          "Keyboard and touch users may mis-tap between fields or miss focus rings when tabbing rapidly.",
        recommendedFix:
          "Either use a deliberate 12px gap between distinct inputs or merge them into a single shared-border compound card group with crisp 1px internal dividers.",
        bestPractices: [
          "Maintain an 8px or 12px spacing grid between independent form controls.",
          "Ensure focus outlines are never clipped by adjacent inputs.",
        ],
        marker: { x: 38, y: 44 },
      },
      {
        id: "fc-4",
        number: 4,
        title: "Illegible legal & auto-renewal disclosure",
        description:
          "The terms and auto-renewal notice is set at 10px in #CBD5E1, falling well below readable size and contrast thresholds.",
        severity: "high",
        category: "Typography",
        elementTarget: "Legal Consent Footer",
        whyItMatters:
          "Billing consent disclosures carry legal and trust weight. Hiding them in ultra-faint micro-copy erodes user trust and violates accessibility standards.",
        howItAffectsUsers:
          "Customers may feel surprised by recurring charges if they cannot comfortably read the renewal terms before paying.",
        recommendedFix:
          "Increase font size to at least 12px with #525252 text color and underline interactive policy links.",
        bestPractices: [
          "Avoid body or legal copy smaller than 12px on desktop.",
          "State billing cadence and renewal terms clearly near the Pay button.",
        ],
        marker: { x: 25, y: 79 },
      },
      {
        id: "fc-5",
        number: 5,
        title: "Promo code container looks like a disabled banner",
        description:
          "The 'Add promo code' box uses muted gray background fill without a clear interactive affordance or chevron.",
        severity: "low",
        category: "UX",
        elementTarget: "Order Summary Card",
        whyItMatters:
          "Users expect expandable promo fields to look like a clickable link or a clearly bordered input.",
        howItAffectsUsers:
          "Buyers with discount codes may hunt for where to enter them or abandon checkout to search for support.",
        recommendedFix:
          "Replace the static box with a concise 'Add promo code' text button that expands into a focused input + Apply button on click.",
        bestPractices: [
          "Keep optional discount fields collapsed by default to avoid coupon-hunting drop-off.",
          "Use clear interactive affordances (underline or plus icon) for expandable triggers.",
        ],
        marker: { x: 76, y: 58 },
      },
    ],
  },
  {
    id: "audit-saas-analytics",
    name: "MetricFlow Revenue Dashboard",
    createdAt: "2026-11-29T09:45:00.000Z",
    imageUrl: "/mockups/saas-analytics.svg",
    score: 79,
    platform: "Web",
    issues: [
      {
        id: "sa-1",
        number: 1,
        title: "Low-contrast secondary action in top header",
        description:
          "The 'Export CSV' button uses #A1A1AA text on a #F4F4F5 background (2.3:1 contrast), appearing disabled.",
        severity: "high",
        category: "Color",
        elementTarget: "Header Action Bar",
        whyItMatters:
          "Muted gray text on a light gray surface signals an inactive state, even when the action is enabled.",
        howItAffectsUsers:
          "Analysts trying to download reports may assume exporting is unavailable on their plan.",
        recommendedFix:
          "Use #18181B text on a white surface with a 1px #E4E4E7 border for secondary actions.",
        bestPractices: [
          "Reserve low-contrast muted styles strictly for genuinely disabled controls.",
          "Pair secondary buttons with crisp 1px borders for clear hit boundaries.",
        ],
        marker: { x: 85, y: 4 },
      },
      {
        id: "sa-2",
        number: 2,
        title: "X-axis chart labels are truncated and barely visible",
        description:
          "Only Jan–Jun labels are rendered in 9px #D4D4D8, leaving the second half of the 12-month bar chart unlabeled.",
        severity: "critical",
        category: "Accessibility",
        elementTarget: "MRR Bar Chart",
        whyItMatters:
          "Data visualizations without legible axis labels force users to guess time periods, undermining analytical accuracy.",
        howItAffectsUsers:
          "Executives and finance teams cannot reliably read Q3–Q4 revenue progression at a glance.",
        recommendedFix:
          "Render all 12 month abbreviations at 11px in #71717A, and add a subtle horizontal baseline rule.",
        bestPractices: [
          "Ensure chart axis labels meet at least 3:1 (ideally 4.5:1) contrast.",
          "Provide hover tooltips with exact currency values and month names.",
        ],
        marker: { x: 56, y: 65 },
      },
      {
        id: "sa-3",
        number: 3,
        title: "Uniform KPI cards lack visual priority",
        description:
          "All four top metric cards share identical typography weight, size, and framing, making MRR compete with Avg. Session.",
        severity: "medium",
        category: "Hierarchy",
        elementTarget: "KPI Summary Grid",
        whyItMatters:
          "On a Revenue Analytics page, primary financial metrics should anchor the user's attention before secondary engagement metrics.",
        howItAffectsUsers:
          "Users spend extra seconds scanning all four cards to locate the primary revenue figure.",
        recommendedFix:
          "Keep MRR and Churn visually distinct or group secondary engagement metrics in a smaller supporting strip.",
        bestPractices: [
          "Limit top-level KPI strips to 3–4 metrics directly tied to the page's primary job.",
          "Use consistent tabular numerals (`tabular-nums`) for aligned financial figures.",
        ],
        marker: { x: 31, y: 18 },
      },
    ],
  },
  {
    id: "audit-mobile-onboarding",
    name: "HabitTrack Mobile Sign-Up",
    createdAt: "2026-11-26T17:10:00.000Z",
    imageUrl: "/mockups/mobile-onboarding.svg",
    score: 64,
    platform: "Mobile",
    issues: [
      {
        id: "mo-1",
        number: 1,
        title: "Checkbox touch target is far below 44×44px minimum",
        description:
          "The Terms & Privacy checkbox measures 12×12px with no expanded hit area.",
        severity: "critical",
        category: "Accessibility",
        elementTarget: "Terms Consent Checkbox",
        whyItMatters:
          "Apple HIG and WCAG 2.2 recommend minimum touch targets of 44×44px (or 24×24px minimum CSS pixels) on mobile devices.",
        howItAffectsUsers:
          "Thumb taps frequently miss the tiny 12px box, causing repeated failed taps and frustration.",
        recommendedFix:
          "Increase the visible checkbox to 20×20px and wrap the entire label row in a 44px-tall tappable hit target.",
        bestPractices: [
          "Use at least 44×44px hit areas for all mobile interactive controls.",
          "Separate clickable 'Terms' and 'Privacy Policy' links from the checkbox toggle.",
        ],
        marker: { x: 30, y: 63 },
      },
      {
        id: "mo-2",
        number: 2,
        title: "Vague inline validation message ('Invalid input')",
        description:
          "The Work Email field displays a generic 'Invalid input' error without explaining what is missing.",
        severity: "high",
        category: "UX",
        elementTarget: "Work Email Field",
        whyItMatters:
          "Good error messages tell users what happened and how to fix it in plain language.",
        howItAffectsUsers:
          "Users who mistyped a domain or omitted '.com' have to guess why the field failed validation.",
        recommendedFix:
          "Replace 'Invalid input' with specific guidance: 'Enter a valid email address, like name@company.com.'",
        bestPractices: [
          "Validate email format on blur rather than aggressively on every keystroke.",
          "Pair red border states with an icon and a specific corrective message.",
        ],
        marker: { x: 40, y: 49 },
      },
      {
        id: "mo-3",
        number: 3,
        title: "Top-right 'Skip' link fails contrast requirements",
        description:
          "The 'Skip' button is rendered in #CBD5E1 on #FFFFFF, making it nearly invisible.",
        severity: "medium",
        category: "Color",
        elementTarget: "Top Navigation Bar",
        whyItMatters:
          "Optional onboarding exits should be subtle, not hidden.",
        howItAffectsUsers:
          "Users wanting to preview the app before creating an account may think registration is mandatory.",
        recommendedFix:
          "Use #64748B text with at least 4.5:1 contrast and a comfortable 44×44px tap target.",
        bestPractices: [
          "Subtle hierarchy should come from weight and placement, not illegible contrast.",
        ],
        marker: { x: 68, y: 13 },
      },
      {
        id: "mo-4",
        number: 4,
        title: "Inconsistent button corner radius across auth actions",
        description:
          "Input fields use 8px radius while action buttons use 10px and the app icon uses 14px without a clear scale.",
        severity: "low",
        category: "Consistency",
        elementTarget: "Auth Buttons & Inputs",
        whyItMatters:
          "Consistent border-radius tokens create visual harmony across form controls and action buttons.",
        howItAffectsUsers:
          "Subtle geometric mismatches make the interface feel less polished and cohesive.",
        recommendedFix:
          "Standardize inputs and buttons on a single 8px or 10px radius token.",
        bestPractices: [
          "Define shared radius tokens (--radius-control, --radius-card) in your design system.",
        ],
        marker: { x: 50, y: 74 },
      },
    ],
  },
];

export function generateMockAnalysisForUpload(
  fileName: string,
  imageUrl: string,
  platform: "Web" | "Mobile" | "Tablet" = "Web"
): AuditAnalysis {
  const cleanName = fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const issues: AuditIssue[] = [
    {
      id: `gen-1-${Date.now()}`,
      number: 1,
      title: "Weak contrast on secondary navigation & metadata",
      description:
        "Supporting labels and secondary navigation items appear below the recommended 4.5:1 WCAG AA contrast ratio against the surface background.",
      severity: "critical",
      category: "Accessibility",
      elementTarget: "Top Navigation & Sub-labels",
      whyItMatters:
        "Low-contrast text slows down visual scanning for all users and blocks legibility for users with color vision deficiency or low-brightness screens.",
      howItAffectsUsers:
        "Users miss key navigation cues and helper text, increasing misclicks and task completion time.",
      recommendedFix:
        "Shift muted text tokens from light gray to #525252 or #64748B on light surfaces to guarantee ≥4.5:1 contrast.",
      bestPractices: [
        "Verify all body and UI label text against WCAG 2.1 AA (4.5:1 minimum).",
        "Use font weight and size—not ultra-faint opacity—to establish secondary hierarchy.",
      ],
      marker: { x: 26, y: 18 },
    },
    {
      id: `gen-2-${Date.now()}`,
      number: 2,
      title: "Primary action lacks clear visual separation",
      description:
        "The main call-to-action sits close to secondary controls with similar padding and visual weight.",
      severity: "high",
      category: "Hierarchy",
      elementTarget: "Primary Action Area",
      whyItMatters:
        "Every screen should have an unmistakable focal point that guides the user's next step within 2 seconds.",
      howItAffectsUsers:
        "First-time users hesitate before clicking, unsure which control commits the workflow.",
      recommendedFix:
        "Give the primary CTA a distinct solid fill (#2563EB), stronger label weight, and at least 16px breathing room from secondary actions.",
      bestPractices: [
        "Limit each viewport section to one primary filled button.",
        "Use outlined or ghost styles for secondary and cancel actions.",
      ],
      marker: { x: 64, y: 34 },
    },
    {
      id: `gen-3-${Date.now()}`,
      number: 3,
      title: "Inconsistent vertical rhythm between content blocks",
      description:
        "Card padding and inter-section gaps vary between 12px, 18px, and 28px without a clear grouping rationale.",
      severity: "medium",
      category: "Spacing",
      elementTarget: "Main Content Container",
      whyItMatters:
        "Consistent spacing encodes information architecture (Gestalt proximity) so users immediately understand which elements belong together.",
      howItAffectsUsers:
        "Uneven gaps make related controls feel disconnected and increase visual clutter.",
      recommendedFix:
        "Snap all container padding and stack gaps to a strict 4px/8px scale (e.g., 16px internal padding, 24px section gaps).",
      bestPractices: [
        "Use tighter spacing (8–12px) inside a group and wider spacing (24–32px) between distinct groups.",
      ],
      marker: { x: 45, y: 54 },
    },
    {
      id: `gen-4-${Date.now()}`,
      number: 4,
      title: "Dense body copy exceeds comfortable line length",
      description:
        "Descriptive paragraphs span across the full container width without a max-width constraint, reducing scannability.",
      severity: "medium",
      category: "Typography",
      elementTarget: "Content Description Block",
      whyItMatters:
        "Lines wider than 75–80 characters force the eye to travel too far when returning to the next line.",
      howItAffectsUsers:
        "Readers lose their place mid-paragraph and are more likely to skip important instructions.",
      recommendedFix:
        "Constrain prose blocks to max-width: 65ch and set line-height to 1.5–1.6 for body copy.",
      bestPractices: [
        "Keep instructional copy between 50–75 characters per line.",
        "Break dense explanations into scannable bullet points.",
      ],
      marker: { x: 35, y: 71 },
    },
    {
      id: `gen-5-${Date.now()}`,
      number: 5,
      title: "Missing explicit empty or status feedback cue",
      description:
        "Interactive controls in the lower panel do not display clear hover/active state indicators or keyboard focus rings.",
      severity: "low",
      category: "Layout",
      elementTarget: "Lower Interactive Panel",
      whyItMatters:
        "Clear affordances and focus indicators are essential for keyboard navigation and confident interaction.",
      howItAffectsUsers:
        "Keyboard-only users cannot easily track which element currently has focus.",
      recommendedFix:
        "Add a 2px high-contrast focus ring (focus-visible) and subtle background shift on hover.",
      bestPractices: [
        "Never remove :focus-visible outlines without providing an equally visible replacement.",
      ],
      marker: { x: 74, y: 78 },
    },
  ];

  return {
    id: `audit-${Date.now()}`,
    name: cleanName || "Uploaded Interface Audit",
    createdAt: new Date().toISOString(),
    imageUrl,
    score: 74,
    platform,
    issues,
  };
}
