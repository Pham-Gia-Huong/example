# 📝 COMPACT COLOR SYSTEM TEMPLATE

Đây là version **ngắn gọn, đủ dùng** cho mọi project:

```scss
// ============================================
//        COLOR SYSTEM - GENERIC TEMPLATE
// ============================================

// ============ BASE CONFIG ============
$hue: 220;  // Change this: Blue(220), Green(140), Red(10), Purple(280)

// ============ PRIMARY (Interactive: Buttons, Links, CTAs) ============
// S: 90% (High) - Eye-catching | L: 60% (Base) - Balanced
$color-primary:       hsl($hue, 90%, 60%);   // Base
$color-primary-hover: hsl($hue, 90%, 55%);   // -5% darker
$color-primary-light: hsl($hue, 90%, 95%);   // +35% for bg tints

// ============ TEXT (Content: H1→P→Labels→Helper→Placeholder) ============
// S: 20% (Low) - Neutral | L: 20-60% - Darker = More important
$color-text-heading:  hsl($hue, 20%, 20%);   // H1 - Darkest
$color-text-body:     hsl($hue, 20%, 30%);   // H2, P, TD - Standard
$color-text-label:    hsl($hue, 20%, 40%);   // Label, TH - Medium
$color-text-muted:    hsl($hue, 20%, 50%);   // Helper, timestamp - Light
$color-text-disabled: hsl($hue, 20%, 60%);   // Placeholder, disabled - Lightest

// ============ BACKGROUND (Surface: Page→Cards→Sections) ============
// S: 0-20% (Very low) - Neutral | L: 95-100% - Light
$color-bg-page:    hsl($hue, 10%, 99%);      // Page - Subtle tint
$color-bg-card:    hsl(0, 0%, 100%);         // Cards, modals - Pure white
$color-bg-hover:   hsl($hue, 20%, 98%);      // Row/item hover - Very subtle
$color-bg-section: hsl($hue, 20%, 95%);      // Table header, panel - Light gray

// ============ BORDER (UI: Dividers, Input borders) ============
// S: 20% - Neutral | L: 85-90% - Subtle to visible
$color-border-light:  hsl($hue, 20%, 90%);   // Dividers, table borders
$color-border-medium: hsl($hue, 20%, 85%);   // Input borders, cards

// ============ SEMANTIC (Status: Success→Error→Warning→Info) ============
// Different hues, S: 60-90%, L: 50% - Balanced for visibility
$color-success: hsl(140, 60%, 50%);  // Green
$color-error:   hsl(0, 70%, 55%);    // Red
$color-warning: hsl(40, 90%, 55%);   // Orange
$color-info:    hsl(200, 80%, 55%);  // Cyan

// ============ QUICK MAPPING ============
// H1              → $text-heading
// H2, P, TD       → $text-body
// Label, TH       → $text-label
// Helper, time    → $text-muted
// Placeholder     → $text-disabled
// Button bg       → $primary
// Input border    → $border-medium
// Table header bg → $bg-section
// Row hover       → $bg-hover
```

---

## **🎯 USAGE EXAMPLES (Ngắn gọn)**

```scss
// Typography
h1 { color: $color-text-heading; }      // Darkest
h2, p, td { color: $color-text-body; }  // Standard
label, th { color: $color-text-label; } // Medium
small { color: $color-text-muted; }     // Light
::placeholder { color: $color-text-disabled; } // Lightest

// Buttons
.btn-primary { background: $color-primary; color: white; }
.btn-secondary { background: $color-bg-section; color: $color-text-body; }

// Inputs
input { 
  background: $color-bg-card; 
  color: $color-text-body;
  border: 2px solid $color-border-medium;
  
  &:focus { border-color: $color-primary; }
}

// Table
thead { background: $color-bg-section; }
th { color: $color-text-label; }
td { color: $color-text-body; }
tr:hover { background: $color-bg-hover; }
```

---

## **⚡ CHEAT SHEET - 1 TRANG**

```
═══════════════════════════════════════
        COLOR DECISION TREE
═══════════════════════════════════════

ELEMENT          → VARIABLE
───────────────────────────────────────
H1               → $text-heading (20%)
H2, P, TD        → $text-body (30%)
Label, TH        → $text-label (40%)
Helper, time     → $text-muted (50%)
Placeholder      → $text-disabled (60%)

Button (CTA)     → $primary (S:90%, L:60%)
Input border     → $border-medium (85%)
Table header bg  → $bg-section (95%)
Hover bg         → $bg-hover (98%)
Card bg          → $bg-card (100%)

Success msg      → $success (Green)
Error msg        → $error (Red)
Warning          → $warning (Orange)

═══════════════════════════════════════
        FORMULA
═══════════════════════════════════════
Important → Dark (L: 20-30%)
Normal    → Medium (L: 40%)
Subtle    → Light (L: 50-60%)

Interactive → High S (90%)
Text        → Low S (20%)
Background  → Very low S (0-20%)
```

Copy template trên, chỉ cần **đổi `$hue`** là có toàn bộ color system! 🎨