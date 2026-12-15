type Article = {
  slug: string;
  category: "Holiday gifts" | "DIY gifts" | "Birthday gifts" | "Gift wrapping" | "Housewarming gifts";
  title: string;
  description: string;
  intro?: string;
  sections: readonly {
    heading: string;
    body: string | readonly string[];
    items?: readonly string[];
  }[];
  related?: readonly { href: `/${string}`; label: string }[];
};

export const christmasArticles: readonly Article[] = [
  {
    slug: "christmas-gifts-that-feel-expensive",
    category: "Holiday gifts",
    title: "Christmas Gifts That Feel Expensive but Aren’t",
    description: "Find Christmas gifts that feel special on a modest budget, from well-made kitchen tools to vintage finds you can check in person.",
    intro: "Think of the nicest thing in a kitchen drawer. It might be the little wooden spoon that feels right in your hand or the measuring spoons that actually fit through the neck of a spice jar. Those are good clues for Christmas shopping. Pick something small enough to fit your budget, then pay attention to the detail its owner will notice every time they reach for it.",
    sections: [
      {
        heading: "Upgrade one thing they reach for every week",
        body: [
          "For a friend who bakes, look for a stainless steel bench scraper with a comfortable handle and easy-to-read markings. Think about what they make. A wide blade is useful for lifting chopped nuts off a cutting board or dividing bread dough. If they mostly bake cookies, a sturdy cookie scoop might earn its drawer space faster.",
          "For someone who sets the table even for takeout, try two washable cloth napkins in a color that works with their dishes. Check how the corners are stitched and how the fabric feels when you fold it. Two is a natural number for someone who usually sets two places.",
        ],
      },
      {
        heading: "Look for one good piece at a secondhand shop",
        body: [
          "A small brass picture stand makes sense for someone who keeps postcards on the fridge. A vintage bud vase suits the friend who brings home one stem at a time. Set either piece on a flat surface to see if it wobbles. Check the vase rim for chips and, if the shop allows it, ask whether you can check that it holds water.",
          "For someone who spends Saturdays looking at maps, try a used field guide for their part of the country. Flip through for clean pages, readable illustrations, and local coverage. Tuck a paper bookmark into a page about a bird or trail they’ve mentioned. That little bit of homework does as much for the gift as the condition of the cover.",
        ],
      },
      {
        heading: "Pick the good version of something they already buy",
        body: "A single pantry item can feel like a treat when it fits the way they eat. Look at the jars or bottles they already use, or remember what they tend to order. Set a spending limit before you browse, then compare the actual size and total cost of your options.",
        items: [
          "For the friend who puts heat on everything, try a jar of chile crisp with the kind of crunch and heat they like. Check the ingredients against any dietary needs.",
          "For the chocolate baker, look at the percentage and format their favorite recipe calls for before picking a bar or bag of baking wafers.",
          "For the coworker who makes iced tea by the pitcher, choose a tea in a flavor they already enjoy and write down how you’d serve it.",
        ],
      },
      {
        heading: "Wrap it so the good detail is easy to see",
        body: "Fold the napkins together so the finished edges show when the paper opens. Keep a jar upright in a small box with paper tucked around it. Add a note that names the detail you chose, like “These fit the little spice jars you use for your Sunday baking.” One line gives the recipient a reason to pick the gift up and try it.",
      },
    ],
    related: [
      { href: "/blog/easy-gift-wrapping-ideas", label: "Easy ways to wrap a small or awkwardly shaped gift" },
      { href: "/blog/thoughtful-christmas-gifts-under-25", label: "Thoughtful Christmas gifts for a set budget" },
      { href: "/blog/gifts-for-someone-who-doesnt-want-anything", label: "Gift ideas for someone who says they don’t want anything" },
    ],
  },
  {
    slug: "gifts-for-someone-who-doesnt-want-anything",
    category: "Holiday gifts",
    title: "What to Buy Someone Who Says They Don’t Want Anything",
    description: "Take “I don’t want anything” seriously and find a Christmas gesture that fits, from a simple note to a visit they’d actually enjoy.",
    intro: "When someone says they don’t want anything for Christmas, take them at their word first. You can ask one easy follow-up if you’re close enough. “Would you rather skip gifts this year, or would you be up for doing something together?” Their answer can save you a shopping trip and spare them the awkwardness of opening a gift they asked you to skip.",
    sections: [
      {
        heading: "If they mean it, let the gift exchange go",
        body: [
          "Say, “Sounds good. I’m looking forward to seeing you.” If you want to mark the day, call them or write a short note with a specific thank-you. You could tell an aunt that you still make the soup she taught you to cook. Put the memory in the card and leave it there.",
          "Carry that agreement through to the gathering. If everyone else is exchanging presents, you can quietly check with the host ahead of time about when the gifts will come out. Respecting the request may be the part your recipient appreciates most.",
        ],
      },
      {
        heading: "If their house is already full, keep it small",
        body: [
          "Follow a preference they’ve already volunteered. If your dad talks about the rye bread he used to get across town, ask if he’d like you to bring a loaf next time you visit. If a neighbor always orders the same pastry, you might offer one when you’re already stopping at the bakery. A small amount keeps it easy to enjoy.",
          "For someone who has talked about a particular cause, ask if they’d be comfortable with a donation in their honor. Let them choose whether there’s a receipt or acknowledgment to share, and use your own contact details unless they ask otherwise.",
        ],
      },
      {
        heading: "If they miss seeing you, suggest an ordinary afternoon",
        body: [
          "Think about the visit they keep bringing up. It might be a walk on the river path, a matinee, or an hour at the garden center. Give them a real invitation they can accept or decline. “Want to get breakfast at the diner in January? I can do the 9th or the 16th, and I’ll pick you up if that helps.”",
          "For something that needs tickets, agree on a date and check practical details like access and transportation before paying. For a casual visit, a calendar reminder on your own phone is plenty. You can handle the follow-up yourself.",
        ],
      },
      {
        heading: "If they’re stretched thin, offer one specific favor",
        body: "“Let me know if you need anything” puts the next step on them. Try an offer with a clear time and an easy way to decline. “I’ll be near your place Sunday. Would it help if I took those donation boxes over?” Let them decide which boxes are ready. If the answer is no, wish them a merry Christmas and keep the rest of the visit easy.",
      },
    ],
    related: [
      { href: "/blog/christmas-gifts-that-feel-expensive", label: "How to choose one small, well-made gift" },
      { href: "/christmas-gift-ideas", label: "Giftly’s Christmas gift guide" },
    ],
  },
  {
    slug: "last-minute-christmas-gifts",
    category: "Holiday gifts",
    title: "Forgot to Buy a Christmas Gift? Here Are Some Good Ideas",
    description: "Find a last-minute Christmas gift by how much time you have, from confirmed local pickup to a digital gift or a January plan.",
    intro: "It’s Christmas Eve and you’ve just realized there’s one name left on your list. Before you open another shopping tab, work backward from the moment you’ll see them. A pickup order, an email you can send yourself, and a plan for January all solve different versions of the same problem.",
    sections: [
      {
        heading: "A few hours left? Use one confirmed stop",
        body: [
          "Think of a place you’re already passing. A bakery can make sense for a host who’d enjoy breakfast after the guests have gone home. A hobby shop might have the exact sketchbook your sister likes. For pickup, wait for a ready-to-collect message before setting out and confirm the store’s holiday hours. If you’re bringing food, check what works for the household and keep the ingredient label with the gift.",
          "A recent photo is another option when you can get to a photo counter. Pick one with a story, check that the crop keeps everyone in frame, and order only after the counter confirms when it will be ready. Slip it into a card and write a sentence about the day it was taken.",
        ],
      },
      {
        heading: "Half an hour left? Send something they can open from home",
        body: [
          "Pick a digital gift card from a place you know they use, like their neighborhood bookstore or the restaurant they always choose for lunch. Check that it works at their location and see when the seller says it will arrive. If the checkout lets you send it to yourself and forward it, that gives you a chance to confirm it landed and add your own note.",
          "Someone who’d enjoy an event may prefer an invitation. If you haven’t checked their schedule, offer two dates and buy the tickets after they choose. Say what you’ll cover so they know what you’re offering. “I’d love to take you to the afternoon show and get coffee afterward. Would either of these Saturdays work?”",
        ],
      },
      {
        heading: "Already at the gathering? Give them a plan you can keep",
        body: "Write down what you’ll do together and when you’ll follow up. An invitation to make your family’s dumpling recipe on a January Sunday is a gift you can describe in a card right now. Tell them you’ll bring the ingredients and text them with dates. A text works if you’re out of cards.",
        items: [
          "For a host, offer dinner at your place after the holiday and name a dish they like.",
          "For a friend who’s been meaning to go to the used-book sale, offer a ride and an afternoon together.",
          "For a relative who lives far away, send an invitation to a video call to talk through a recipe or look at family photos together.",
        ],
      },
      {
        heading: "If the gift is already on its way, say so",
        body: "Give them a card with one clue about what you picked and tell them you’ll send an update when you have a delivery date. You can keep the message simple. “I found something for your garden. It’s still on the way, and I’ll let you know when it’s here.” Then let the conversation move on to Christmas dinner.",
      },
    ],
    related: [
      { href: "/christmas-gift-ideas", label: "Browse the Christmas gift guide by recipient and budget" },
      { href: "/blog/easy-gift-wrapping-ideas", label: "Quick gift wrapping with supplies you have at home" },
      { href: "/blog/gifts-for-someone-who-doesnt-want-anything", label: "What to do when someone asks to skip gifts" },
    ],
  },
];

