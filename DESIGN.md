# Design

Rules for the Barn website. The Dashboard's rules are in `DESIGN.md` in getbarn/barn. Each comment holds the date and the words the rule came from.

## Identity

- **Barn uses the Transit look: metro lines, stations, Overpass, near-black. Never use literal farm imagery (barns, wood, lamps, quilts).**
  Why: farm imagery says nothing about what Barn does.
  <!-- 2026-12-28: rejected Quilt, Lamplight and Plank, then "I'm liking the 'Transit' version!" -->

## Color

- **Page sections are white, light grey or near-black. Never use a line colour as a section background.**
  Why: it breaks from the rest of the design, and line colours stand for projects and branches.
  <!-- 2026-12-28: the blue agents section "looks very off from the theme and overall design system!" -->

## Layout

- **The branch map appears once per page. Other sections never reuse its lines or stations.**
  Why: repeating it weakens the one place it explains something.
  <!-- 2026-12-28: "let's not have the branches and pipes interface in sections other than the 2nd section!" -->
- **Every page gets a phone layout in the same change as the desktop one.**
  Why: people read it on their phone too.
  <!-- 2026-12-28: "Update dashboard for mobile view as well" -->

## Motion

- **A timed story animation counts only while all of it is on screen.** If the screen is too short to fit it, it counts while it fills at least 90% of the screen.
  Why: people miss the moment otherwise.
  <!-- 2026-12-28: "make the timer start only if the whole section is visible on the screen" -->

## Copy

- **Say "your agent", never the name of a particular AI agent product.** `npm run build` or CI checks this.
  Why: people may think Barn only works with certain agents and leave.
  <!-- 2026-12-28: "lets not specify any particular agent like t3 code" -->
- **Pitch Barn for both worktrees and AI agents, and never as an agent itself.**
  Why: agents working in parallel need what Barn provides.
  <!-- 2026-12-28: "I want to market barn as a complement to AI agents too" -->
- **A heading must make sense without the text below it. Never use a number the page hasn't explained.**
  Why: readers couldn't tell what "Leave twenty open" or "the seventeen branches you forgot about" meant.
  <!-- 2026-12-28: "What does 'Leave twenty open' even mean?" -->
- **At most two short sentences per block of text. Full reference material goes in the guides.**
  Why: visitors won't read more.
  <!-- 2026-12-28: "I don't want a lot of content that users won't read!" -->
- **Only mention features Barn supports today.** Tailscale Funnel stays out until Barn supports it.
  Why: it should be mentioned once it works, not before.
  <!-- 2026-12-28: "okay let's forget funnel for now", "I will add the support for it later and then we can mention it" -->
