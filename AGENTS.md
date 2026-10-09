<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Pages are the imported static Tranom site: body HTML lives in src/content/*.html, rendered by StaticPage; CSS/JS/images in public/assets. Why: keeps the original design exactly.
- Payments go through PaymeGate: /api/public/checkout creates the order, /api/public/paymegate-webhook re-fetches the order from PaymeGate before trusting it. Why: PaymeGate webhooks have no known signature.