export const articles: readonly Article[] = [
  {
    slug: "housewarming-gifts-under-50",
    category: "Housewarming gifts",
    title: "15 Practical Housewarming Gifts Under $50 for New Homeowners",
    description: "Find 15 useful housewarming gift ideas under $50, from compact kitchen upgrades to renter-friendly picks and small gifts under $25.",
    intro: "The first week in a new place has a way of revealing what’s missing. There’s nowhere to put the keys, the dish rack takes up half the counter, and the scissors are still in a box. Pick a gift for one of those small problems. If you know nothing about the kitchen or décor, start with the glass storage containers or the grocery tote below.",
    sections: [
      {
        heading: "First-apartment essentials",
        body: "Choose something they can unpack and use before the last moving box is gone. Keep it compact enough to take along on the next move.",
        items: [
          "1. Small tool kit. A tape measure, a hammer and a screwdriver with interchangeable bits cover the first round of furniture assembly. Skip bulky kits full of specialty pieces.",
          "2. Washable doormat. Choose a low-profile indoor mat if you haven’t seen the entryway. A thick mat can catch on a door that opens inward.",
          "3. Rechargeable flashlight. Pick one with an easy-to-find switch and include the charging cable. Suggest a spot by the door so it doesn’t disappear into a kitchen drawer.",
          "4. Key tray. A palm-sized shallow tray gives keys and earbuds a place to land. Add felt underneath if the entry table is wood.",
        ],
      },
      {
        heading: "Practical kitchen upgrades",
        body: "A small upgrade they’ll use every week is a better bet than an appliance they need to find room for.",
        items: [
          "5. Nesting glass food containers. Look for two or three sizes with lids that seal and stack. A shallow one is useful for packing leftovers without taking up the whole fridge shelf.",
          "6. Compact cutting board. Choose one that fits in their sink and has enough room for an onion and a pile of chopped vegetables. Grippy feet help keep it from sliding.",
          "7. Stackable measuring spoons. Narrow spoons fit into spice jars. Look for markings that are easy to read and a ring that opens so they don’t have to wash the whole set.",
          "8. Rimmed sheet pan. A quarter-sheet pan fits many small ovens and is handy for reheating a couple of slices of pizza. Check the exterior dimensions if they use a toaster oven.",
        ],
      },
      {
        heading: "Gifts for small apartments and tight counters",
        body: "Go for things that fold flat or take advantage of space they already have. If the gift needs to fit a cabinet, get the measurements first.",
        items: [
          "9. Roll-up dish drying rack. It frees the counter after the dishes are put away. Measure the sink opening and check that the rack can rest securely on both edges.",
          "10. Cabinet shelf riser. An insert makes room for mugs above a stack of saucers. Leave enough height to lift pieces out without taking the shelf apart.",
          "11. Fold-flat step stool. Useful for the highest cupboard shelf. Look for a clear weight rating, a locking hinge and a size that stores upright beside the fridge.",
          "12. Over-door hook rack. A handy place for a tote or a robe without using floor space. Check door thickness and clearance, and choose a rack with pads to protect the finish.",
        ],
      },
      {
        heading: "Easy housewarming gifts under $25",
        body: "If you’re visiting on moving day, pick something small enough to carry in one hand. These ideas can fit a $25 budget if you keep the extras simple.",
        items: [
          "13. Two cotton dish towels. Choose a washable pair in a color they already have in their kitchen. Wrap them around a handwritten recipe if you want to add something personal.",
          "14. Foldable grocery tote. One that folds into its own pocket is easy to keep by the front door. A flat base helps when carrying a few jars or a carton of eggs.",
          "15. A first-dinner pantry bundle. Bring pasta, a sauce they like and a recipe for using both. Keep ingredient labels visible and check dietary needs before you shop.",
        ],
      },
      {
        heading: "Before you buy: fit, budget and delivery",
        body: [
          "These are shopping ideas, not fixed-price listings or hands-on product reviews. If $50 is your total limit, leave room for tax, shipping and wrapping. Check local pickup if you’re visiting this week.",
          "For renters, skip anything that requires drilling unless you know they can install it. For a couple, choose something they can both use rather than guessing whose decorating taste to follow. When in doubt, include a gift receipt.",
        ],
      },
    ],
    related: [
      { href: "/gifts-under-25", label: "Browse more gift ideas under $25" },
      { href: "/blog/diy-gift-basket-ideas", label: "Put together a small housewarming basket" },
      { href: "/blog/easy-gift-wrapping-ideas", label: "Wrap practical gifts without buying extra supplies" },
    ],
  },
{
  "slug": "secret-santa-gifts-for-coworkers",
  "category": "Holiday gifts",
  "title": "Secret Santa Gifts for Coworkers on a Small Budget",
  "description": "Choose office-friendly Secret Santa gifts without overspending or making the recipient uncomfortable.",
  "intro": "An office gift exchange is not the place to guess someone’s clothing size or buy an elaborate joke. Start with the agreed spending limit, the recipient’s everyday habits and the rules of the exchange.",
  "sections": [
    {
      "heading": "Start with the office rules",
      "body": "Check whether the limit includes tax, whether food is allowed, and whether gifts need to be anonymous. If the limit is $20, leave room for wrapping and sales tax rather than spending the entire amount on the item. A thoughtful note can make a modest gift feel finished without adding much cost."
    },
    {
      "heading": "Pick something useful at work",
      "body": "A small desk item is a better fit when you have seen the person use something similar. Look for a notebook that opens flat, a pen with a comfortable grip, or a reusable cable organizer for someone who regularly carries chargers. Avoid large desk decorations when you do not know how much space they have.",
      "items": [
        "For a tea drinker, choose a flavor they have mentioned and check the ingredients.",
        "For a reader, a simple bookmark and a bookstore gift card can work within the agreed limit.",
        "For a remote coworker, consider a digital gift card if the organizer permits it."
      ]
    },
    {
      "heading": "Avoid awkward assumptions",
      "body": "Skip scented products if you do not know the recipient’s preferences. Food allergies, dietary practices and workplace alcohol rules can make apparently ordinary gifts unsuitable. A joke gift should never rely on someone’s appearance, age or personal relationships. If you are unsure, a neutral consumable or a practical item is a reasonable choice."
    },
    {
      "heading": "Make it ready for the exchange",
      "body": "Remove or cover the price tag, retain the receipt where possible, and wrap the gift in a way that does not reveal the contents. Follow the organizer’s labeling instructions. If you are exchanging gifts remotely, confirm the delivery deadline and use the approved process for addresses rather than requesting a colleague’s home address publicly."
    }
  ],
  "related": [
    {
      "href": "/gifts-under-25",
      "label": "Gift ideas under $25"
    },
    {
      "href": "/blog/easy-gift-wrapping-ideas",
      "label": "Simple wrapping ideas"
    }
  ]
},
{
  "slug": "thoughtful-gifts-for-long-distance-friends",
  "category": "Birthday gifts",
  "title": "Thoughtful Gifts for Long-Distance Friends",
  "description": "Find gifts that make sense across time zones, shipping distances and different budgets.",
  "intro": "When a friend lives far away, a gift can be less about the object and more about making time for the friendship. Choose something that arrives easily, fits their routine and reminds them of a specific memory you share.",
  "sections": [
    {
      "heading": "Choose a gift that travels well",
      "body": "Flat, lightweight items such as a handwritten letter, a small print or a set of recipe cards are easier to package than fragile glass. Check postal restrictions and delivery estimates before buying. If you are shipping internationally, compare the complete cost including postage, possible customs charges and tracking. A locally delivered gift may be more practical."
    },
    {
      "heading": "Make a digital gift personal",
      "body": "A digital bookstore voucher, an audiobook gift or a streaming rental can be useful if it works in the recipient’s country. Check regional restrictions before paying. Add a message explaining why you chose it, such as a book that reminds you of a conversation you had together. Do not purchase a recurring subscription unless the recipient wants one."
    },
    {
      "heading": "Give an experience you can share",
      "body": "Plan a video call around an activity rather than sending another item. You might cook the same recipe, watch a film you can both access, or spend half an hour exchanging photos from your week. Offer a few possible dates and let your friend choose a time that works in their time zone. The gift should not create an obligation to spend more money.",
      "items": [
        "Send a short playlist with a note about the songs that remind you of shared memories.",
        "Write a recipe card for a meal you used to eat together.",
        "Put together a small photo collection using images you have permission to share."
      ]
    },
    {
      "heading": "Handle timing and delivery kindly",
      "body": "If the gift will arrive after a birthday, send a note on the day rather than rushing into an expensive shipping option. Ask before arranging deliveries that require a signature or reveal someone’s address. For food gifts, check dietary preferences and choose a seller close to the recipient when freshness matters. The most useful gift is one that fits their actual life."
    }
  ],
  "related": [
    {
      "href": "/birthday-gift-ideas",
      "label": "Explore birthday gift ideas"
    },
    {
      "href": "/blog/last-minute-birthday-gifts",
      "label": "Last-minute birthday ideas"
    }
  ]
},

  ...christmasArticles,
  { slug: "thoughtful-christmas-gifts-under-25", category: "Holiday gifts", title: "Thoughtful Christmas Gifts Under $25", description: "Practical and personal holiday gift ideas for a small budget, plus a simple shopping checklist.", sections: [
    { heading: "Start with their everyday routine", body: "A useful gift is often something that solves a small recurring problem. For a commuter, consider a reusable travel mug or a compact cable organizer. For a reader, a book light or a paperback from their wish list can be more thoughtful than a generic gift set. Check the recipient’s preferences before choosing colors, sizes or scents." },
    { heading: "Build a small, personal gift", body: "Combine a favorite snack with a handwritten note, or pair a recipe card with a small kitchen accessory. Set aside part of your budget for packaging and sales tax. A reusable bag or a piece of kraft paper can look polished without adding much cost." },
    { heading: "Ideas by recipient", body: "For a coworker: a notebook, desk plant or tea sampler. For a friend: a photo print, puzzle or movie-night snack bundle. For a parent: a framed family photo, gardening gloves or a homemade recipe collection. For a partner: a handwritten letter with a planned activity you can enjoy together." },
    { heading: "Before you buy", body: "Compare the final price including shipping and tax, verify delivery before Christmas, and check return terms. These are gift concepts rather than verified product offers, so prices and availability will vary." },
    {"heading":"Four sample budgets you can adapt","body":"These are spending allocations, not checked store prices. Start with what you have at home, then shop locally or compare total checkout prices.","items":["Reader: $12 for a used book, $3 for a bookmark, $5 for tea, and $5 for tax or wrapping.","Coworker: $10 for a notebook, $5 for a pen, $4 for a snack, and $6 for costs or savings.","Family member: $8 for a frame, $4 for a photo print, $3 for a card, and $10 for delivery or savings.","Cook: $10 for a favorite ingredient, $7 for a useful utensil, $3 for a recipe card and wrapping, and $5 for costs."]}
  ] },
  { slug: "diy-gift-basket-ideas", category: "DIY gifts", title: "How to Make a Thoughtful DIY Gift Basket", description: "Create a personal gift basket with a clear theme, a realistic budget and simple wrapping.", sections: [
    { heading: "Choose a theme first", body: "A good basket feels like one gift rather than a random assortment. Pick a movie night, cozy reading evening, coffee break or creative afternoon. Think about what the recipient will actually use and avoid items that duplicate what they already own." },
    { heading: "Divide your budget", body: "For a $25 target, you could reserve about $5 for a container and wrapping, $15 for the main contents and $5 for a personal finishing touch. Adjust those amounts based on local prices and reuse a clean box or basket if possible." },
    { heading: "Arrange and wrap", body: "Place heavier items at the bottom, taller items behind smaller ones, and cushion fragile objects with paper. Add a handwritten tag explaining the theme. If including food, keep original ingredient labels and check dietary restrictions." },
    { heading: "Make it personal", body: "Include a short recommendation, a shared memory or a recipe. A coffee basket might contain a favorite coffee, a mug and a card with a suggested weekend breakfast. Avoid perishable items if the basket must travel or sit unopened." },
    {"heading":"Assemble a $25 reading basket","body":["Choose a clean shoebox or reusable bag you already own. Allocate $12 to a book, $5 to a snack or drink they like, $3 to a bookmark or note, and $5 to wrapping, estimated tax or delivery. Adjust the allocations if checkout prices are higher.","Stand the book against the back of the container and place sealed food beside it, not on top of the cover. Fill empty space with folded scrap paper. Before wrapping, lift the container from its base and gently tilt it to check that nothing shifts."],"items":["If you don't know what they read, swap the book for a voucher to their favorite bookstore.","If the basket will be mailed, use a snug shipping box instead of relying on decorative wrapping for protection.","Leave ingredient labels attached and skip items requiring refrigeration."]}
  ] },
  { slug: "last-minute-birthday-gifts", category: "Birthday gifts", title: "Last-Minute Birthday Gifts That Still Feel Personal", description: "Easy birthday gift ideas for when delivery time is limited.", sections: [
    { heading: "Choose experiences over rushed shipping", body: "A planned meal, museum visit or afternoon together can be arranged without waiting for a parcel. Check opening hours and accessibility, and offer a flexible date so the recipient can choose what works." },
    { heading: "Use digital gifts carefully", body: "An e-gift card to a favorite bookstore or hobby store is useful if you know the recipient shops there. Check geographic restrictions, expiration rules and the email address before buying. Add a personal message explaining why you chose it." },
    { heading: "Shop locally with a plan", body: "A bakery treat, flowers, a paperback or a small hobby accessory can work well. Confirm allergies or dietary restrictions where relevant, and prioritize a recipient’s preferences over convenience." },
    { heading: "Add a meaningful note", body: "Write down a specific memory, something you appreciate about the person and a wish for the year ahead. Even a simple gift can feel intentional when the message is personal." },
    {"heading":"Choose based on how much time you have","body":"If you have less than an hour, focus on gifts that can be confirmed immediately. If you have an afternoon, call a nearby store to check stock before traveling. For next-day birthdays, compare actual delivery commitments instead of assuming expedited shipping will arrive on time.","items":["15 minutes: send a personal note plus a voucher with verified digital delivery.","Two hours: reserve a book or bakery item for local pickup, then write a card before you leave.","One day: arrange an outing with a flexible date or assemble a small bundle using items you can obtain locally."]}
  ] },
  { slug: "easy-gift-wrapping-ideas", category: "Gift wrapping", title: "Easy Gift Wrapping Ideas Without Expensive Supplies", description: "Use paper, fabric and reusable containers to make presents look thoughtful.", sections: [
    { heading: "Start with what you have", body: "Gather clean kraft paper, ribbon, string, a gift bag or a scarf that can be part of the gift. Choose one or two colors so the finished package looks coordinated. Avoid using newspaper directly against delicate fabrics that might pick up ink." },
    { heading: "Wrap awkward shapes", body: "Use a small box or bag for irregular objects instead of forcing paper around them. Add cushioning around fragile items and keep the package compact. For fabric wrapping, use a square cloth and tie opposite corners securely." },
    { heading: "Make a simple tag", body: "Cut a tag from sturdy scrap card, punch a hole and attach it with string. A handwritten name and a short message are enough. Keep loose decorations away from gifts intended for young children or pets." },
    { heading: "Reuse after the celebration", body: "Save undamaged bags, ribbons and boxes for future gifts. Separate decorative materials according to local recycling guidance, since coated paper, glitter and mixed materials may not be accepted." },
    {"heading":"Measure paper before cutting","body":["For a rectangular box, lay the paper face down. Wrap the paper around the four long sides and mark a small overlap for tape. At each open end, leave enough paper to cover the end when folded; test the fold before cutting off extra paper.","For a box that is 8 inches long, 5 inches wide and 3 inches high, start by testing a sheet about 17 inches around the short-side perimeter (2 × 5 + 2 × 3 plus overlap) and about 14 inches along its length. Actual allowances depend on the folding method and paper thickness.","If there is not enough paper, rotate the box and try a different orientation before cutting. Use a fabric wrap or a reusable bag for irregular shapes rather than joining many scraps with tape."]}
  ] }
];
