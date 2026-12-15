// Editorial gift-selection advice, not product testing or verified retailer specifications.
const notes: Record<string, readonly [string, string]> = {
  "2": [
    "Acrylic Paint Set",
    "A starter project for someone who enjoys making things. Check the intended surfaces and whether brushes, a palette and protective covering are included; avoid duplicating colors they already own."
  ],
  "3": [
    "Adjustable Dumbbells",
    "Useful for an adult who already strength-trains and has limited room. Compare the starting weight, adjustment increments and locking mechanism; fixed weights may be simpler for someone who uses only one or two loads."
  ],
  "4": [
    "Anker Power Bank",
    "Consider this for a commuter or traveler who needs more than a phone top-up. Check the recipient’s laptop charging requirements, cable rating, pack weight and airline carry-on battery limits before buying."
  ],
  "5": [
    "Apple AirTag",
    "A practical idea for someone who misplaces their own keys or luggage and uses compatible Apple devices. Check whether a holder is included and use it only for belongings the owner has agreed to track."
  ],
  "6": [
    "Art Marker Set",
    "Good for a hobbyist who likes coloring or illustration. Alcohol markers can bleed through ordinary paper; compare nib shapes, replacement options and suitable paper before choosing."
  ],
  "7": [
    "BBQ Tool Set",
    "Consider the grill owner who regularly cooks outdoors. Compare handle length, grip, storage and cleaning instructions; one sturdy pair of tongs may be better than a set of tools they already own."
  ],
  "8": [
    "Birthday Gift Basket",
    "A care package can suit a friend who enjoys quiet evenings. Check the actual contents, fragrance preferences, ingredient labels and delivery date; a homemade basket offers more control over what goes inside."
  ],
  "9": [
    "Bluetooth Speaker",
    "Think about where the recipient will listen: a kitchen, garden or small apartment. Check size, charging method and the exact water-resistance conditions; a compact model may be easier to carry than a louder one."
  ],
  "10": [
    "Book Light",
    "A useful idea for a reader sharing a bedroom or traveling. Compare clip size, beam direction and charging method; check whether it will grip the recipient's usual paperback or hardcover without damaging pages."
  ],
  "11": [
    "Book Stand",
    "Helpful for someone reading recipes, textbooks or music at a desk. Measure their usual book dimensions and consider page clips, stability and folding depth before purchasing."
  ],
  "12": [
    "Camping Hammock",
    "Best for someone with a suitable campsite and a place to suspend it legally. Confirm load ratings, strap requirements and campsite rules; a ground mat may be more useful where trees are unavailable."
  ],
  "13": [
    "Camping Lantern",
    "Consider a camper who needs hands-free light at a table or in a tent. Compare power source, low-light mode, hanging attachment and battery replacement; check the actual weather-resistance rating."
  ],
  "14": [
    "Chocolate Gift Box",
    "A shareable treat when you know the recipient's tastes. Check allergens, serving count, delivery temperature and expiry date; local pickup can avoid heat-related shipping problems."
  ],
  "15": [
    "Christmas Gift Basket",
    "Useful for a household that can share several snacks. Compare the actual edible contents rather than the basket size, check allergens and delivery dates, and consider a smaller bundle for someone living alone."
  ],
  "16": [
    "Christmas Mug",
    "A seasonal keepsake for a recipient who likes the character or design. Check whether the shape is comfortable to hold and whether microwave and dishwasher use are permitted."
  ],
  "17": [
    "Coffee Tumbler",
    "A good everyday upgrade for someone who carries coffee. Check cup-holder fit, lid cleaning, spill-resistance limitations and whether they prefer sipping directly or using a straw."
  ],
  "19": [
    "Couple's Mug Set",
    "A paired gift works for two people who enjoy a shared morning routine. Compare mug size, handle comfort and cleaning instructions; a matching pair may not be useful if they already have favorite mugs."
  ],
  "23": [
    "Cozy Blanket",
    "Choose a blanket for someone who enjoys reading or relaxing at home. Measure the intended bed or sofa and check fabric, washing instructions and sensitivity to textures."
  ],
  "24": [
    "DIY Craft Kit",
    "A project-based gift for a child who likes making things. Check the stated age range, supervision requirements, small parts and whether tools or glue need to be purchased separately."
  ],
  "25": [
    "Desk Organizer",
    "Useful for someone with papers and stationery spread across a work surface. Measure available desk space and check paper sizes and drawer clearance; a small tray may work better on a narrow desk."
  ],
  "26": [
    "Diamond Painting Kit",
    "A quiet project for someone who enjoys detailed crafts. Compare project size, included tools and the time commitment; choose a smaller design for a first attempt and keep small pieces away from young children."
  ],
  "27": [
    "Digital Kitchen Scale",
    "A practical gift for a baker who wants repeatable measurements. Compare maximum load, measurement increments, tare operation and screen visibility when a large bowl is on top."
  ],
  "28": [
    "Digital Photo Frame",
    "Consider this for someone who enjoys family photos but prefers not to manage prints. Check Wi-Fi setup, app requirements, storage options and photo-sharing privacy; help configure it only with permission."
  ],
  "29": [
    "Electric Milk Frother",
    "A small upgrade for someone who makes coffee at home. Check cleaning instructions, charging or battery type and the whisk attachments; a manual frother may suit someone who prefers fewer gadgets."
  ],
  "30": [
    "Ember Smart Mug",
    "Consider for someone who frequently leaves coffee unfinished at a desk. Compare mug volume, charging routine, app requirements and cleaning restrictions; an insulated mug may be simpler and less expensive."
  ],
  "31": [
    "Fashion Handbag",
    "Choose around the recipient's daily essentials rather than appearance alone. Compare interior dimensions, closure, strap length and weight, and check the return policy if the style is a surprise."
  ],
  "32": [
    "Fashion Watch",
    "A style-focused gift for someone who already wears watches. Compare bracelet sizing, dial readability, fastening and material sensitivities; check whether resizing requires a jeweler."
  ],
  "33": [
    "Fitness Tracker",
    "Suitable for someone who wants to track their own routine. Check phone compatibility, ongoing membership cost, charging needs and privacy controls; don't assume the recipient wants health tracking."
  ],
  "34": [
    "Funny Coffee Mug",
    "A lighthearted coworker gift if the joke matches their sense of humor. Check capacity, handle shape and cleaning instructions; avoid humor that could embarrass them at work."
  ],
  "35": [
    "Gaming Headset",
    "Consider a player who uses voice chat. Check compatibility with their exact console or computer, audio connector, microphone support and comfort for long sessions; avoid assuming all advertised features work on every platform."
  ],
  "36": [
    "Gaming Mouse",
    "A gift for a PC gamer who likes customizing controls. Check hand size, grip style, weight preference, connection mode and software compatibility; a familiar shape may matter more than extra buttons."
  ],
  "37": [
    "Gift Card",
    "Useful when the recipient wants to choose their own item. Verify the country, currency, redemption rules and recipient address, and add a specific suggestion in the message so it feels intentional."
  ],
  "38": [
    "Halloween Candy Box",
    "A seasonal treat for a group or movie night. Check the ingredient and allergen information, portion count and expiry; choose separately packaged alternatives when dietary needs differ."
  ],
  "39": [
    "Halloween Gift Basket",
    "A themed surprise for a friend who enjoys a movie night. Check exactly which snacks and accessories are included and whether the theme matches their tastes; a DIY basket can reduce unwanted items."
  ],
  "40": [
    "Halloween Mug",
    "A seasonal gift for someone who enjoys decorating their kitchen. Check size, handle comfort and microwave or dishwasher guidance; an everyday mug may be more useful outside October."
  ],
  "41": [
    "Halloween Socks",
    "A low-commitment seasonal gift for someone who enjoys novelty clothing. Check the actual size range, fabric, washing instructions and whether the recipient prefers crew or ankle socks."
  ],
  "93": [
    "The Children's Place Baby Matching Christmas Pajamas",
    "Consider matching pajamas only if the family enjoys the tradition. Check the child's actual size, the retailer's fit and sleepwear safety instructions, and order each family member's size separately rather than assuming a full set is included."
  ]
};

function normalized(value: string | null | undefined) { return (value ?? "").trim().toLowerCase(); }

export function isUnverifiedCatalogEntry(id: string, name: string | null | undefined) {
  // Keep placeholder and mismatched listings out of recommendations until corrected.
  return (id === "1" && normalized(name) === "amazon product") ||
    (id === "18" && normalized(name) === "couple's gift box");
}

export function giftEditorialNote(id: string, name: string | null | undefined): string | undefined {
  const note = notes[id];
  return note && normalized(note[0]) === normalized(name) ? note[1] : undefined;
}
