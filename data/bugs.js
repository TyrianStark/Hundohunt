const ROADMAP = {
  /*
  bugs: [
    { 
      badge: "Tracking",
      style: "bug",
      title: "Active Bug List Placeholder",
      desc: "Add any active bugs reported during testing here so players know what is already being fixed."
    }
  ],
  */
  improvements: [
    {
      badge: "Planned Improvement",
      style: "warn",
      title: "Boss Battle Collection-Scaled Levels",
      desc: "Replace the static Lv. 50 boss level with levels scaled to the player's Beast collection so new players aren't outmatched and veterans still get a real challenge."
    },
    {
      badge: "QOL Improvement",
      style: "warn",
      title: "Quick Evolve Button on Catch Screen",
      desc: "When a catch makes any of your Beasts eligible to evolve, show an Evolve button right on the catch screen that triggers /evolvable."
    },
    {
      badge: "QOL Improvement",
      style: "warn",
      title: "/beasts Sorting, Filtering & Family Insights",
      desc: "Replace separate high/low sort choices with metric selection (IV, BP, level, or species ID) plus ascending/descending order, add catch-source filters (battle, egg, or normal catch), support species input alongside name, display a clear count of owned Beasts, mark evolution-ready Beasts, show species counts and count sorting in the family filter, and show highest/lowest XP families."
    },
    {
      badge: "QOL Improvement",
      style: "warn",
      title: "/inspect Cooldowns, Status & Quick Actions",
      desc: "Show battle and showcase cooldown timers plus active showcase status inside /inspect, add a quick transfer option for low-IV non-radiant Beasts outside showcase filters, and include inspect actions on catch and hatch dialogs."
    },
    {
      badge: "Planned Improvement",
      style: "warn",
      title: "Dynamic Leading-Zero Padding",
      desc: "Apply dynamic leading-zero padding to Beast and species IDs across views—including /beasts and /evolvable (covering both ID and level formatting)—and verify Beast ID behavior after transfers."
    },
    {
      badge: "Planned Improvement",
      style: "warn",
      title: "Interrupted & Pending Battle Recovery",
      desc: "Add a recovery command to pull Beasts back from temporary storage after a freeze or crash, allow the catch button to re-initiate interrupted battles, and prompt with Yes/No buttons when clicking Catch during a pending or ongoing battle."
    },
    {
      badge: "QOL Improvement",
      style: "warn",
      title: "Squad vs. Top 25 Selection & Controls",
      desc: "Refine Top 25 versus squad ordering and switching, and offer separate breakout battle buttons for Squad and Top 25 while keeping switching available."
    },
    {
      badge: "Planned Improvement",
      style: "warn",
      title: "Battle Catch-Rate Cap & Shard Counters",
      desc: "Cap family XP catch-rate bonuses so nearly every encounter does not reach a 90% catch rate, and allow supplementing shard battle counter lists when including lower-BP or specific picks."
    },
    {
      badge: "QOL Improvement",
      style: "warn",
      title: "Evolution Previews & Post-Evolve Ordering",
      desc: "Keep Eevee evolution previews consistent across repeated views of the same Eevee, preserve species ID sorting after evolving instead of switching to Beast ID order, and ensure evolution view initialization looks up species data by current species ID."
    },
    {
      badge: "QOL Improvement",
      style: "warn",
      title: "/showcase Command & Selective Transfers",
      desc: "Add a /showcase slash command pointing to open showcases, and support transferring all copies of a species (such as Dittos) except a specific Beast ID."
    },
    {
      badge: "Planned Improvement",
      style: "warn",
      title: "Squad Subcommands & Feedback Announcements",
      desc: "Organize /squad into subcommands (such as add, edit, and delete) and route main announcements to the feedback channel."
    },
    {
      badge: "Planned Improvement",
      style: "warn",
      title: "Leaderboard Accuracy, Pagination & Lifetime Catches",
      desc: "Paginate leaderboards up to the top 100, fix catch and unique species counts using collection logic, track total lifetime catches per player in records, and allow filtering leaderboards by current Beast count."
    },
    {
      badge: "Planned Improvement",
      style: "warn",
      title: "Spawn Cleanup Rule Verification",
      desc: "Confirm the 15-spawn and 15-minute cleanup rules apply consistently everywhere so older expired messages do not linger under an older 30-minute threshold."
    }
  ],
  ideas: [
    {
      badge: "Upcoming Feature",
      style: "",
      title: "Legendary Hunts",
      desc: "Team up with friends to take down powerful Legendary Beasts together in group hunts."
    },
    {
      badge: "Upcoming Feature",
      style: "",
      title: "Research Tasks & Rewards",
      desc: "Add catching objectives (by type, total count, or high IV) and battle/progression tasks (breakout wins, transfers, evolutions, and hatches) with rewards like 6h/12h eggs, squad family XP, type shards, and single-use fast hatchers."
    },
    {
      badge: "Upcoming Feature",
      style: "",
      title: "Beast Locking & Activity Lock Toggles",
      desc: "Lock or favorite Beasts to block evolving, transferring, and future trading, with granular lock switches for catch battles, boss battles, and raid battles."
    },
    {
      badge: "Upcoming Feature",
      style: "",
      title: "Custom Tags & Catch-Screen Tagging",
      desc: "Let players create custom tags (such as grouping high-IV radiant Beasts) and apply or create tags directly from the catch screen."
    },
    {
      badge: "Upcoming Feature",
      style: "",
      title: "Player-to-Player Trading",
      desc: "Add trading between players so trainers can swap Beasts with one another."
    },
    {
      badge: "Upcoming Feature",
      style: "",
      title: "Species-Specific Event Boosts",
      desc: "Allow events to boost specific selected species in addition to existing type-based boosts."
    }
  ]
};
