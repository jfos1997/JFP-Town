# DECISIONS

Running record of every decision on JFP Studios Agent Town. Newest at the bottom of each section. "Decided" means the director said yes. "Open" means proposed but not yet approved.

## Decided

**D1 · 11/21/2026 · Project**
JFP Studios Agent Town: a pixel-art town where each JFP Studios agent lives and works, viewed as a web page on the director's own computer. Everything lives in `jfp-agent-town/`.

**D2 · 11/21/2026 · The master prompt is the plan**
The master prompt is saved verbatim as PLAN.md and Part 1 is copied into CLAUDE.md. It replaces both earlier resident lists (the six executive-intelligence agents, and the seven-role list: Content Strategist, Email, YouTube, Email Newsletter, Research, Website Management, Sales Development). The team is now: the director (Chief Human Officer), Jewel (chief of staff, town hall), 10 directors with one house each, and workers under directors.

**D3 · 11/21/2026 · No Zapier**
No agent uses Zapier for anything, read or write. All Zapier tools will be denied in the Claude Code permission rules and blocked by the safety hook. Added to CLAUDE.md as an amendment.

**D4 · 11/21/2026 · Brand palette source**
Source: "PERSONAL BRAND COLORS.png" in the Drive folder *JORDI'S BRAND GUIDELINES*. Midnight Black #000000, Charcoal Grey #545454, Light Grey #A6A6A6, Neutral White #FFFFFF, Bloody Mary (red accent, hex unreadable in the file). The logo also exists in gold, dark red and dark grey.

**D5 · 11/21/2026 · Client data stays off GitHub**
A `.gitignore` keeps runtime data (status, outputs, approvals, agent notes, local settings) out of the repository. Only code, art and planning files are committed.

**D6 · 11/29/2026 · Phase 1 started on the director's instruction ("Start the town")**
Style guide saved as STYLE-GUIDE.md. Three empty-town drafts built in code. All art so far is drawn from scratch in code, so there is no licence to record. Bloody Mary is drawn as #8A1C2B as a stand-in until O2 is answered.

## Open (need the director's answer)

- **O10 · Pick a town layout:** A Grand Square, B Main Street or C Village Green (see `town/drafts/`).

- **O1 · Where the build runs.** The cloud session can't reach the director's computer (no folder is shared). Option A: run the build in Claude Code on the director's computer (recommended). Option B: share a folder from the Claude desktop app (Settings → Claude Code → Remote Control). Until then, files are built in the cloud copy of the repo and pushed to the session's working branch (currently `claude/focused-feynman-y7s17r`).
- **O2 · Bloody Mary hex code**, and whether gold is a brand colour.
- **O3 · Usage policy.** Proposed: walking, worker chats, note swaps and meeting animations are plain code that never calls Claude. Claude runs only when the director gives a task or calls a meeting.
- **O4 · Helper uses the official `claude` command-line tool** under the subscription login, never the developer kit with copied credentials. Current Anthropic terms to be checked in Phase 0.
- **O5 · Blocks that can't be done by tool name alone.** GoHighLevel uses one general-purpose action, so the hook allows only a list of read operations. Calendar events with guests send invites, so only private holds are allowed. Agents may not run network commands in the terminal.
- **O6 · Art packs.** Proposed: LPC (Liberated Pixel Cup) for layered characters (CC-BY-SA 3.0 / GPL 3: credit required, changes must be shared under the same licence), repacked into the 4×3 walking sheet. Alternative: everything drawn from scratch in code, with no licence.
- **O7 · Colour use.** Proposed: warm natural colours for grass, stone and wood. Brand colours for buildings, signs and the interface.
- **O8 · Models.** Opus 5.5 for Jewel and directors, Fable 5.2 for consults, Sonnet 5.5 for workers. Availability on the director's plan to be checked in Phase 0.
- **O9 · Inputs still needed:** current usage % for the Day 1 log, the photo for Phase 5, and a style reference image (optional).
