const COMMANDS = [
  // --- ADMIN COG ---
  {
    name: "/setspawn",
    category: "Admin",
    perm: "Administrator",
    desc: "Configure the wild Beast spawn channel for this server and optionally set a one-time Hunter role.",
    options:
      "channel (optional — required on first setup): Channel where wild Beasts spawn • " +
      "role (optional): Role given to catchers (locked permanently once set)."
  },
  {
    name: "/stopspawn",
    category: "Admin",
    perm: "Administrator",
    desc: "Stop wild Beast spawns in this server while keeping your locked Hunter role intact.",
    options: "None"
  },
  {
    name: "/leaderboard",
    category: "Admin",
    perm: "Administrator",
    desc: "Post a public server leaderboard for a chosen ranking category.",
    options:
      "category (required): ⚔️ Strongest Beast (Highest BP), 💯 Most Hundos, ✨ Most Radiants, 🎯 Most Catches, or 🏷️ Type Leader (Most of Type) • " +
      "beast_type (optional — required when Category is 'Type Leader', e.g., Water, Fire, Dragon)."
  },
  {
    name: "/startshowcase",
    category: "Admin",
    perm: "Administrator",
    desc: "Enable automated Showcases in this server.",
    options: "None"
  },
  {
    name: "/stopshowcase",
    category: "Admin",
    perm: "Administrator",
    desc: "Disable automated Showcases in this server.",
    options: "None"
  },

  // --- COMMANDS COG (PLAYER) ---
  {
    name: "/beasts",
    category: "Collection",
    desc: "View and filter your caught Beasts in this server (displays top 500 results with per-species size record highlights).",
    options:
      "name (optional): Filter by Beast name (e.g., bulbasaur, kadabra) • " +
      "family (optional): Include the entire evolution family matching your search (default: False) • " +
      "type (optional): Filter by elemental type (Normal, Fire, Water, Electric, Grass, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon) • " +
      "max_level (optional): Show Beasts at or below this level (1–100) • " +
      "sort (optional): Species ID, Newest Caught, Highest BP, Highest IV %, Highest Level, Tallest, Shortest, Heaviest, Lightest, Biggest Overall, or Smallest Overall • " +
      "filter_by (optional): All Beasts, Radiant Only, Hundo (100% IV), High IVs (95%+), or Nundo (0% IV)."
  },
  {
    name: "/inspect",
    category: "Collection",
    desc: "Inspect exact IVs, combat stats, nature, and size details for one of your Beasts.",
    options:
      "beast_id (required): The Beast ID number shown on your catch card or /beasts list."
  },
  {
    name: "/rename",
    category: "Collection",
    desc: "Give one of your Beasts a custom nickname, or leave blank to reset to its default species name.",
    options:
      "beast_id (required): The Beast ID number shown on your catch card or /beasts list • " +
      "nickname (optional): New nickname (2–24 characters), or omit to reset."
  },
  {
    name: "/records",
    category: "Collection",
    desc: "View your personal IV, level, and size records in this server.",
    options: "None"
  },
  {
    name: "/events",
    category: "World & Events",
    desc: "Check active and upcoming global boost events and spawn rates.",
    options: "None"
  },
  {
    name: "/evolvable",
    category: "Progression",
    desc: "List all of your Beasts eligible to evolve, with an interactive Evolve All option.",
    options:
      "sort_by (optional): Species ID (Default), BP (Highest First), Level (Highest First), or Beast # (Lowest First)."
  },
  {
    name: "/eggs",
    category: "Eggs",
    desc: "View your Eggs, Hatchers, and hatch any ready Eggs.",
    options: "None"
  },
  {
    name: "/eggsettings",
    category: "Eggs",
    desc: "Configure auto-hatching and egg hatch notifications in DM.",
    options:
      "auto_incubate (optional): Automatically place an Egg into your empty 1x infinite hatcher every 12h — On (Default) or Off • " +
      "egg_order (optional): Which Egg to auto-incubate first when Auto-Incubate is On — Shortest Duration First (6h -> 12h -> 24h) (Default) or Longest Duration First (24h -> 12h -> 6h) • " +
      "hatch_notifications (optional): DM you when an Egg is ready to claim — On (Default) or Off."
  },
  {
    name: "/transfer",
    category: "Progression",
    desc: "Transfer Beasts for Type Shards (25 shards of a type auto-mints 1 Lv. 50 Type Boss Pass). Radiants and active cooldowns are always protected.",
    options:
      "ids (optional): Specific Beast IDs to transfer (e.g., '12 15 18' or '12, 15, 18') • " +
      "species (optional): Species name or ID to bulk-select (e.g., 'Ditto') • " +
      "max_level (optional): Only select Beasts at or below this level • " +
      "exclude_size_records (optional): Keep smallest/biggest/tallest/shortest/heaviest/lightest per species (Default: True) • " +
      "exclude_high_iv (optional): Keep Beasts with 80%+ IVs (Default: True)."
  },
  {
    name: "/shards",
    category: "Progression",
    desc: "View your Type Shards, progress toward 25-shard Boss Passes, and owned Boss Passes.",
    options: "None"
  },
  {
    name: "/squad",
    category: "Battles",
    desc: "Set or view your preferred 6 Beast families for targeted breakout battle Family XP farming.",
    options:
      "beasts (optional): Up to 6 Beast names separated by commas (e.g., 'Bulbasaur, Charmander, Dratini') — leave empty to view your current squad • " +
      "clear (optional): Clear your saved squad (Default: False)."
  }
];
