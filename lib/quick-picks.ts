// Planning amounts in US dollars. These are editorial ideas, independent of retailer prices.
export const limits = [15, 25, 50] as const;
export type Limit = (typeof limits)[number];

type Idea = readonly [amount: number, title: string, tip: string];
type Collection = {
  label: string;
  forWhom: string;
  guide: `/blog/${string}`;
  guideLabel: string;
  ideas: Record<Limit, readonly [Idea, Idea, Idea]>;
};

export const collections = {
  friend: {
    label: "Friend",
    forWhom: "your friend",
    guide: "/blog/birthday-gifts-for-best-friend",
    guideLabel: "Birthday gifts for a best friend",
    ideas: {
      15: [
        [4, "A photo booth strip", "Print four phone photos in a row. On the back, write what happened five minutes after the last one."],
        [8, "A hometown snack", "Pick up the treat you used to split after school. Draw a tiny map of the walk home on the bag."],
        [12, "A paperback with clues", "Wrap a used book and write three clues about the plot on the paper. Keep the title a surprise."],
      ],
      25: [
        [10, "A playlist and a pastry", "Make a five-song soundtrack to a trip you took together. Bring their usual bakery order and listen over breakfast."],
        [16, "A tiny art night", "Split a pack of postcards and a watercolor set. Paint the same place from memory, then swap cards."],
        [20, "A secondhand record", "Find the album you used to play on repeat. Check that they have a turntable and tuck a note beside your favorite track."],
      ],
      50: [
        [26, "A long-distance movie night", "Send their favorite movie snacks and cover a rental. Choose a title you can both stream and agree on a start time."],
        [34, "A photo walk for two", "Take a disposable camera on a walk through your old neighborhood. Check the cost of developing the roll before buying it."],
        [42, "A bookstore afternoon", "Take them to a local bookshop to choose a book each. Save the rest for coffee and an exchange of first impressions."],
      ],
    },
  },
  partner: {
    label: "Partner",
    forWhom: "your partner",
    guide: "/blog/valentines-day-gifts-under-50",
    guideLabel: "Date ideas and gifts for two",
    ideas: {
      15: [
        [3, "Three dates in envelopes", "Write a rainy-day plan, a sunny-day plan and a lazy Sunday plan. Let them open one this week."],
        [8, "A dessert tasting", "Pick up two different slices of cake. Cut each in half and make a scorecard for frosting, texture and the best last bite."],
        [12, "A breakfast delivery", "Leave their favorite breakfast outside the bedroom with a handwritten menu. Take the dishes, too."],
      ],
      25: [
        [10, "A map of firsts", "Mark your first date, first shared meal and favorite detour on a printed map. Put a small heart where you want to go next."],
        [17, "A kitchen dance night", "Build a dinner around one song from the year you met. Put the speaker in the kitchen and do the cooking."],
        [22, "A new cutting for their shelf", "Choose a plant they have admired and a pot that fits the windowsill. Check the light and whether it suits any pets."],
      ],
      50: [
        [26, "An at-home pasta class", "Set aside an evening to make gnocchi together. Bring potatoes, flour, sauce and a printed recipe with room for notes."],
        [36, "A year in twelve photos", "Choose one photo from each month. Give every picture a one-line caption that only the two of you would understand."],
        [44, "A matinee and a walk", "Choose a film they mentioned and check the total for two tickets. Plan a walk afterward past a place you both love."],
      ],
    },
  },
  mom: {
    label: "Mom",
    forWhom: "Mom",
    guide: "/blog/birthday-gifts-for-mom",
    guideLabel: "Birthday ideas for Mom",
    ideas: {
      15: [
        [4, "A family voice postcard", "Ask everyone for a ten-second memory. Join the clips into one recording and give her a card with a private listening link."],
        [8, "A bouquet in a jam jar", "Choose a few stems in her favorite color. Tie a tag around a clean jar with a memory of her garden or kitchen."],
        [12, "A puzzle and tea break", "Bring a fresh crossword book and the tea she always keeps on hand. Sit down together for the first puzzle."],
      ],
      25: [
        [9, "A recipe rescue", "Copy a fading recipe onto sturdy cards. Keep her side notes and splashes in a photo of the original on the back."],
        [16, "A reading corner refill", "Choose a magazine on her current hobby, a favorite snack and a bookmark made from a family photograph."],
        [21, "A freezer dinner", "Make a dish she normally cooks for everyone else. Portion it for her household and label each container with reheating instructions."],
      ],
      50: [
        [27, "A garden morning", "Bring seedlings suited to her space and spend the morning planting them with her. Leave a hand-drawn list of what went where."],
        [35, "A family calendar", "Turn twelve family photos into a printed calendar. Add birthdays by hand and circle a day each month when you can visit or call."],
        [43, "An afternoon at the museum", "Look up a show on a subject she loves. Check admission for two, choose a quiet time and handle the travel plans."],
      ],
    },
  },
  dad: {
    label: "Dad",
    forWhom: "Dad",
    guide: "/blog/birthday-gifts-for-dad-who-wants-nothing",
    guideLabel: "Ideas for the dad who wants nothing",
    ideas: {
      15: [
        [5, "A pocket field notebook", "Label the first page for something he keeps track of, from garden dates to baseball scores. Add a short pencil."],
        [9, "A blind coffee tasting", "Pick two small coffee samples ground for his brewer. Label them A and B and taste them together before revealing the names."],
        [12, "An old photo brought back", "Print a photo of a place he talks about and put it in a small frame. Ask him to tell you the story behind it."],
      ],
      25: [
        [10, "A local history hunt", "Look for a used book about the town he grew up in. Mark a street or building you recognize from his stories."],
        [15, "A spice blend with his name", "Mix a mild and a smoky version of a seasoning he likes. Label two small jars with the ingredients and a dinner date."],
        [22, "A project refill", "Find the sandpaper, drawing pencils or fishing line he buys repeatedly. Photograph the label first to get the right size or grade."],
      ],
      50: [
        [27, "A weatherproof walk kit", "Trace a short trail he likes on a map. Pair it with socks in his usual size and pack a snack for the halfway point."],
        [34, "A game from his childhood", "Track down a secondhand copy of a board game he remembers. Count the pieces and set it up before he arrives."],
        [42, "A diner tour", "Take him to the breakfast spot he still talks about. Check the menu for two and leave room for the tip and the trip home."],
      ],
    },
  },
  coworker: {
    label: "Coworker",
    forWhom: "your coworker",
    guide: "/blog/birthday-gifts-for-coworkers-under-25",
    guideLabel: "More office gifts under $25",
    ideas: {
      15: [
        [4, "A specific thank-you", "Write down one way they made a difficult day easier. Slip the note into a card with a photo of the project you finished."],
        [8, "A meeting notebook", "Pick the size they already carry. Add sticky tabs for decisions and follow-ups, leaving the pages blank for their own system."],
        [12, "A coffee break on you", "Choose a small voucher for the café they actually use. Check that it works at their branch or in their ordering app."],
      ],
      25: [
        [10, "An untangled commute", "Pair reusable cable ties with a small zip pouch. Pick a shape that fits the charger they carry between home and work."],
        [16, "A desk puzzle", "Look for a compact puzzle with a lid that doubles as a tray. Choose a scene tied to a place they mention often."],
        [20, "A lunch-hour book pick", "Choose a local bookstore voucher and include a short reading list based on a conversation you had over lunch."],
      ],
      50: [
        [26, "A team breakfast", "Pool the budget for pastries from a nearby bakery. Check preferences and label the choices before the team arrives."],
        [34, "A farewell book", "Collect one sentence from each teammate and print a small book. Leave a blank page for signatures on the last day."],
        [42, "A group lunch credit", "For a team gift, choose a lunch spot close to the recipient. Check workplace gift limits and any delivery fees before buying."],
      ],
    },
  },
} as const satisfies Record<string, Collection>;

export type Recipient = keyof typeof collections;
