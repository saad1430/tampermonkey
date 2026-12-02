# Movie/TV Shows Links Aggregator

> A Tampermonkey userscript that surfaces streaming links, torrent options, trailers, and metadata for any movie or TV show — right from your **Google**, **Bing**, **Brave**, or **DuckDuckGo** search results, **IMDb**, **Trakt**, **Simkl**, **Letterboxd**, **TMDb** title pages, or **YTS**.

**Current version:** `1.12.1` (see `@version` in [`movies-tv-series.user.js`](movies-tv-series.user.js)) &nbsp;|&nbsp; **Author:** [Saad1430](https://github.com/saad1430) &nbsp;|&nbsp; **License:** [MIT](LICENSE) &nbsp;|&nbsp; **[Disclaimer](DISCLAIMER.md)**

---

## What does it do?

On **Google**, **Bing**, **Brave**, and **DuckDuckGo**, the script can automatically detect many movie/TV searches and inject an info card (with a **Search Movie/TV Info** fallback button when auto-detect does not fire).

- **TMDb & IMDb IDs** — click to copy either one instantly
- **Streaming links** — a curated list of working players, updated regularly.
- **Frontend links** — full-featured movie sites
- **Torrent links** — direct magnet links from YTS, plus shortcuts to torrent sites
- **Stremio deep-link** — opens the title in [Stremio Web](https://web.stremio.com) by default, or in the desktop app (v4 stable / v5 beta deep-link formats)
- **Download link** — a.111477.xyz directory shortcut
- **Trakt / Simkl / Letterboxd links** — jump straight to the title on [Trakt](https://app.trakt.tv), [Simkl](https://simkl.com), or [Letterboxd](https://letterboxd.com)
- **Watch Trailer** — plays the official YouTube trailer in a popup
- **Content rating** — fetches the certification (e.g. PG-13, TV-MA)
- **Compact display modes** — pick how much of the card you want to see at once: **Featured** (the curated short list), **Custom** (your own pick), **Tabbed** (links grouped into tabs), or **Full** (everything). Switch on the fly from the small icon group in the card's top-right.

For **TV shows** specifically, you also get episode controls — pick any season and episode and all the player links update automatically.

---

## Where does it work?

| Site | What happens |
|---|---|
| Google Search | Auto-detects movie/TV searches and injects the info card |
| Bing Search | Same as Google |
| Brave Search | Same as Google |
| DuckDuckGo | Same as Google |
| IMDb | Adds a **▶ Watch Now** button next to the `watchlist` button (or use **Shift+P**) |
| Trakt | Adds a **▶ Watch Now** button next to the `track` button (or use **Shift+P**) |
| Simkl | Adds a **▶ Watch Now** button next to the `Add URL` button (or use **Shift+P**) |
| Letterboxd | Adds a **▶ Watch Now** button on film pages (or use **Shift+P**) |
| YTS | Adds a **▶ Watch Now** button next to the `download` button (or use **Shift+P**) |
| TMDb  | Support coming in next versions |

---

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser (Chrome, Firefox, Edge, Safari)
2. Open [`movies-tv-series.user.js`](https://github.com/saad1430/tampermonkey/raw/main/movies-tv-series.user.js) — Tampermonkey will prompt you to install it
3. Click **Install**
4. On first run, you'll be asked for **TMDb API key(s)** — get one free at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
5. Paste your key (or multiple keys, comma-separated) and hit OK — you're done


> You can add multiple API keys (comma-separated) in the settings panel under the **TMDb API keys** section. The script rotates between them automatically, which helps avoid hitting TMDb's rate limits.

The script includes `@updateURL` and `@downloadURL` headers pointing to this repo, so Tampermonkey can check for and apply updates automatically.

---

## Settings

Press **Shift+R** on any supported page to open the settings panel.

You can also click the **⚙** floating button in the bottom-right corner when **Show settings button** is enabled in settings.

If the FAB is hidden, use **Tampermonkey → Movie/TV Shows Links Aggregator → Show/Hide settings button** to show or hide it without opening the panel (the choice is saved like other settings). **Shift+R** still opens settings even when the button is off.

Most settings apply **instantly** (the current info card re-renders on save), so you usually don’t need to refresh the page.

### Display modes

At the top of the settings panel, the **Display modes** group lets you choose how the card surfaces and how compact it should be.

- **Search engine display mode** — `Inline` (default) embeds the card directly in the search results, or `Overlay` injects a `▶ Watch Now` button at the same spot and only opens the card in a modal when you click it (handy if you don't want the card pushing results down).
- **Search layout** — only shown when the display mode is `Inline`. Controls how compact the inline card is: `Featured`, `Custom`, `Tabbed`, or `Full`. Defaults to `Featured`.
- **Overlay layout** — controls the layout used inside the `.tmdb-overlay` modal (opened from IMDb / Trakt / Simkl / Letterboxd / YTS, or from `Watch Now` on SERP). Defaults to `Full`.
- **Customize Custom layout…** — only appears when at least one of the two layouts is set to `Custom`. Opens a picker where you check exactly which links belong in your Custom list, grouped by category, with `Select all` / `Clear` per group and `Reset to Featured` in the footer.

The four layouts:

| Layout | What it shows |
|---|---|
| Featured | The curated short list (author-flagged best links). Includes a `Show all links ↓` button that temporarily expands to Full without changing your setting. |
| Custom | Your hand-picked list. Lazily seeded from Featured the first time you use it, so it starts useful and you tweak from there. Includes an `Edit picks ✎` button that opens the picker. |
| Tabbed | All links grouped into `Stream` / `Frontend` / `Torrents` / `Sites` tabs. The active tab is remembered between renders. |
| Full | Every link with its section header — the classic layout. |

You can also switch layouts directly from the card itself: a tiny four-button group (`⚡` Featured, `★` Custom, `☰` Tabbed, `≣` Full) lives at the top-right of the card and works both inline and inside the modal.

### Available toggles

| Setting | What it does |
|---|---|
| Search engine display mode / Search layout / Overlay layout | Pick `Inline` vs `Overlay` for SERP and the layout used in each (see **Display modes** above) |
| Customize Custom layout… | Opens the picker so you can choose exactly which links appear in `Custom` mode |
| Auto-detect Movies/TV | Automatically shows the card when a media search is detected (each site can be toggled seperately too) |
| Google / Bing / Brave / DuckDuckGo / IMDb / Trakt / Simkl / Letterboxd / YTS support | Turn the script on or off per supported site |
| Streaming links | The main list of watch links |
| Frontend links | Cineby, CinemaOS, ShuttleTV, Hexa, etc. |
| Torrent sites | 1337x, EZTV, LimeTorrents, TPB, etc. |
| Open links in new tab | All links in the info card open in a new tab (on by default) |
| YTS Direct Magnets | Pulls live magnet links directly from YTS (movies only) |
| "Open in Stremio" link | Shows the Stremio shortcut; choose **Web** (default, `web.stremio.com`) or **Desktop app**, and when App is selected pick **v4 (stable, default)** or **v5 (beta)** deep-link format |
| Download link | 111477 directory link (on by default) |
| Trakt link | Adds a direct app.trakt.tv link under the IMDb ID |
| Simkl link | Adds an optional Simkl search shortcut next to the IMDb ID in the card |
| Letterboxd link | Adds a Letterboxd shortcut next to Trakt/Simkl for **movies** only (`/imdb/{id}` or `/tmdb/{id}` redirect) |
| Allow changing episode number | Shows season/episode selectors for TV shows |
| Watch trailer button | Plays the official trailer in an in-page popup |
| Autoplay trailer | Auto-starts the trailer when opened (mind your volume) |
| Change result button | Lets you pick a different TMDb result if the first one is wrong (Google/Bing search only) |
| Certification | Displays the content rating (e.g. PG-13, TV-MA) |
| Transparency/Glassy mode | Makes modals and panels use a frosted-glass look |
| Theme | Switch between **TMDb**, **IMDb**, **Trakt**, **Trakt V3**, or **Custom** colours; **Reset custom colors to default** restores the built-in custom palette |
| Notifications | Toast notifications for actions and status |
| Show settings button | Shows or hides the **⚙** FAB; use the userscript menu command to toggle if you hide it |
| Debug network requests | Logs TMDb requests to the browser console (for troubleshooting) |

---

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Shift+R` | Open/close settings panel |
| `Shift+P` | Toggle the streaming links overlay on **IMDb**, **Trakt**, **Simkl**, **Letterboxd**, and **YTS** title pages (where that site’s support is enabled) |

---

## How the auto-detect works

On **Google**, **Bing**, **Brave**, and **DuckDuckGo**, the script scans the page for signals such as JSON-LD / schema.org markup, links to IMDb/TMDb/Rotten Tomatoes (and similar), and panel or snippet text that looks like a film or TV listing. If it finds a match, the info card appears automatically. If not, use **Search Movie/TV Info** with your current query. Disable auto-detect in settings if you only want the manual button.

---

## For TV shows: changing episodes

When the info card is showing for a TV show, click **"Play another episode"** to reveal season and episode dropdowns. Once you pick your episode and hit **"Update player links"**, all the streaming links in the card update to point directly to that episode. The script validates your choice against the TMDb season data first so you won't get broken links.

Torrent shortcuts that support it (like **Knaben** and **EXT**) will also show an episode-specific search link (e.g. `S03E03`) and update it when you change episodes.

---

## Notes on streaming links

The script constructs links to third-party streaming sites — it does not host any content itself. Some sites may not have every title. Availability varies by region. Use in accordance with the laws in your country.

For **torrents**, YTS magnet links are fetched live and include quality, file size, codec, audio channel info, and seeder/peer counts so you can make an informed choice before downloading.

> **Notice:** I am **not affiliated with, endorsed by, or otherwise linked to** any of the third-party sites or services whose URLs this script shows. I **only aggregate links** to pages that already exist on the public web; this project does not host, upload, or distribute any audio or video. If you have a **copyright or DMCA** issue, please contact the **actual site** that hosts or serves the content — that operator is the right party to speak to, not this repository or its author.

For a fuller statement on liability, third-party sites, and user responsibility (not legal advice), see **[DISCLAIMER.md](DISCLAIMER.md)**.

---

## Troubleshooting

**The card didn't appear automatically**
→ Click the `Search Movie/TV Info` button at the top of results. You can also try adding more specific terms to your search (e.g. "movie" or "series").

**"No API key" prompt keeps appearing**
→ Open settings with **Shift+R**, scroll to the API keys field, and paste your key there.

**Trailer says "No trailer found"**
→ TMDb doesn't have a trailer listed for that title. Check the TMDb page directly.

**Links aren't updating when I change episodes**
→ Make sure "Allow changing episode" is enabled in settings.

**Play button not showing on IMDb**
→ IMDb sometimes changes their page layout. Try pressing **Shift+P** as a fallback — it triggers the overlay directly.
  > If that happens, please open an issue in the repo or talk to me directly at [discord](https://discord.gg/sTVCTf8Qtd)

**Script does nothing on `themoviedb.org`**
→ Support is not yet available at this time. Future versions might include TMDB. 

---

## Other scripts in this repo

This repo also contains a few personal-use scripts:

- `bing-search-automation.user.js` — Automates randomized Bing searches (for rewards points)
- `twitch-drop-claim.user.js` — Auto-claims Twitch drops on the inventory page
- `swiftuploads-download-automation.user.js` — Download automation for SwiftUploads
- `yts-enhancer.user.js` — Extra enhancements for YTS pages
- `daily-visit-manager.user.js` — Opens configured URLs once per day after your first click or keypress on any page; manage the list, domain vs exact URL matching, and a pause timer from a floating panel
- `downloader-frontend.user.js` - Opens example.com#downloader and lists movie or TV episode download links. (Can be integrated into `movies-tv-series.user.js` later)
- `whatsapp-chatlist-fix.user.js` — Lets you set a custom WhatsApp Web chat-list width (20–55%) via the Tampermonkey menu, saved between visits

These are personal backups and not actively maintained or documented.

---

## Contributing

**Thank you** to everyone who has already chipped in, and to anyone thinking about it: open-source maintenance is genuinely hard for a solo author — streaming sites change URLs, search engines tweak their markup, and Trakt or IMDb revamp a page overnight. **Your contributions help keep this script useful for the whole community**, whether that is a one-line fix, a new `@match`, a clearer README note, or a careful review of someone else’s PR.

Pull requests are welcome. If you are fixing a bug, refreshing a dead link, or adapting to a layout change, please bump the userscript `@version` and describe what you changed and why in the PR so updates are easy to follow. If you are not sure where to start, open an issue with what you observed (page URL, screenshot, or console error) — that alone saves a lot of debugging time.

Issues and small PRs are equally valued. Maintainers here are **you**: the people who use the script and are willing to share a patch or a reproducible report.

---

## Special Thanks

- [FMHY](https://fmhy.net)
- Everyone who [starred the repo ⭐](https://github.com/saad1430/tampermonkey)
- [Enhancer for Youtube](https://www.mrfdev.com/enhancer-for-youtube) for being a goated extension for youtube

---

## License

This project is licensed under the **[MIT License](LICENSE)**. The copyright notice in that file reads **© 2025–2026 Saad1430 Tampermonkey scripts**.

**Disclaimer:** **[DISCLAIMER](DISCLAIMER.md)** describes how this software relates to third-party links and media, limits of liability, and that users are responsible for lawful use. It does not replace legal advice.