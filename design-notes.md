my-react-app/
├── public/                     # Static assets untouched by the bundler (favicons, robots.txt)
├── src/
│   ├── assets/                 # Images, local fonts, and global stylesheets
│   ├── components/             # Reusable, atomic UI components (Button, Modal, Card)
│   ├── layouts/                # Structural page wrappers (RootLayout, AuthLayout, DashboardLayout)
│   ├── pages/                  # Route-level views (Home.jsx, Dashboard.jsx, Settings.jsx)
│   ├── router/                 # Router configuration and route definitions
│   ├── services/               # API clients, Axios instances, or external data fetchers
│   ├── store/                  # Global state management (Zustand, Redux slices, or Context providers)
│   ├── hooks/                  # Custom React hooks (useAuth, useLocalStorage)
│   ├── utils/                  # Pure helper functions, formatters, and constants
│   ├── App.jsx                 # Root application wrapper
│   ├── main.jsx                # Application entry point (ReactDOM.createRoot)
│   └── index.css               # Global styles or Tailwind CSS directives
├── .env                        # Environment variables
├── package.json
└── vite.config.js              # Build tool configuration


:root {
  /* Surface Layers */
  --bg-page: #0f172a;
  --bg-card: #1e293b;
  --bg-panel-nested: #334155;

  /* Typography */
  --color-text: #f8fafc;
  --color-text-muted: #94a3b8;
  --color-on-accent: #ffffff;

  /* Brand & Accents */
  --color-accent: #3b82f6;
  --color-accent-hover: #60a5fa;
  --color-link: #38bdf8;
  --color-link-hover: #7dd3fc;

  /* Borders & Dividers */
  --color-border: #334155;
  --color-border-accent: var(--color-accent);

  /* Status Colors */
  --color-danger: #ef4444;
  --color-success: #22c55e;

  --space-1: 0.25rem; /*  4px - Micro spacing */
  --space-2: 0.50rem; /*  8px - Tight spacing */
  --space-3: 0.75rem; /* 12px - Medium-tight */
  --space-4: 1.00rem; /* 16px - Base unit / standard padding */
  --space-6: 1.50rem; /* 24px - Section gap / card padding */
  --space-8: 2.00rem; /* 32px - Large container spacing */
  --space-12: 3.00rem; /* 48px - Page section spacing */
  --space-16: 4.00rem; /* 64px - Hero / major section layout */
}




syntax highlighting

Here's a theme in the same format as your attached one (the `react-syntax-highlighter` style object), mapped to your palette. Amber carries keywords, sky blue carries functions and links, and the rest are softer supporting hues so the code doesn't look like a rainbow.

