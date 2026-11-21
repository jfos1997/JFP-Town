# JFP Studios Agent Town: Standing Rules

These rules load in every session. They are Part 1 of PLAN.md, plus approved amendments at the bottom. The full plan is in PLAN.md; every decision is in DECISIONS.md. Read DECISIONS.md at the start of every session.

## How we work
- I'm the director. I'll tell you what I want in plain words. You build it.
- Build it as a web page that runs on my own computer, inside [jfp-agent-town].
- When you finish a piece, show it to me before moving on.
- Before you create, overwrite or delete files, run anything on my computer, or spend anything, tell me in plain words what you're about to do and wait for my yes.
- Keep DECISIONS.md as a running record of every decision we make, so you remember them later.
- It is always daytime in the town. There is no night and no sleeping. People are always up and out.

## Subscription only
- Only use my Claude subscription and the services I already pay for. No API keys and no pay-per-use services.
- Before building anything that runs on its own, prove it to me. Check that no ANTHROPIC_API_KEY or other AI key is set on my computer. Show me that Claude Code is signed in with my Claude account and not an API key. Show me exactly which program runs the agents.
- The web page never calls an AI service directly. It only talks to a small helper program on my computer, and that helper runs Claude Code under my subscription.
- Warn me if a feature would burn through my Claude usage limits quickly.

## Art (no Higgsfield)
- Don't use Higgsfield or any paid image generator.
- Make the art with code, as pixel-art tiles and sprites. You may also use free, openly licensed pixel-art packs. Record each pack's license and credit line in DECISIONS.md.
- Build characters from shared layers: body, skin tone, hair, outfit, accessories and a safety vest. That way every character has the same proportions and walk cycle automatically.
- If a step would use credits on any tool I subscribe to (for example Runway or Gamma), ask me first and tell me roughly how many credits it will take.

## Build log (BUILD-LOG.md)
- Record each session's date (mm/dd/yyyy), start time, end time and what we built.
- At the start and end of each session, remind me to check my Claude usage screen and give you the numbers. Log them.
- Log it whenever I hit a usage limit or pay for extra usage. Also log any credits spent on other tools.
- When the build is done, total it all up: hours, my Claude plan, extra usage, and any credits used with their cost.

## Safety rules (never optional, enforced in code, not just in instructions)
- Email is ALWAYS a draft. No agent can send an email, a Slack message or a text.
- No agent can spend money, send money, or spend credits.
- No agent can publish, post or list anything, including Webflow, social media, LinkedIn and newsletters.
- No agent can change records in QuickBooks, Stripe or GoHighLevel. Those are read-only.
- Everything finished comes to me in an Approvals list. Only I can approve. My chief of staff, Jewel, can't approve anything for me.
- Enforce these rules with Claude Code permission deny rules and a hook that blocks those actions before they happen. Then test it in front of me: have one agent try to send a test email and show me it was blocked.
- Client information stays inside this folder and my connected tools. Nothing gets shared outside them.

## Approved amendments
- **No Zapier (11/21/2026).** No agent uses Zapier for anything, read or write. Every Zapier tool is denied.
