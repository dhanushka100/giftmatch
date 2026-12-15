type Article = {
  slug: string;
  category: "Holiday gifts" | "DIY gifts" | "Birthday gifts" | "Gift wrapping";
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

export const birthdayArticles: readonly Article[] = [
  {
    "slug": "birthday-gifts-under-25",
    "category": "Birthday gifts",
    "title": "Thoughtful Birthday Gifts Under $25 (Including Wrapping)",
    "description": "Plan a birthday gift on a $25 total budget with practical ideas for readers, coffee lovers, friends and coworkers.",
    "intro": "A $25 birthday budget is easier to work with when you decide what it covers before shopping. If you expect $4 in tax and wrapping, aim for an item around $21 or less. For a mailed present, set aside postage first. The examples below are shopping ideas rather than verified retail prices.",
    "sections": [
      {
        "heading": "Choose one useful gift instead of a bundle",
        "body": [
          "For a reader, consider a used book from a favorite genre and a simple bookmark. Check whether they already own the title and avoid inscriptions in a book they might want to exchange.",
          "For someone who makes coffee at home, look for a small bag of beans in their preferred roast and grind. A fancy syrup or mug is less useful if it does not fit their routine. Check the package size and any dietary restrictions."
        ]
      },
      {
        "heading": "Match a small gift to the recipient",
        "body": "A coworker may appreciate a flat-opening notebook or a lunch voucher if you know their usual lunch spot. For a close friend, print a photo and write the story behind it on the back. If you share a hobby, a small replacement supply they use regularly may be more welcome than a novelty kit.",
        "items": [
          "Reader: book light or bookmark, after checking their reading habits.",
          "Baker: a sturdy bench scraper or a cookie scoop in a useful size.",
          "Friend nearby: coffee together, with a time already suggested.",
          "Long-distance friend: a digital voucher usable in their country."
        ]
      },
      {
        "heading": "A sample budget that leaves room for extras",
        "body": [
          "Suppose you set aside $18 for the gift, $2 for estimated sales tax and $3 for a card and wrapping. That leaves $2 as a buffer. This is an example, not a quote; actual sales tax and delivery vary by location.",
          "If shipping costs $7, reduce the item budget or choose local pickup. Compare the checkout total rather than the advertised item price. Do not buy an extra item merely to reach a free-shipping threshold unless the total is actually lower."
        ]
      },
      {
        "heading": "Make the presentation personal",
        "body": "Use a clean gift bag you already own, add a short message explaining your choice and include a gift receipt when possible. A practical gift with a specific note usually feels more considered than a larger assortment of unrelated items."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Birthday gift ideas for every recipient"
      },
      {
        "href": "/gifts-under-25",
        "label": "More gift ideas under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Calculate your total gift budget"
      },
      {
        "href": "/blog/last-minute-birthday-gifts",
        "label": "Last-minute birthday gift options"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-book-lovers",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Book Lovers Who Already Have Plenty of Books",
    "description": "Choose a reading-related birthday gift by matching book format, reading habits, space and budget.",
    "intro": "Buying a book for a keen reader can be surprisingly tricky. They may already own it, prefer a different edition or have a long reading queue. Start with how they actually read, rather than assuming every reader wants another book.",
    "sections": [
      {
        "heading": "For the reader who carries a paperback everywhere",
        "body": [
          "A slim book sleeve can protect a paperback inside a crowded bag. Measure a typical book they carry before buying; a sleeve that fits a small paperback may not fit a thick hardcover.",
          "A compact book light can be useful on trips or in a shared bedroom. Check the clip size, beam direction and charging method. A reader who uses an illuminated e-reader probably does not need one."
        ]
      },
      {
        "heading": "For the reader who likes annotating",
        "body": "Removable page flags, a small notebook or a comfortable pencil can suit a reader who likes collecting quotations. Ask whether they mark their own books or prefer keeping pages clean. Test adhesive notes on ordinary paper before using them on a delicate edition."
      },
      {
        "heading": "When a book itself is the right choice",
        "body": [
          "Use a wish list or a title the recipient has mentioned. Check format, language and edition, especially for illustrated books, translations and series with several volumes. A gift receipt is helpful when you cannot confirm ownership.",
          "For someone who visits the library regularly, a bookstore voucher or a trip to a used-book shop together gives them control over the choice. Confirm that a digital gift card works at their preferred store."
        ]
      },
      {
        "heading": "Match the gift to the budget",
        "body": "With a modest budget, choose one small accessory or a secondhand book in good condition. With more room, consider an adjustable reading stand for someone who reads large books at a desk. Check dimensions, stability and storage before ordering. Avoid buying a subscription unless they want it and understand any renewal terms."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Explore birthday gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts on a $25 budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-coffee-lovers",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Coffee Lovers: Ideas for Their Actual Coffee Routine",
    "description": "Choose coffee birthday gifts for a commuter, home brewer or casual coffee drinker without buying incompatible equipment.",
    "intro": "A good coffee gift fits the way the recipient already drinks coffee. Someone who buys a latte on the way to work has different needs from someone who weighs beans every morning. Ask what their usual cup looks like, then decide whether to give a consumable, an accessory or an experience.",
    "sections": [
      {
        "heading": "For a commuter who takes coffee to go",
        "body": [
          "Look for an insulated tumbler that fits the recipient’s car cup holder or bag. Check how the lid comes apart for cleaning, whether the cup is designed to resist leaks and whether it can be opened with one hand if that matters to them.",
          "If they already have a favorite travel mug, a voucher to their usual café is a simpler choice. Check which locations accept it and whether there are any redemption restrictions."
        ]
      },
      {
        "heading": "For someone who brews at home",
        "body": "Before buying beans, find out whether they use whole beans or pre-ground coffee and what roast they like. A small bag is a safer gift than several pounds of an unfamiliar blend. If they use a pod machine, confirm the exact pod format; similar-looking systems may not be compatible."
      },
      {
        "heading": "For the person who enjoys making milk drinks",
        "body": "A milk frother can be useful for someone who already makes milk-based drinks. Compare cleaning requirements, power source and storage. Someone who owns an espresso machine with a steam wand may not need a second frothing device. Consider a reusable milk pitcher instead if it fills an actual gap."
      },
      {
        "heading": "Keep the birthday gift practical",
        "body": "Decide on an all-in budget and check sales tax, delivery and return terms. Add a small note suggesting a coffee date or a recipe you would like to try together. Avoid presenting a specialty gadget as an upgrade unless it solves a problem the recipient actually has."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "More birthday gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      }
    ]
  }
];

const additionalBirthdayArticles: readonly Article[] = [
  {
    "slug": "birthday-gifts-for-mom",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Mom That Fit Her Everyday Life",
    "description": "Choose a birthday gift for Mom around her interests, the space she has and the time you can share.",
    "intro": "Start with a detail from an ordinary conversation: something she wants to learn, a place she wants to visit, or a small inconvenience she mentions. Do not assume she wants another kitchen appliance simply because she cooks.",
    "sections": [
      {
        "heading": "Make time the gift",
        "body": "Offer to arrange a visit to a local garden, museum or café she has mentioned. Suggest two dates, check accessibility and transport, and cover tickets if they fit your budget. A handwritten invitation makes the plan concrete without committing her to a date she cannot manage."
      },
      {
        "heading": "Choose a useful upgrade",
        "body": "If she reads at night, a lightweight book light may help; check whether she uses a paper book or e-reader. For gardening, choose tools sized to the plants and space she actually has. A compact kneeling cushion is a better fit for an outdoor garden than a balcony full of pots."
      },
      {
        "heading": "Give a memory without creating a chore",
        "body": "Select a few family photos, print them and put them in a small album with captions. Ask before uploading photos to a cloud-connected frame. If you choose a frame, check the dimensions of the shelf and offer to set it up during a visit."
      },
      {
        "heading": "Keep the whole gift within budget",
        "body": "If the budget is $30, reserve part for delivery or a card. A favorite bakery treat and a call can be meaningful when you live far apart. Confirm dietary needs and local delivery hours, and avoid sending a large perishable parcel without checking availability."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-dad-who-wants-nothing",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Dad Who Says He Wants Nothing",
    "description": "Respect Dad’s request while finding a low-clutter gesture, a shared experience or a genuinely useful gift.",
    "intro": "When Dad says he wants nothing, ask whether he prefers no gifts at all or simply does not want you to spend much. Respect a clear no. You can still wish him a happy birthday without presenting something he has to store.",
    "sections": [
      {
        "heading": "Offer a specific shared activity",
        "body": "For a dad who likes watching games, plan to watch one together and bring his favorite snack if he wants it. For someone who prefers a quiet walk, pick a route suitable for his ability and check the weather. Keep the invitation flexible rather than buying nonrefundable tickets first."
      },
      {
        "heading": "Replace something only when it is welcome",
        "body": "A worn wallet, tape measure or travel mug can suggest a practical gift, but ask about the exact features he likes. A wallet with a different pocket layout can be less useful than the old one. For tools, confirm compatibility with his existing equipment."
      },
      {
        "heading": "Consider consumables and small favors",
        "body": "A small bag of coffee in his usual roast or a home-cooked meal may suit someone who dislikes clutter. Offer to scan family photographs or help with a task he has requested; do not take over a project he enjoys doing himself."
      },
      {
        "heading": "If he really means no gifts",
        "body": "Write a short note naming a memory or skill you appreciate. Avoid framing a favor as an obligation or surprising him with a group event he did not want. The point is to celebrate in a way he is comfortable with, not to meet a spending target."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-girlfriend",
    "category": "Birthday gifts",
    "title": "Birthday Gift Ideas for Your Girlfriend, From Small Surprises to Experiences",
    "description": "Find birthday gifts for a girlfriend based on her interests, your shared memories and a comfortable budget.",
    "intro": "The best starting point is a preference she has actually expressed. Think about a book she wants, a hobby she makes time for, or an outing you have discussed, rather than treating flowers or jewelry as compulsory.",
    "sections": [
      {
        "heading": "Use a shared memory",
        "body": "Choose a photo from a day you both remember and write a caption about what made it special. A small print and a frame can work when you do not know her jewelry size. If she prefers digital photos, make a private album and ask before posting anything publicly."
      },
      {
        "heading": "Support a hobby she chose",
        "body": "For a painter, check the medium and brands she already uses. A drawing class can be a good option if she has wanted to try one; verify skill level, materials and date flexibility. Avoid turning an interest into a project she feels pressured to finish."
      },
      {
        "heading": "Plan an experience with room for choice",
        "body": "Suggest a bookstore afternoon, picnic or restaurant visit based on her preferences. Check food restrictions, travel time and opening hours. If the experience is a surprise, leave enough flexibility for her schedule."
      },
      {
        "heading": "Avoid guessing sizes and tastes",
        "body": "For jewelry, compare the metal color and chain length she already wears, and check return terms before personalization. For perfume or clothing, use a stated preference or shop together. Decide a budget that suits your finances; the cost is not a measure of the relationship."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-boyfriend",
    "category": "Birthday gifts",
    "title": "Birthday Gift Ideas for Your Boyfriend Based on What He Enjoys",
    "description": "Find useful, personal or experience-based birthday gifts for your boyfriend without guessing tech compatibility or size.",
    "intro": "A good birthday gift does not have to be a gadget. Look at how he spends his free time and whether he would prefer a physical gift, a shared plan or a chance to choose something himself.",
    "sections": [
      {
        "heading": "For the gamer or tech hobbyist",
        "body": "A mouse pad measured to his desk or a gift card for his actual gaming platform may be easier to choose than a new headset. Check console generation, account region and connector type before buying accessories. Avoid buying a game he already owns."
      },
      {
        "heading": "For a shared experience",
        "body": "Plan an afternoon cooking a meal together, a visit to a favorite park or tickets to an event he has talked about. Check the date and transport first. For a busy person, an open invitation with two suggested times may be more useful than a fixed booking."
      },
      {
        "heading": "For the practical recipient",
        "body": "Replace a worn item only after identifying why he likes it. A backpack needs the right laptop dimensions, pocket layout and comfortable straps. A coffee tumbler needs to fit his usual cup holder and be easy to clean."
      },
      {
        "heading": "Make a smaller gift personal",
        "body": "Put a favorite photo in a frame or write a note describing a specific moment you appreciate. Keep the budget realistic and include delivery and tax. A carefully chosen small item can be more useful than an expensive bundle of things he will not use."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-best-friend",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Your Best Friend on a Realistic Budget",
    "description": "Celebrate a close friend with a meaningful birthday gift, a shared plan or a small package suited to their interests.",
    "intro": "Think of something your friend would recognize as coming from you: a joke you both understand, a shared tradition or an interest you know well. A close friendship is not a reason to spend beyond your means.",
    "sections": [
      {
        "heading": "Turn a shared memory into a keepsake",
        "body": "Print one photo from an outing and write a short caption with the date and what you remember. If you have several pictures, choose the best few rather than making a large album that is hard to store. Keep private or embarrassing images out of the gift."
      },
      {
        "heading": "Give a small upgrade to a hobby",
        "body": "A reader might enjoy a bookmark with a meaningful note, while someone who sketches may appreciate paper suited to their preferred medium. Check what they already have before buying supplies. A gift card to their usual shop is a reasonable choice when you cannot identify the exact item."
      },
      {
        "heading": "Make time for each other",
        "body": "Offer a coffee date, game night or movie evening and suggest dates. For long-distance friends, arrange a video call with an activity you both enjoy. A specific plan is easier to accept than an open-ended promise."
      },
      {
        "heading": "Budget for the total, not just the item",
        "body": "With $25 available, allow for a card, delivery or local travel. If postage takes a large share, use local pickup or a digital gift available in their country. Ask whether they prefer a small surprise or choosing together."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-coworkers-under-25",
    "category": "Birthday gifts",
    "title": "Office-Friendly Birthday Gifts for Coworkers Under $25",
    "description": "Choose a modest workplace birthday gift without crossing personal boundaries or exceeding the office budget.",
    "intro": "Check whether your workplace allows gifts and whether there is an agreed contribution limit. A birthday gesture should not make a coworker feel obligated to reciprocate, especially when there is a reporting relationship.",
    "sections": [
      {
        "heading": "Choose something neutral",
        "body": "A notebook, comfortable pen or small desk organizer can suit someone you have seen using those items. Measure nothing from their private belongings; choose a compact option that fits a shared desk. Avoid clothing sizes, fragrances and jokes about appearance."
      },
      {
        "heading": "Food gifts need a little care",
        "body": "If snacks are customary in the office, choose individually labeled items and check known dietary requirements. Do not guess allergies or pressure someone to eat the gift. A voucher for a local café may allow more choice if they use it regularly."
      },
      {
        "heading": "Organize a group gift fairly",
        "body": "Invite colleagues to contribute voluntarily, with a clearly stated limit. Do not publish who paid or ask someone to explain why they declined. Keep any surplus transparent and use a card everyone can sign if they wish."
      },
      {
        "heading": "Keep the final cost within $25",
        "body": "Check sales tax and wrapping, and leave a little room if prices differ at checkout. A card signed by colleagues can be enough. If company policy restricts gifts to managers, clients or staff, follow that policy rather than assuming a small gift is exempt."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-long-distance-friends",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Long-Distance Friends That Are Easy to Send",
    "description": "Find mail-friendly, digital and local birthday gift ideas for a friend who lives far away.",
    "intro": "A gift that arrives on time and is easy to receive may be better than an elaborate surprise. Confirm the delivery address and country without making the recipient share information they are uncomfortable giving.",
    "sections": [
      {
        "heading": "Keep parcels small and practical",
        "body": "A printed photo, a lightweight notebook or a card can be easier to mail than a fragile glass item. Use protective packaging and check the carrier’s size, prohibited-items and customs rules. International delivery can be unpredictable; avoid promising an exact arrival date."
      },
      {
        "heading": "Choose digital gifts that work locally",
        "body": "Check currency, country restrictions and redemption terms for gift cards. A streaming rental or online class may be limited by region. Verify that the recipient wants the service and avoid subscriptions that require them to provide payment details for renewal."
      },
      {
        "heading": "Order from a retailer near them",
        "body": "A local bookstore or bakery may reduce shipping time. Check the recipient’s schedule, dietary preferences and whether delivery instructions are needed. Do not send a surprise perishable gift if they may be away."
      },
      {
        "heading": "Celebrate together across time zones",
        "body": "Agree on a time for a call, a shared game or a movie you can both legally access. Include a short birthday message even if the parcel is delayed. Spending more on postage is not necessary if a shared activity fits your friendship better."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-someone-who-has-everything",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Someone Who Has Everything",
    "description": "Find low-clutter birthday gestures, useful consumables and experiences for a recipient who already owns plenty.",
    "intro": "When someone has everything they need, ask whether they would prefer no physical gifts. More expensive objects are not necessarily more meaningful, and an unwanted experience can be just as inconvenient as an unwanted item.",
    "sections": [
      {
        "heading": "Pick something that gets used up",
        "body": "Choose a small quantity of a pantry item they already enjoy, a refill for a hobby they practice or a favorite bakery treat. Confirm allergies, storage needs and whether they want it. A consumable is low-clutter only if it is actually useful to them."
      },
      {
        "heading": "Offer a shared experience",
        "body": "Suggest an outing they have mentioned, with a flexible date and a clear plan for transport. Check accessibility, ticket rules and any extra fees. Avoid buying a surprise experience that requires them to take time off or spend additional money."
      },
      {
        "heading": "Consider help rather than a purchase",
        "body": "Offer to help with a task they have requested, such as organizing photographs or assembling a project. Make the scope clear and accept a refusal. Do not assume that your help is needed or that you should handle their private possessions."
      },
      {
        "heading": "Let them choose",
        "body": "A gift card to a business they already use can be practical, but check redemption terms. If they prefer a donation, ask which cause and whether they want acknowledgment. A sincere note and a birthday call are entirely valid alternatives to buying something."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-gamers",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Gamers: What to Check Before Buying",
    "description": "Choose gamer birthday gifts by platform, play style, desk space and budget.",
    "intro": "Gaming accessories are often platform-specific. Start by finding out whether the recipient plays on PC, a console or mobile, and whether they mainly play competitive games, casual games or single-player adventures.",
    "sections": [
      {
        "heading": "For a PC player",
        "body": "A mouse mat can be useful when it fits the available desk space. A new mouse is harder to choose because hand size, grip and weight preferences matter. For a headset, check the connection type and microphone needs; advertised features may require software."
      },
      {
        "heading": "For a console player",
        "body": "Controller accessories and gift cards need to match the exact console and account region. If you know their wish list, check the game edition and whether they own a disc-capable or digital-only console. Avoid buying downloadable content for a game they do not have."
      },
      {
        "heading": "For a mobile gamer",
        "body": "A phone stand can help with viewing guides or using a controller, but check whether it accommodates their phone case. A charger or controller must match their device and supported games. Do not assume a gaming accessory will improve performance."
      },
      {
        "heading": "Give a flexible gift when unsure",
        "body": "A voucher for the platform they actually use may be better than guessing hardware. Check the region and redemption rules. For a small budget, arrange a game night together, or choose a practical accessory based on a need they have mentioned."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-home-cooks",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Home Cooks Who Already Have the Basics",
    "description": "Choose kitchen gifts that match the recipient’s cooking habits, available storage and tools.",
    "intro": "A person who cooks regularly often has strong preferences about tools. Look for a specific gap rather than buying another large appliance. Ask about what they enjoy cooking and which tools they use most.",
    "sections": [
      {
        "heading": "For someone who bakes",
        "body": "A bench scraper or cookie scoop can be useful depending on what they make. Check dimensions, handle comfort and cleaning instructions. For a kitchen scale, compare maximum capacity, measurement increments and whether a large bowl hides the display."
      },
      {
        "heading": "For someone who likes trying recipes",
        "body": "A cookbook in a cuisine they want to explore may suit them if it matches their skill level and available ingredients. A class can be a good gift if they have expressed interest, but check timing, dietary accommodations and the cost of any materials."
      },
      {
        "heading": "Choose pantry gifts carefully",
        "body": "A small jar of a condiment they already enjoy can be a treat. Read ingredient labels and check storage instructions. Avoid sending large quantities of an unfamiliar flavor or assuming that a cook needs a novelty seasoning set."
      },
      {
        "heading": "Respect kitchen space",
        "body": "Measure the storage needs of a proposed tool, especially for someone in a small apartment. Check whether they already own a similar item. A meal together or a market visit can be a better fit than a gadget that occupies permanent counter space."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "birthday-gifts-for-minimalists",
    "category": "Birthday gifts",
    "title": "Birthday Gifts for Minimalists: Thoughtful Ideas Without Extra Clutter",
    "description": "Choose practical, consumable or experience-based gifts for someone who prefers to own fewer things.",
    "intro": "Minimalism means different things to different people. Some prefer experiences, others want fewer but more useful belongings, and some simply do not want gifts. Ask about their preference instead of treating minimalism as a style of product.",
    "sections": [
      {
        "heading": "Choose an experience with their consent",
        "body": "Offer a meal, an exhibit or an activity they have mentioned. Include travel and any fees in your plan, and make the invitation flexible. Avoid purchasing tickets with restrictive dates unless you know they can attend."
      },
      {
        "heading": "Replace, rather than add",
        "body": "A replacement for a damaged item may be welcome if they want it. Confirm the exact dimensions, material and features first. Avoid offering to dispose of the old item yourself without their permission."
      },
      {
        "heading": "Consumables can be a good fit",
        "body": "A favorite coffee, snack or hobby refill can be useful. Choose a manageable amount and verify dietary or product preferences. Gift wrapping can be minimal: a reusable bag or a short card may be enough."
      },
      {
        "heading": "A no-gift birthday is valid",
        "body": "If they ask not to receive gifts, respect that choice. Send a message, spend time together or offer a specific favor they can decline. If they suggest a donation, ask about the organization and acknowledgment preferences before making it."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  },
  {
    "slug": "same-day-birthday-gifts",
    "category": "Birthday gifts",
    "title": "Same-Day Birthday Gifts When You Cannot Wait for Shipping",
    "description": "Find birthday gifts available through local pickup, digital delivery and small personal gestures.",
    "intro": "If the birthday is today, delivery reliability matters more than a huge selection. Start by checking the recipient’s location and your own schedule. Same-day availability varies, so verify the retailer’s actual pickup or delivery promise before paying.",
    "sections": [
      {
        "heading": "Use local pickup",
        "body": "A bookstore, bakery or local gift shop may have something appropriate in stock. Check hours and reserve the specific item if the store supports it. Bring a gift receipt when possible, and do not rely on inventory labels without confirming the pickup window."
      },
      {
        "heading": "Choose a digital gift that works",
        "body": "A voucher to a place the recipient uses can arrive quickly. Check country, currency and redemption conditions, and double-check the email address. A digital voucher still needs a thoughtful note, such as a suggestion for a meal or outing together."
      },
      {
        "heading": "Make something from what you have",
        "body": "Print a favorite photo, write a card or prepare a small meal if dietary needs and timing are known. Avoid rushing a complicated DIY project that requires supplies you do not have. A simple finished gift is better than an unfinished promise."
      },
      {
        "heading": "If nothing is suitable today",
        "body": "Send a sincere birthday message and arrange a later celebration. Be honest about timing rather than claiming a delivery will arrive when the seller cannot guarantee it. A specific future date can make the plan feel intentional."
      }
    ],
    "related": [
      {
        "href": "/birthday-gift-ideas",
        "label": "Browse birthday gift ideas"
      },
      {
        "href": "/gifts",
        "label": "Explore curated gift ideas"
      },
      {
        "href": "/blog/birthday-gifts-under-25",
        "label": "Birthday gifts under $25"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      }
    ]
  }
];

const seasonalArticles: readonly Article[] = [
  {
    "slug": "white-elephant-gifts-under-25",
    "category": "Holiday gifts",
    "title": "White Elephant Gifts Under $25 That People Can Actually Use",
    "description": "Plan an exchange gift that fits a $25 cap, office rules and a broad range of recipients.",
    "intro": "Before shopping, check whether the exchange is meant to be funny, practical or themed. Choose something suitable for a recipient you may not know. Include tax and wrapping in your budget if the rules require it.",
    "sections": [
      {
        "heading": "Choose broadly useful items",
        "body": "A small puzzle, a reusable tote or a compact notebook can suit a range of people. Compare the actual dimensions and quality rather than buying the largest box. Avoid items that depend on a particular phone model, clothing size or personal taste."
      },
      {
        "heading": "Keep humor friendly",
        "body": "A funny mug or desk accessory can work if the joke is suitable for the setting. Avoid gifts that target someone’s identity, body, health or private life. If children attend, choose age-appropriate items."
      },
      {
        "heading": "Budget for the exchange",
        "body": "If the cap is $25, leave room for checkout tax and a bag or wrapping. Check the retailer’s return policy, since the recipient may want to exchange the item. A gift receipt is helpful when allowed by the game."
      },
      {
        "heading": "When food is allowed",
        "body": "Choose clearly labeled, shelf-stable snacks and avoid assuming that everyone can eat them. A non-food option is a safer choice when dietary needs are unknown. Check exchange rules before bringing any edible gift."
      }
    ],
    "related": [
      {
        "href": "/gifts",
        "label": "Browse curated gifts"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      },
      {
        "href": "/blog",
        "label": "All gift guides"
      }
    ]
  },
  {
    "slug": "valentines-day-gifts-under-50",
    "category": "Holiday gifts",
    "title": "Valentine’s Day Gifts Under $50 for 2027",
    "description": "Plan a thoughtful Valentine’s Day gift for February 14, 2027, without exceeding your budget.",
    "intro": "A Valentine’s Day gift can be small and still personal. Agree on expectations if you are unsure about spending or surprises, and decide whether the $50 budget includes a meal, delivery or wrapping.",
    "sections": [
      {
        "heading": "Choose a shared memory",
        "body": "Print a photograph from a meaningful day and write why you chose it. If you make a small album, include a few captions rather than filling pages with duplicates. Keep private photos private."
      },
      {
        "heading": "Plan an outing",
        "body": "Suggest a walk, a museum visit or coffee at a place you both enjoy. Check February opening hours and booking conditions. If a restaurant is expensive on the holiday, consider celebrating on a different day by mutual agreement."
      },
      {
        "heading": "Choose a gift that suits their routine",
        "body": "A hobby supply they already use, a favorite book or a small treat may be a better fit than a generic romantic gift. Check preferences, dietary needs and gift receipt options before buying."
      },
      {
        "heading": "Set a total spending limit",
        "body": "Reserve money for transport, tax or shipping before choosing the item. Check checkout totals and delivery dates rather than trusting a sale banner. A handwritten note costs little and lets you explain the meaning behind the choice."
      }
    ],
    "related": [
      {
        "href": "/gifts",
        "label": "Browse curated gifts"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      },
      {
        "href": "/blog",
        "label": "All gift guides"
      }
    ]
  },
  {
    "slug": "mothers-day-gifts-on-a-budget",
    "category": "Holiday gifts",
    "title": "Mother’s Day Gift Ideas on a Budget",
    "description": "Find thoughtful Mother’s Day ideas based on interests, shared time and practical needs.",
    "intro": "Mother’s Day in the United States is observed on the second Sunday in May. A meaningful celebration can be simple, and not everyone celebrates in the same way. Follow the recipient’s preferences and your own budget.",
    "sections": [
      {
        "heading": "Give time without adding work",
        "body": "Offer to visit, arrange a meal or take a walk together. Agree on a time and handle the details you have promised. Avoid turning the day into a hosting obligation for the person you want to celebrate."
      },
      {
        "heading": "Choose a personal keepsake",
        "body": "Print a family picture with permission and add a note about the memory. A simple frame or card is enough; check the space available before buying a larger item."
      },
      {
        "heading": "Support her interests",
        "body": "Choose a gardening supply, a book or craft material only if it matches her actual hobby. Check what she already owns. If you are uncertain about supplies, a voucher to her usual shop can let her decide."
      },
      {
        "heading": "Keep costs realistic",
        "body": "Count tax, transport, delivery and wrapping in the total. If you are far away, plan a call and send a card ahead of time. Respect someone who does not want a gift or who prefers a quiet day."
      }
    ],
    "related": [
      {
        "href": "/gifts",
        "label": "Browse curated gifts"
      },
      {
        "href": "/gift-budget-planner",
        "label": "Plan your gift budget"
      },
      {
        "href": "/blog",
        "label": "All gift guides"
      }
    ]
  }
];

export const articles: readonly Article[] = [
  ...additionalBirthdayArticles,
  ...seasonalArticles,
  ...birthdayArticles,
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
