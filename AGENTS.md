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

- Keep the Mart plumbing image as a static bundled asset import so its portfolio slot cannot silently return to an empty placeholder.
- Service photographs remain directly accessible under src/assets as requested; preserve licensed reference-photo attribution and distinguish them from company project photos.
- Keep extracted portfolio stills in asset pointers and share their fallback in the image-slot registry so portfolio and managed-image views use the same photograph.
- Keep the generated plaza slab reference as a bundled import shared by the portfolio and image-slot registry, labeled illustrative rather than company work; this prevents an unavailable external still from leaving the slot empty.
- Reuse the electrical service photo and its attribution in the contact specialist panel so licensed reference imagery stays consistent without duplicate assets.
