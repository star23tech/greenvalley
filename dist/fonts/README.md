# Local font assets

The reference site uses the **Turns** typeface. Its public CSS does not provide a redistribution license, so its font binaries are intentionally not copied here.

After obtaining licensed webfont files:

1. Add `turns-regular.woff2` and `turns-semibold.woff2` to this directory.
2. Uncomment the matching rules in `src/styles/fonts.css`.
3. Preload only the critical regular face inside `<head>` in `index.html`:

```html
<link rel="preload" href="/fonts/turns-regular.woff2" as="font" type="font/woff2" crossorigin />
```

Do not preload every weight. `font-display: swap` and the metric-adjusted fallback keep text visible and reduce layout shift during loading.
