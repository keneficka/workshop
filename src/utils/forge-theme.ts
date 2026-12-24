import type { CSSProperties } from "react"

export const forge: Record<string, CSSProperties> = {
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
        "margin": "0",
        "overflow": "auto",
        "background": "#141416",
        "borderBottom": "1px solid #f59e0b",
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