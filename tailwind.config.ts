module.exports = {
  content: [
    "./client/index.html",
    "./client/src/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      /* ─────────────────────────────────────────────────────────
         SEMANTIC COLOR TOKENS
         These map to CSS custom properties defined in index.css.
         Changing a token in index.css propagates everywhere
         without touching any component file.

         Usage:
           text-ink-primary        → primary text (names, headings)
           text-ink-secondary      → timestamps, subtitles
           text-ink-tertiary       → counts, icons labels
           text-ink-disabled       → disabled states
           text-ink-inverse        → text on dark/brand backgrounds
           bg-surface              → page / card background
           bg-surface-raised       → slightly elevated surfaces
           bg-surface-overlay      → chips, badges, hover tints
           border-line             → default dividers
           border-line-subtle      → very light separators
           text-brand / bg-brand   → red-600 brand color
      ───────────────────────────────────────────────────────── */
      colors: {
        /* --- Ink (text) tokens --- */
        ink: {
          primary:   "var(--color-ink-primary)",
          secondary: "var(--color-ink-secondary)",
          tertiary:  "var(--color-ink-tertiary)",
          disabled:  "var(--color-ink-disabled)",
          inverse:   "var(--color-ink-inverse)",
          "on-badge":"var(--color-ink-on-badge)",
        },

        /* --- Surface (background) tokens --- */
        surface: {
          DEFAULT: "var(--color-surface)",
          raised:   "var(--color-surface-raised)",
          overlay:  "var(--color-surface-overlay)",
          hover:    "var(--color-surface-hover)",
        },

        /* --- Line (border) tokens --- */
        line: {
          DEFAULT: "var(--color-line)",
          subtle:  "var(--color-line-subtle)",
        },

        /* --- Icon tokens --- */
        icon: {
          primary:   "var(--color-icon-primary)",
          secondary: "var(--color-icon-secondary)",
          muted:     "var(--color-icon-muted)",
        },

        /* --- Brand tokens --- */
        brand: {
          DEFAULT: "var(--color-brand)",
          hover:   "var(--color-brand-hover)",
          subtle:  "var(--color-brand-subtle)",
          muted:   "var(--color-brand-muted)",
        },

        /* --- State tokens --- */
        state: {
          "info-bg":     "var(--color-state-info-bg)",
          "info-fg":     "var(--color-state-info-fg)",
          "success-bg":  "var(--color-state-success-bg)",
          "success-fg":  "var(--color-state-success-fg)",
          "warning-bg":  "var(--color-state-warning-bg)",
          "warning-fg":  "var(--color-state-warning-fg)",
        },

        /* ── shadcn/ui compatibility tokens (keep these) ── */
        border:      "hsl(var(--border))",
        input:       "hsl(var(--input))",
        ring:        "hsl(var(--ring))",
        background:  "hsl(var(--background))",
        foreground:  "hsl(var(--foreground))",
        primary:     { DEFAULT: "hsl(var(--primary))",     foreground: "hsl(var(--primary-foreground))" },
        secondary:   { DEFAULT: "hsl(var(--secondary))",   foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted:       { DEFAULT: "hsl(var(--muted))",       foreground: "hsl(var(--muted-foreground))" },
        accent:      { DEFAULT: "hsl(var(--accent))",      foreground: "hsl(var(--accent-foreground))" },
        popover:     { DEFAULT: "hsl(var(--popover))",     foreground: "hsl(var(--popover-foreground))" },
        card:        { DEFAULT: "hsl(var(--card))",        foreground: "hsl(var(--card-foreground))" },
      },

      fontFamily: {
        /* Shorthand references to CSS var font stacks */
        heading:               "var(--font-heading)",
        body:                  "var(--font-body)",

        /* Legacy token names (keep for backwards-compat) */
        "body-regular":             "var(--body-regular-font-family)",
        "heading-3":                "var(--heading-3-font-family)",
        "heading-4":                "var(--heading-4-font-family)",
        "micro-bold":               "var(--micro-bold-font-family)",
        "micro-regular":            "var(--micro-regular-font-family)",
        "paragraph-bold":           "var(--paragraph-bold-font-family)",
        "paragraph-mini-bold":      "var(--paragraph-mini-bold-font-family)",
        "paragraph-mini-regular":   "var(--paragraph-mini-regular-font-family)",
        "paragraph-regular":        "var(--paragraph-regular-font-family)",
        "paragraph-small-bold":     "var(--paragraph-small-bold-font-family)",
        "paragraph-small-regular":  "var(--paragraph-small-regular-font-family)",
        sans: ["ui-sans-serif", "system-ui", "sans-serif", '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
      },

      boxShadow: {
        "shadow-media": "var(--shadow-media)",
        "shadow-sm":    "var(--shadow-sm)",
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      keyframes: {
        "accordion-down": { from: { height: "0" },                             to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up":   { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      "nav-wide": "1200px",
      xl: "1280px",
      "2xl": "1536px",
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
