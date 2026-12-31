# standby-sites

Standby copies of AMMS sites, kept so that a live site can be pointed somewhere that still works. These are not the live sites, and nothing on the live sites links here.

- `click-and-pick/` — copy of https://click-and-pick.vercel.app
- `luqman/` — copy of https://luqman-consulting-institute.vercel.app

Published at https://amssh4.github.io/standby-sites/

## Before switching one in

Three things to settle first. None of them is done, and switching is Ahmed's call, not a task's: a standby that exists is insurance, a standby switched in during a quiet hour is an outage nobody asked for.

1. **The forms.** Both sites post to a relative `/api/lead` path that exists only on the Vercel app. On Pages the forms do not submit. The pages, prices and links work; the form needs an endpoint.
2. **robots.txt.** The root `robots.txt` disallows all crawlers, so neither copy competes with the live site in search. Delete that one file when a copy becomes the site.
3. **Who the enquiries go to.** The Luqman copy carried `ahmedmahmoudams+luqman@outlook.com` on 36 places across its pages, which is أستاذ مساعدي's business inbox, confirmed as his on 25 December — it displays as "Ahmed Mahmoud", which is why it reads like Ahmed's. On a public mirror it was replaced with `genz-solutions@mailfence.com`. If the manager runs Luqman, his address is the correct one and the brand mailbox is a downgrade, so decide it rather than inherit it.

The Click & Pick copy had no personal address to change; it already used `genz-solutions@mailfence.com`.

Copies were taken on 31 December 2026 from the live sites. They are static: no server-side behaviour from the Vercel apps comes with them.
