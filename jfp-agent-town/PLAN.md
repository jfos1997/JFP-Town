# MASTER PROMPT: JFP STUDIOS AGENT TOWN

> Saved verbatim as given by the director on 11/21/2026. Changes approved after this date are recorded in DECISIONS.md, not edited into this file.

## How to use this prompt
- Save this whole prompt as PLAN.md in a new folder called [jfp-agent-town].
- Copy Part 1 into CLAUDE.md so the standing rules load in every session.
- Work one phase at a time. At the end of each phase, show me the result and wait for my yes before you start the next one.
- If anything in this plan can't be done the way I describe it, tell me before you build around it.

## PART 1: STANDING RULES (these never change)

### How we work
- I'm the director. I'll tell you what I want in plain words. You build it.
- Build it as a web page that runs on my own computer, inside [jfp-agent-town].
- When you finish a piece, show it to me before moving on.
- Before you create, overwrite or delete files, run anything on my computer, or spend anything, tell me in plain words what you're about to do and wait for my yes.
- Keep DECISIONS.md as a running record of every decision we make, so you remember them later.
- It is always daytime in the town. There is no night and no sleeping. People are always up and out.

### Subscription only
- Only use my Claude subscription and the services I already pay for. No API keys and no pay-per-use services.
- Before building anything that runs on its own, prove it to me. Check that no ANTHROPIC_API_KEY or other AI key is set on my computer. Show me that Claude Code is signed in with my Claude account and not an API key. Show me exactly which program runs the agents.
- The web page never calls an AI service directly. It only talks to a small helper program on my computer, and that helper runs Claude Code under my subscription.
- Warn me if a feature would burn through my Claude usage limits quickly.

### Art (no Higgsfield)
- Don't use Higgsfield or any paid image generator.
- Make the art with code, as pixel-art tiles and sprites. You may also use free, openly licensed pixel-art packs. Record each pack's license and credit line in DECISIONS.md.
- Build characters from shared layers: body, skin tone, hair, outfit, accessories and a safety vest. That way every character has the same proportions and walk cycle automatically.
- If a step would use credits on any tool I subscribe to (for example Runway or Gamma), ask me first and tell me roughly how many credits it will take.

### Build log (BUILD-LOG.md)
- Record each session's date (mm/dd/yyyy), start time, end time and what we built.
- At the start and end of each session, remind me to check my Claude usage screen and give you the numbers. Log them.
- Log it whenever I hit a usage limit or pay for extra usage. Also log any credits spent on other tools.
- When the build is done, total it all up: hours, my Claude plan, extra usage, and any credits used with their cost.

### Safety rules (never optional, enforced in code, not just in instructions)
- Email is ALWAYS a draft. No agent can send an email, a Slack message or a text.
- No agent can spend money, send money, or spend credits.
- No agent can publish, post or list anything, including Webflow, social media, LinkedIn and newsletters.
- No agent can change records in QuickBooks, Stripe or GoHighLevel. Those are read-only.
- Everything finished comes to me in an Approvals list. Only I can approve. My chief of staff, Jewel, can't approve anything for me.
- Enforce these rules with Claude Code permission deny rules and a hook that blocks those actions before they happen. Then test it in front of me: have one agent try to send a test email and show me it was blocked.
- Client information stays inside this folder and my connected tools. Nothing gets shared outside them.

## PART 2: HOW THE TEAM WORKS
- I'm at the top. I'm the Chief Human Officer, and I'm in charge.
- Next is my chief of staff, Jewel. They are my right hand. They follow me around town, take my orders, pass each one to the right director, write the Next Business Day Executive Brief, and later help me find people to hire. They live in the town hall and run on [Opus 5.5].
- Next are 10 directors. Each director owns one area of JFP Studios and one house. Directors run on [Opus 5.5]. When something is hard, they consult [Fable 5.2]. First check which models my plan allows in Claude Code, and tell me if Fable isn't available.
- Under the directors are workers. Workers are like interns: every task comes from their director, and their director checks every piece of work before it counts as done. Workers run on [Sonnet 5.5].
- Only directors get a house. There are only 10 director spots. Everyone added after that is a worker, and every worker wears a yellow safety vest.
- Directors report to Jewel. Workers report to their director.

### The 10 houses (one director each)
1. Meetings & Decisions: Otter calls, decisions, who owns what
2. Inbox & Calendar: Gmail and Google Calendar, drafts only
3. Sales Pipeline: GoHighLevel, discovery prep, proposals, opportunities
4. Content & Editorial: LinkedIn, Threads, newsletter, content ideas from calls
5. Client Delivery: Asana, deliverables, the JFP Delivery System
6. Finance & Payments: invoices and payment status, read-only
7. Operations & Records: team EOD reports, and checking Asana, Slack, Gmail and Otter against each other
8. Production: shoots, editing briefs, route maps
9. Design & Web: Webflow, mockups, brand kits
10. Research & Prospects: client research, prospect records, the relationship sprint
- The town hall belongs to Jewel.
- Where one of my existing JFP skills or agents fits a house, that director uses it. If a skill isn't installed in Claude Code, list it and ask me.

## PART 3: BUILD PHASES

### Phase 0: Setup and checks
- Create the folder, CLAUDE.md, PLAN.md, DECISIONS.md and BUILD-LOG.md.
- Log Day 1 start with today's date and time. My Claude usage right now is [X% of my plan].
- Run the subscription checks above and show me the results.
- List the connectors, skills and models available to Claude Code on my computer.
- Definition of Done:
  - All files exist, and the Day 1 start entry is logged.
  - I've seen proof that nothing uses an API key.
  - I've seen the list of connectors, skills and models.

