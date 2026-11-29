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

## Localization
- Keep locale selection request-aware on the server and persist manual choices in both a cookie and local storage so SSR, metadata, and the browser stay aligned.

## Informational pages
- Keep legal and informational content as static routes under `src/routes`, share their localized rendering, and maintain sitemap entries in `public/sitemap.xml` because this project has no router-derived sitemap generator.
