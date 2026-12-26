export const budgets = [15, 25, 50] as const;
export const styles = ["Any idea", "At home", "Going out", "Keepsake", "Long distance"] as const;
export type Budget = (typeof budgets)[number];
export type Style = (typeof styles)[number];

export type Plan = {
  id: string;
  style: Exclude<Style, "Any idea">;
  title: string;
  cap: number;
  description: string;
  steps: readonly string[];
};

export const plans: readonly Plan[] = [
  { id: "breakfast-note", style: "At home", title: "Breakfast and a little thank-you", cap: 10,
    description: "Make a favorite breakfast with a handwritten note about something they did for you.",
    steps: ["Check what ingredients you already have.", "Set aside up to $10 for a missing ingredient or pastry.", "Choose a time that suits both of you and handle the cleanup."] },
  { id: "bookshop-walk", style: "Going out", title: "Bookshop and a walk", cap: 12,
    description: "Browse a local secondhand bookshop, pick one book for each other and take a walk.",
    steps: ["Check opening hours and agree on a meeting time.", "Set a combined $12 book limit, or browse without buying.", "Choose a free walking route and check the weather."] },
  { id: "memory-card", style: "Keepsake", title: "A photo with a story", cap: 8,
    description: "Print a meaningful picture and write the story behind it on a card.",
    steps: ["Choose a photo you are both comfortable printing.", "Allow up to $8 for a print and card.", "Write a specific memory, not just a generic message."] },
  { id: "playlist-call", style: "Long distance", title: "A shared playlist and call", cap: 0,
    description: "Pick songs that remind you of each other, then listen together over a scheduled call.",
    steps: ["Choose six songs and explain why you chose each one.", "Ask for a convenient time in their time zone.", "Use music you can access legally and send the playlist privately."] },
  { id: "dessert-tasting", style: "At home", title: "Two-person dessert tasting", cap: 18,
    description: "Make an easy dessert or try three small treats and rate them on your own scorecard.",
    steps: ["Check allergies and favorite flavors.", "Limit ingredients or treats to $18 in total.", "Prepare a scorecard, set the table and enjoy without rushing."] },
  { id: "coffee-photo", style: "Going out", title: "Coffee and a photo walk", cap: 20,
    description: "Choose a favorite café and explore a nearby free spot for photos.",
    steps: ["Check menu prices before leaving.", "Budget up to $20 for two drinks and a shared snack.", "Pick a nearby route accessible to both of you."] },
  { id: "little-archive", style: "Keepsake", title: "A tiny memory archive", cap: 19,
    description: "Collect a few private memories in a small box with cards describing each one.",
    steps: ["Choose five memories, notes or ticket stubs.", "Spend up to $19 on a small box and photo prints.", "Label each memory with its date and why it mattered."] },
  { id: "coffee-apart", style: "Long distance", title: "Coffee together, from afar", cap: 20,
    description: "Arrange a video coffee date and, if welcome, send a voucher for their usual café.",
    steps: ["Confirm the café accepts gift vouchers in their location.", "Set a $20 cap including any voucher fees.", "Choose a time and bring a favorite conversation starter."] },
  { id: "dinner-together", style: "At home", title: "A dinner you plan together", cap: 36,
    description: "Cook a meal that reminds you of a favorite outing, with a menu card and time to unwind.",
    steps: ["Agree on a menu and check dietary needs.", "Set a $36 ingredient limit and reuse pantry staples.", "Do the prep and cleanup together, or take the hosting tasks yourself."] },
  { id: "museum-afternoon", style: "Going out", title: "Museum afternoon for two", cap: 40,
    description: "Visit a local museum or exhibition and take a slow walk afterward.",
    steps: ["Look up two admissions and accessible transport.", "Use $40 as the combined admission cap; reserve money for transport.", "Ask which dates work before purchasing any tickets."] },
  { id: "framed-memory", style: "Keepsake", title: "One memory, professionally printed", cap: 34,
    description: "Choose a meaningful photo and a simple frame that fits their home.",
    steps: ["Check the print size and their preferred display space.", "Use up to $34 for the print and frame.", "Attach a note describing what you remember most about the day."] },
  { id: "care-parcel", style: "Long distance", title: "A small care parcel", cap: 30,
    description: "Send a compact package with their favorite shelf-stable snack, a letter and a tiny keepsake.",
    steps: ["Check food restrictions, delivery address and carrier rules.", "Keep contents at or below $30 and price shipping before buying.", "If delivery would arrive late, send the letter digitally and agree on a later parcel."] },
];

export function extraReserve(budget: Budget) {
  return Math.ceil(budget * 0.2);
}

export function matchingPlans(budget: Budget, style: Style): Plan[] {
  return plans.filter(plan => plan.cap <= budget - extraReserve(budget) &&
    (style === "Any idea" || plan.style === style));
}

export function planText(plan: Plan, budget: Budget) {
  return [
    plan.title, plan.description,
    "Total budget: $" + budget + " USD",
    "Suggested plan cap: $" + plan.cap,
    "Remaining for extras: $" + (budget - plan.cap),
    "", "Checklist:", ...plan.steps.map((step, index) => (index + 1) + ". " + step),
    "", "These are planning caps, not live prices. Check actual costs including taxes and delivery.",
    "https://www.giftly.site/blog/valentines-day-gifts-under-50",
  ].join("\n");
}
