const ANNOUNCEMENTS = [
  {
    date: "2026-12-26",
    tag: "Update",
    title: "Squad Counter Picker, Saved Species Limits, /collection Sorting & /inspect Polish",
    body:
      "Boss Battle Counter Picker: Pull counters from your Squad alongside the 4 counter buckets—mix and match across all 5 menus when building your 6-Beast team. Set Max / Species now persists your preference per profile (default 6) and can still be adjusted anytime before a battle. " +
      "/collection Upgrades: Added sorting by Box Count and Family XP with clean count and XP displays on those views. " +
      "/records Accuracy: Fixed overall record stats to reflect your true totals instead of only what is currently in your box. " +
      "/inspect & /rename Polish: Split evolutions display ??? on the button, transfers run directly from the inspect view, and parameters now use beast_num (your Beast #, not the species ID)."
  },
  {
    date: "2026-12-21",
    tag: "Update",
    title: "Scaled Bosses & 4-Bucket Counters, Smarter /beasts & /inspect, Battle Recovery & Spawn Cleanup",
    body:
      "Boss Battles & Counters: Scaled boss levels now match your Beasts instead of a flat Lv. 50, and the 4-bucket counter picker (up to 100 picks) groups counters into 4 buckets of up to 25 to make lower-level picks easier. " +
      "/beasts, Collection & Transfers: Added sorting by IV, BP, level, or species ID (asc/desc), catch-source filters, species autocomplete/IDs, species-count sorting, evolution-ready indicators, min/max family XP in family view, independent Radiant pairing (e.g., with Missing), and selective transfers keeping one Beast ID (e.g., all Psyduck except #341). " +
      "/inspect, Catch/Hatch & Recovery: Added battle/showcase cooldowns, size records, and a direct Transfer button to /inspect; added instant Inspect and Quick Evolve on catch/hatch messages (note: /evolvable is still safer for protecting size records); added re-click Catch to resume interrupted breakout battles before despawn plus a Yes/No guard for pending battles. " +
      "Eggs, Leaderboards & Spawns: Streamlined /eggs claim-and-incubate flow, paginated leaderboards up to Top 100 with fixed totals/unique counts and Type leaderboards, finalized 5-minute / 5-spawn cleanup with a more detailed /spawnstat, and fixed Eevee evolution preview names while preserving species ID ordering after evolving."
  },
  {
    date: "2026-12-12",
    tag: "Update",
    title: "Smarter Showcases, Spawn Channel Cleanup, /spawnstats & /transfer",
    body:
      "Smarter Showcases: Updated showcase ranking (score -> higher BP -> earliest submission time) and relaxed new showcase restrictions while the Beast pool grows. " +
      "Faster Spawn Cleanup & Longer Spawns: Increased spawn duration, tuned auto-cleanup to keep the 15 most recent spawns and sweep old expired spawns after 15 minutes, and adjusted egg drop rates from breakout battles. " +
      "Added /spawnstats: Check spawn history, recent activity, and spawn rate stats for a Beast species in the server. " +
      "Improved /transfer: Added pagination for 15+ species and always displays your active filter conditions before transferring."
  },
  {
    date: "2026-12-09",
    tag: "Update",
    title: "More Eggs, Boss Commentary Fix & Smarter /evolvable",
    body:
      "Boss Battle Commentary: Fixed round-by-round boss battle commentary so encounters run cleanly. " +
      "More Eggs: Added more ways to earn eggs, including bonus egg rewards from catching random wild spawns. " +
      "Smarter /evolvable: Added exclude_size_records (default True to protect size records), exclude_radiant (default True), custom Beast # ID exclude lists, filter-scoped Evolve All, and pagination for long lists. " +
      "QOL Updates: Applied minor fixes and polish across the bot."
  },
  {
    date: "2026-12-06",
    tag: "Update",
    title: "Catch XP Curve, Boss Battles, /collection & /beasts Navigation",
    body:
      "Catch XP Curve: Rebalanced wild catch XP to scale non-linearly from 10 XP (Lv. 1) up to 1,000 XP (Lv. 50) so high-level wild catches carry stronger progression value. " +
      "Boss Battles: Added round-by-round battle commentary tracking each of your 6 Beasts across the encounter instead of a flat 5-second 6v1 recap. " +
      "New /collection Command: Added species collection tracking for both standard and radiant dexes, including In Box / Past status badges and filtering options. " +
      "/beasts Navigation: Added low-to-high and high-to-low level sorting along with an optional minimum species ID filter."
  },
  {
    date: "2026-12-03",
    tag: "Update",
    title: "Transfer Max-Level Fix, /squad & BP-Based Counter Picks",
    body:
      "Fixed /transfer so max_level filtering works as expected, added /squad setup for Family XP farming, and switched both Squad and Top 25 battle suggestions to rank by BP instead of level for cross-species comparison. " +
      "Note: Wild spawn BP shown before a breakout battle may not match the BP of the Beast you catch if you win."
  },
  {
    date: "2026-12-02",
    tag: "Update",
    title: "/beasts Formatting & /transfer Filter Tweaks",
    body:
      "Updated /beasts to display size filter indicators with an emoji and use dot spacers instead of slashes. " +
      "Expanded /transfer filters, though bulk species filtering is temporarily unsupported (one species at a time for now) and transfer wording is scheduled for a clarity pass."
  },
  {
    date: "2026-12-01",
    tag: "Feature",
    title: "Daily UTC Catch Streaks & Tiered Egg Rewards",
    body:
      "Catch at least 1 Beast each UTC day (with an open egg slot) to earn a 6h egg on Days 1–9, a 6h or 12h egg starting Day 10, and a 6h, 12h, or 24h egg starting Day 30. " +
      "Missing a UTC day resets your streak back to Day 1 (6h egg) on your next catch."
  },
  {
    date: "2026-11-30",
    tag: "Feature",
    title: "Boss Battles Are Live!",
    body:
      "Transfer spare Beasts via /transfer to earn Type Shards and claim a Boss Battle Pass every 25 shards. " +
      "Challenge heavy-hitting 2x HP Type Bosses in 6v1 showdowns to catch a Lv. 20 Boss (25+ IV floor / ~80%+ overall, 1/64 Radiant odds, and 5,000 Family XP). " +
      "Even on defeat, you earn 500 Family XP."
  },
  {
    date: "2026-11-28",
    tag: "Feature",
    title: "Automated Showcases Are Live!",
    body:
      "Showcases run 4 times a week with randomized criteria combinations. Click 'Enter the showcase' in the Showcase thread to join. " +
      "Top 3 win single-use fast hatchers (1st: 6x, 2nd: 3x, 3rd: 2x) and enter a 30-day Showcase cooldown, while every participant receives a 6h, 12h, or 24h Egg."
  },
  {
    date: "2026-11-27",
    tag: "Feature",
    title: "Eggs & Hatching System Introduced",
    body:
      "Added 6h, 12h, and 24h Eggs (up to 10 in bag). Hatched Beasts start at Lv. 20 with 25–31 IVs per stat and a 1/64 Radiant chance. " +
      "Includes 1 permanent infinite 1x hatcher plus /eggs and /eggsettings for auto-incubation every 12h and 15-minute hatch reminders."
  },
  {
    date: "2026-11-25",
    tag: "Gameplay & Event",
    title: "Breakout Catch Battles & Thanksgiving Boost Event",
    body:
      "Catches now scale with Beast level and your Family XP! When a wild Beast breaks out, send out one of your own Beasts to battle and weaken it for a capture. " +
      "Also launched the Thanksgiving Event (10x boost for Electric & Normal types + 2x overall spawn rate)."
  },
  {
    date: "2026-11-23",
    tag: "Dev Note",
    title: "Catch Rate Rework & Breakout Battle Preview",
    body:
      "Shared upcoming plans to replace guaranteed catches with Family XP + level-based catch rates and breakout battles so duplicate catches and strong counters matter."
  },
  {
    date: "2026-11-21",
    tag: "Launch",
    title: "Welcome to HundoHunt! (Closed Testing & Water Festival)",
    body:
      "Opened HundoHunt testing with wild channel spawns, IVs (0–31 per stat, 186 total), BP ratings, Radiants, Family XP leveling, server leaderboards, and the weekend 10x Water Festival boost."
  }
];