```json
{
    "code[class*=\"language-\"]": {
        "color": "#e4e4e7",
        "fontFamily": "'JetBrains Mono', 'Fira Code', Consolas, Monaco, monospace",
        "direction": "ltr",
        "textAlign": "left",
        "whiteSpace": "pre",
        "wordSpacing": "normal",
        "wordBreak": "normal",
        "lineHeight": "1.6",
        "MozTabSize": "4",
        "OTabSize": "4",
        "tabSize": "4",
        "WebkitHyphens": "none",
        "MozHyphens": "none",
        "msHyphens": "none",
        "hyphens": "none"
    },
    "pre[class*=\"language-\"]": {
        "color": "#e4e4e7",
        "fontFamily": "'JetBrains Mono', 'Fira Code', Consolas, Monaco, monospace",
        "direction": "ltr",
        "textAlign": "left",
        "whiteSpace": "pre",
        "wordSpacing": "normal",
        "wordBreak": "normal",
        "lineHeight": "1.6",
        "MozTabSize": "4",
        "OTabSize": "4",
        "tabSize": "4",
        "WebkitHyphens": "none",
        "MozHyphens": "none",
        "msHyphens": "none",
        "hyphens": "none",
        "padding": "1em",
        "margin": ".5em 0",
        "overflow": "auto",
        "background": "#1c1c20",
        "border": "1px solid #27272a",
        "borderRadius": "8px"
    },
    "pre[class*=\"language-\"]::-moz-selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    "pre[class*=\"language-\"] ::-moz-selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    "code[class*=\"language-\"]::-moz-selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    "code[class*=\"language-\"] ::-moz-selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    "pre[class*=\"language-\"]::selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    "pre[class*=\"language-\"] ::selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    "code[class*=\"language-\"]::selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    "code[class*=\"language-\"] ::selection": {
        "color": "inherit",
        "background": "rgba(245, 158, 11, .25)"
    },
    ":not(pre) > code[class*=\"language-\"]": {
        "background": "#25252b",
        "padding": ".15em .35em",
        "borderRadius": ".3em"
    },
    "comment": {
        "color": "#8a8a94",
        "fontStyle": "italic"
    },
    "prolog": {
        "color": "#8a8a94"
    },
    "cdata": {
        "color": "#8a8a94"
    },
    "delimiter": {
        "color": "#f59e0b"
    },
    "boolean": {
        "color": "#fb923c"
    },
    "keyword": {
        "color": "#f59e0b"
    },
    "selector": {
        "color": "#f59e0b"
    },
    "important": {
        "color": "#f59e0b",
        "fontWeight": "bold"
    },
    "atrule": {
        "color": "#f59e0b"
    },
    "operator": {
        "color": "#a1a1aa"
    },
    "punctuation": {
        "color": "#a1a1aa"
    },
    "attr-name": {
        "color": "#fbbf24"
    },
    "tag": {
        "color": "#f59e0b"
    },
    "tag.punctuation": {
        "color": "#a1a1aa"
    },
    "doctype": {
        "color": "#8a8a94"
    },
    "builtin": {
        "color": "#7dd3fc"
    },
    "class-name": {
        "color": "#7dd3fc"
    },
    "entity": {
        "color": "#fb923c"
    },
    "number": {
        "color": "#fb923c"
    },
    "symbol": {
        "color": "#fb923c"
    },
    "property": {
        "color": "#c4b5fd"
    },
    "constant": {
        "color": "#fb923c"
    },
    "variable": {
        "color": "#e4e4e7"
    },
    "string": {
        "color": "#34d399"
    },
    "char": {
        "color": "#34d399"
    },
    "attr-value": {
        "color": "#34d399"
    },
    "attr-value.punctuation": {
        "color": "#34d399"
    },
    "attr-value.punctuation:first-child": {
        "color": "#a1a1aa"
    },
    "url": {
        "color": "#38bdf8",
        "textDecoration": "underline"
    },
    "function": {
        "color": "#38bdf8"
    },
    "regex": {
        "color": "#f472b6",
        "background": "rgba(244, 114, 182, .12)"
    },
    "bold": {
        "fontWeight": "bold"
    },
    "italic": {
        "fontStyle": "italic"
    },
    "inserted": {
        "background": "rgba(16, 185, 129, .15)"
    },
    "deleted": {
        "background": "rgba(239, 68, 68, .15)"
    },
    "code.language-css .token.property": {
        "color": "#e4e4e7"
    },
    "code.language-css .token.property + .token.punctuation": {
        "color": "#a1a1aa"
    },
    "code.language-css .token.id": {
        "color": "#fbbf24"
    },
    "code.language-css .token.selector > .token.class": {
        "color": "#fbbf24"
    },
    "code.language-css .token.selector > .token.attribute": {
        "color": "#fbbf24"
    },
    "code.language-css .token.selector > .token.pseudo-class": {
        "color": "#fbbf24"
    },
    "code.language-css .token.selector > .token.pseudo-element": {
        "color": "#fbbf24"
    }
}
```

**Color mapping**

| Token type | Color | Source |
|---|---|---|
| Keywords, tags, selectors | `#f59e0b` | your accent |
| Functions, URLs | `#38bdf8` | your link color |
| Built-ins, class names | `#7dd3fc` | link hover |
| Strings, attribute values | `#34d399` | lighter variant of your success green, which reads better on dark |
| Numbers, booleans, constants | `#fb923c` | warm orange, close to amber but distinguishable |
| Properties | `#c4b5fd` | soft violet, the one outside your palette, to separate object keys from everything else |
| Comments | `#8a8a94` | a notch dimmer than your muted text, italicized |
| Operators, punctuation | `#a1a1aa` | your muted text |

**Notes**

- The block background is `#1c1c20` (your card color) with your border color, so it sits cleanly on the `#141416` page. If your code blocks live inside a card already, change the background to `#25252b` so they read as nested panels.
- I added a `class-name` token, which your original lacked, because Prism emits it for classes and types.
- I added the `fontFamily` as JetBrains Mono / Fira Code first, but you can revert it to the Consolas stack if you don't load those fonts.
- If the violet feels off-brand, swap `property` to `#e4e4e7` or `#fbbf24` and it'll stay fully within your palette.