# Rishitha Muddana

My portfolio: where I've worked, what I've built and how to reach me.

**[Open the live site](https://rishitha-muddana.github.io/)**

[![An illustrated walk through San Francisco](public/portfolio/san-francisco-day.webp)](https://rishitha-muddana.github.io/)

## Projects

Each project has its own repository and its own live site. None of their code is in here.

| Project | What it does | Live site | Code |
| --- | --- | --- | --- |
| Revenue Assurance Platform | Reconciles API usage with invoices and repairs only the records behind billing errors | [Open](https://rishitha-muddana.github.io/revenue-assurance/) | [revenue-assurance](https://github.com/rishitha-muddana/revenue-assurance) |
| AI Data Profiler | Gives AI a summary of a huge table so it can catch fields that look alike but mean different things | [Open](https://rishitha-muddana.github.io/ai-data-profiler/) | [ai-data-profiler](https://github.com/rishitha-muddana/ai-data-profiler) |
| Funded | Finds work companies already pay for, and tests if AI can do it | [Open](https://rishitha-muddana.github.io/Funded/) | [Funded](https://github.com/rishitha-muddana/Funded) |
| Exposure | Shows how news and local prices affect your budget and investments | [Open](https://rishitha-muddana.github.io/Exposure/) | [Exposure](https://github.com/rishitha-muddana/Exposure) |
| Agenda | Decides if a small business should take an order, and follows it until it's paid | [Open](https://rishitha-muddana.github.io/agenda-order-agent/) | [agenda-order-agent](https://github.com/rishitha-muddana/agenda-order-agent) |
| Try First | Tests an AI model's plan in a small pretend version before you trust it | [Open](https://rishitha-muddana.github.io/tryfirst/) | [tryfirst](https://github.com/rishitha-muddana/tryfirst) |
| AI GitHub Code Reviewer | Reviews pull requests, and proves each bug with a test that really fails | [Open](https://rishitha-muddana.github.io/ai-github-code-reviewer/) | [ai-github-code-reviewer](https://github.com/rishitha-muddana/ai-github-code-reviewer) |
| Junk Monster | A terminal game that cleans up duplicate files, big files and slow programs | [Open](https://rishitha-muddana.github.io/junkmonster/) | [junkmonster](https://github.com/rishitha-muddana/junkmonster) |
| Pixel Downloads | A browser extension that builds a pixel character while your file downloads | [Open](https://rishitha-muddana.github.io/pixel-downloads/) | [pixel-downloads](https://github.com/rishitha-muddana/pixel-downloads) |

## Run it yourself

You need [Node.js](https://nodejs.org) 20 or later.

```sh
git clone https://github.com/rishitha-muddana/rishitha-muddana.github.io.git
cd rishitha-muddana.github.io
npm install
npm run dev
```

Then open the address it shows, usually <http://localhost:5173>.

Edit [`index.html`](index.html) for the page content and search metadata. The styles, fonts, artwork and interactive script are in [`public/portfolio/`](public/portfolio/). The résumé stays at its original address under [`public/assets/`](public/assets/).

Run `npm run check` to check the source or `npm run build` to build and check the static site in `dist/`. Every push to `main` publishes that directory to GitHub Pages.