### Phase 1: Style guide and empty town
- Write a one-paragraph style guide and save it. Every piece of art must follow it word for word. My style: [16-bit SNES pixel art, warm colors, top-down three-quarter view, light from the upper left, dark outlines, no text anywhere]. Keep it clean and premium, in JFP Studios brand colors, not cartoonish.
- Build a top-down town with NOBODY in it: 10 houses around a town square, a town hall, a fountain, grass, trees, and clear paths to every front door. Leave open ground in front of every house so people can stand in the yard.
- Make [3] quick low-detail versions so I can pick one. If I share a reference image, match its look.
- Definition of Done:
  - The style guide is saved.
  - I've picked one town layout.

### Phase 2: Houses that match their jobs
- Research each of the 10 jobs and brainstorm what would make each house's outside unique, while keeping one consistent style.
- Make sure there's a clear path to every front door. If a tree or object blocks a path, remove it.
- Definition of Done:
  - Each house is recognizable by its job.
  - Every door is reachable.

### Phase 3: Interiors
- Build one room per house. Rules for every room:
  - A standing person is one twelfth of the image height. Furniture is drawn to that scale, with open floor between pieces.
  - The room fills the whole image. The back wall is a thin strip at the top, and one door is centered in a thin wall at the bottom.
  - It should look expensive, like a hundred-thousand-dollar fit-out.
  - There are no people in the art. Characters get added on top later.
  - Each room clearly belongs to its job and has one desk and chair for its owner.
- The town hall is one big table with [12] chairs, with one chair at the head for me.
- Show me quick drafts first, then render the final versions in high resolution. Pixel art scales up crisply.
- If the interiors end up looking crisper than the town, redo the town to match them.

### Phase 4: Props and a living town
- Make props as separate pieces: benches, street lamps, barrels, crates, flower beds, bushes, fences, the fountain and a [retro pop vending machine]. Place them so the town feels lived in, and keep every path clear.
- Add code-drawn moving effects: smoke from chimneys, fire only in real fireplaces, moving water, waving flags, glowing lamps, flickering screens and a few blowing leaves. Place each one exactly where it belongs.
- Add very quiet background sound with an occasional bird.
- Then open the town in my web browser.

### Phase 5: Me and Jewel
- Make my character from this photo: [attach photo]. Use the photo only to describe my look (skin tone, hair, facial hair, glasses, outfit). Don't upload it anywhere.
- Every character gets a walking sheet: a grid of 4 rows and 3 columns, every frame the same size.
  - Row 1 walks toward the camera.
  - Row 2 walks right.
  - Row 3 walks left.
  - Row 4 walks away from the camera.
  - The 3 frames in each row are left foot forward, standing, and right foot forward. Use a big, obvious stride with swinging arms.
- Make my chief of staff, Jewel, dressed professionally, with a second sheet of them holding a phone. For now it's just the two of us.

### Phase 6: Directors
- For each house, invent a director with a different name, a personality, a small quirk and a look. Dress them professionally. No director can be named Jewel.
- Give each director a real agent setup:
  - Their own folder.
  - Short instructions covering who they are, what their job is, who they report to, and who reports to them.
  - Their own notes file, so they remember what they learn.
- Show me one director's setup before you make the rest.
- Give every director one worker with a yellow vest. No tasks yet.

### Phase 7: Movement and hover cards
- When someone is working, they walk home, go inside and sit at their desk.
- When a director isn't working, they hang out in their own yard and may pace a little.
- When I walk near someone, they stop and turn to face me.
- Workers can walk around the whole town. When they meet someone they haven't talked to that day, they stop, ask what that person is working on, and both take notes. If they've already talked today, they walk on by.
- Everyone stays on the paths, walks around each other, and never walks through walls, furniture, fences or other people.
- Nobody teleports. To go inside, they walk to the door.
- Legs move based on the actual distance walked, so nobody glides or walks in place. Everyone faces the way they're walking. Check every character so no one walks backwards.
- When I hover over a villager, show a small card with their name, one sentence on what they do, and who they report to.

### Phase 8: Town hall meetings
- Every character gets a seated pose built from their own sheet, with legs under the table. Everyone has an assigned seat, and I sit at the head.
- Add a Call Meeting button to the menu bar. When I press it, everyone walks to the town hall. When I end the meeting, directors go back to their yards, and Jewel and I stand in front of the town hall.
- During a meeting, show a resizable chat box on the left with everyone's names and pictures. It starts on "Everyone". I can click one name to talk to just that person, and make the pictures and names bigger.

### Phase 9: Connect the agents
- Build the local helper that lets the page talk to the agents through Claude Code under my subscription. Confirm the subscription checks again before turning it on.
- Add a to-do list to the toolbar. When I type a task, Jewel sees it and routes it to the right director, who does it or hands it to their worker. Finished tasks get crossed off, and when I hover over one I can see exactly what was done.
- Add an Approvals list. Everything finished waits there for me.
- Give directors access to my tools only when I ask, through my existing connectors (for example, Inbox & Calendar gets [Gmail and Google Calendar]). Show me the deny rules for each director.
- Run the safety test in front of me.

### Phase 10: Hiring
- When a director needs help, Jewel finds a candidate and brings them to the town hall. I interview them there. Nobody is hired unless I say yes.
- When I say yes:
  - Build their character from the shared layers, with a yellow vest.
  - Create their agent folder, instructions and notes file.
  - Have them walk to their director's house and start work.
- Every new hire gets one clean name, with no notes, extra words or out-loud thinking.

### Final: Wrap-up
- Total the build log: hours, Claude plan, extra usage and any credits.
- Update DECISIONS.md with the final setup.
