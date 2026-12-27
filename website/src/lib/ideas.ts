/**
 * Sample ideas for the interactive preview. Titles, angles and tags come from the backend's
 * starter decks (backend-swipey/app/seed.py); the scripts were written for this site.
 */
export type DeckNiche = "tech" | "gaming" | "fashion";

export interface Idea {
  id: string;
  niche: DeckNiche;
  category: string;
  title: string;
  description: string;
  tags: string[];
  script: string;
}

type Row = [category: string, title: string, description: string, tags: string, script: string];

const TECH: Row[] = [
  [
    "Review",
    "30 days with a foldable as my only phone",
    "Living-with-it review: the crease at month one, pocket comfort, app continuity, and whether the novelty survives a real routine.",
    "#Foldable #Review #LongTerm",
    "Thirty days ago I put my normal phone in a drawer and told myself I couldn't open it.\n\nWeek one, I unfolded this thing for everything. Texts, weather, checking the time. By week two I'd stopped, and that's when the review really started.\n\nHere's the crease on day one. Here it is today, same light, same angle. You'll feel it before you see it.\n\nWhat I'd miss most is reading on the train. What I won't miss is my jacket pocket. Let me show you both, then I'll tell you if the drawer stays shut.",
  ],
  [
    "Review",
    "Camera shootout: $400 vs $1200",
    "Shoot the same 6 scenes on a budget phone and a flagship, blind-rank them on screen, and reveal prices last. Let the cheap phone win at least once.",
    "#Camera #Comparison #Budget",
    "Six scenes, two phones, and I'm not telling you which is which until the end.\n\nGrab a pen. For every pair, write down A or B. No pausing to zoom in, because nobody does that on a feed.\n\nScene one is a face by a window. Scene two is the one that broke me: a neon sign at midnight. I was certain, and I was wrong.\n\nScore yourself out of six. Then I'll put the prices on screen, and you can decide what that extra eight hundred dollars was buying.",
  ],
  [
    "Short form",
    "Should you upgrade? The 2-year rule",
    "A 45-second framework: compare your current phone's camera, battery health, and update support against the new model before you spend a cent.",
    "#Upgrade #Advice #Shorts",
    "Before you buy a new phone, check three things on the one in your hand.\n\nOne: battery health. Under eighty percent? A new battery costs a fraction of a new phone.\n\nTwo: updates. If yours still gets security patches for two more years, it isn't old.\n\nThree: open your last twenty photos. If you like them, you don't have a camera problem.\n\nTwo out of three pass? Keep it. Set a reminder for next year and go spend that money on a trip worth photographing.",
  ],
  [
    "Long form",
    "The truth about on-device AI photo editing",
    "Test the magic-eraser style tools on real messy photos. Show the failures, not just the demo shots, and explain what runs locally vs in the cloud.",
    "#AI #Photography #DeepDive",
    "Every demo of this feature uses the same photo: one stranger, clean beach, blue sky. So I brought my worst photos.\n\nA wedding with a waiter behind the bride. A concert with forty phones in the air. My dog, mid-blur, in front of a fence.\n\nI'll run each one in flight mode first. If the button still works, it's happening on the phone. If it asks for a connection, your photo is going somewhere.\n\nThe fence is where it falls apart. Watch the third post from the left.",
  ],
  [
    "Review",
    "Best USB-C accessories after the EU mandate",
    "Round up cables, hubs, and chargers that actually hit the speeds they claim. Include one cheap pick that punches above its price.",
    "#Accessories #USBC #Roundup",
    "This is a drawer of USB-C cables. They look identical. Four of them are lying to you.\n\nI tested each one the boring way: same laptop, same drive, same fifty-gigabyte folder, and a power meter in the middle.\n\nThe fast ones finish before I'm done with this sentence. The slowest took long enough to make coffee, and it was the one with the nicest box.\n\nI'll rank them, then show you the cheap one I bought three more of with my own money.",
  ],
  [
    "Short form",
    "3 phone settings you should change today",
    "Punchy list: refresh-rate, adaptive battery, and the privacy toggle most people never find. One tip per beat, fast cuts.",
    "#Tips #Settings #Shorts",
    "Three settings. Thirty seconds. Go.\n\nRefresh rate. Lots of phones ship with the smooth mode turned off to protect the battery claim on the box. Display, motion smoothness, high.\n\nAdaptive battery. Turn it on and your phone stops feeding apps you opened once in March.\n\nAnd the one nobody finds: privacy, permission manager, location. Scroll that list. Why does your torch app know where you live?\n\nFix that last one first. Then send this to whoever just came to mind.",
  ],
  [
    "Long form",
    "Why mid-range phones feel flagship now",
    "Break down the trickle-down of displays, chipsets, and cameras. Argue the price of 'good enough' has quietly collapsed.",
    "#MidRange #Analysis #Value",
    "I handed this phone to five friends and asked what it cost. The lowest guess was double the real price.\n\nSo what happened? Screens went first. The panel in here would have been a headline feature a few years ago. Then chips got fast enough that nobody in the room could spot the difference.\n\nCameras are the last wall, and I'll show you exactly where it still stands: zoom, and video after dark.\n\nIf you don't need those two things, the expensive phone is a gift to yourself. That's allowed. Just know it.",
  ],
  [
    "Short form",
    "The accessory that fixed my phone's worst flaw",
    "Tease the flaw first, then reveal a sub-$20 fix. End on a before/after that makes the upgrade obvious.",
    "#Accessories #Hack #Shorts",
    "I love this phone. I can't put it on a table.\n\nListen to that. Every tap, it rocks like a bad restaurant chair, because the camera bump only sits on one side.\n\nI nearly returned it. Then I spent less than a pizza on this: a case with a ridge along the back that matches the bump.\n\nSame table, same typing. Silence.\n\nThat's the whole video. If your phone wobbles, the fix is in the description, and no, they didn't send it to me.",
  ],
];

const GAMING: Row[] = [
  [
    "Review",
    "This indie roguelike ate my whole weekend",
    "Open mid-run at a near-death moment, then rewind to explain the loop. Sell the 'one more run' feeling without spoiling the unlocks.",
    "#Indie #Roguelike #Review",
    "One hit left. No potions. The boss is doing the thing with the bells.\n\nLet me rewind, because forty hours ago I'd never heard of this game.\n\nIt starts small: one weapon, one room, one bad decision. You die, and the game gives you a new way to be wrong. That's the hook. Every failure comes home with a souvenir.\n\nI won't tell you what's behind the third door. I'll just say I found it at two in the morning and said a word my neighbours heard.",
  ],
  [
    "Live stream",
    "First impressions: blind playthrough live",
    "Go in with zero trailers watched. React in real time, take chat's bets on the first plot twist, and rate it after the opening hour.",
    "#LiveStream #FirstLook #Reaction",
    "I've seen one screenshot of this game and I've had the title muted for a month. We're going in clean.\n\nHouse rules. No spoilers in chat, even if you're subtle, because you're not subtle. Before the first cutscene ends, place your bets: who betrays us?\n\nI'll play one hour, no pausing to look things up. Then I give it a score out of ten and I have to defend it to you.\n\nHeadphones on. Somebody clip my face if it's a horror game.",
  ],
  [
    "Long form",
    "How a speedrun record actually falls",
    "Frame-by-frame breakdown of the trick that saved 4 seconds. Explain the risk vs reward so a non-speedrunner gets why it's huge.",
    "#Speedrun #Breakdown #Esports",
    "This record stood for two years. It fell because of a jump most players would call a mistake.\n\nWatch it at full speed. Looks like nothing. Now frame by frame: the runner leaves the ledge early, clips the corner, and the game thinks he's already landed.\n\nFour seconds saved. In a run this tight, that's a canyon.\n\nThe catch is what happens if he's one frame late: straight back to the menu, two hours gone. He tried it on the attempt that counted. Here's what his hands were doing.",
  ],
  [
    "Short form",
    "Best settings for max FPS (no quality loss)",
    "Five toggles that buy frames without making the game look worse. Show the FPS counter jump on each change.",
    "#FPS #Optimization #Guide",
    "Watch the number in the corner. We start at 71.\n\nShadows from ultra to high. You can't see it. The counter can.\n\nVolumetric fog, medium. Motion blur, off, because why was it ever on. Reflections down one step.\n\nLast one: turn on upscaling, quality mode, not performance.\n\nLook at the corner now. Same scene, same spot, and I'll flip between before and after. If you can tell which is which without the counter, tell me in the comments.",
  ],
  [
    "Review",
    "Indie spotlight: the game no one's covering",
    "Champion an under-1000-review gem. Lead with the single mechanic that makes it special and a call to wishlist it.",
    "#Indie #Spotlight #HiddenGem",
    "In this game your map is wrong, and that's the point.\n\nYou draw it yourself, by hand, from what villagers tell you. Some of them are mistaken. One of them is lying. Around hour three I realised I'd drawn a river that doesn't exist and built my whole route on it.\n\nI've never felt so clever and so stupid in the same evening.\n\nHardly anyone has reviewed it. Two people made it. If that sounds like your kind of trouble, wishlist it now, because that number decides if they get to make another.",
  ],
  [
    "Live stream",
    "Beating the hardest boss on stream tonight",
    "Set a clear stakes goal, track attempt count on an overlay, and let chat suggest one strategy per death. Payoff is the clear.",
    "#LiveStream #Challenge #Boss",
    "The counter in the corner says zero. It will not say zero for long.\n\nHere's the deal. We don't end the stream until this boss is down. Every time I die, chat picks one change: a weapon, a charm, a terrible idea. I have to use it.\n\nPhase one I know. Phase two I've seen twice. Phase three is a rumour.\n\nIf we get there before fifty deaths, I'll do the next one with the sound off. Somebody start the prediction. Here we go.",
  ],
  [
    "Short form",
    "Ranking every starter from worst to best",
    "Fast, opinionated tier list. Bait the comments by putting the fan-favorite low and defending it in one line.",
    "#TierList #Ranking #Shorts",
    "Every starter, worst to best, no ties, no mercy.\n\nBottom of the list, and I can hear you typing already, is the one on your childhood lunchbox. Great design. Useless by the second gym. I said what I said.\n\nThe middle is all grass types, because the middle is always grass types.\n\nTop three: the one that carried your first playthrough, the one you pretend you picked, and number one, which nobody expects.\n\nPut your list below. If yours starts with the lunchbox, bring evidence.",
  ],
  [
    "Live stream",
    "Co-op chaos: carrying random teammates",
    "Clip-bait the funniest fails, narrate the comeback, and end on the clutch. Build the episode around one impossible win.",
    "#CoOp #Clips #Multiplayer",
    "I queued with three strangers. One of them had no microphone, one had too much microphone, and one was eating soup.\n\nRound one, soup guy drives us into a lake. Round two, same lake.\n\nThen something changes. No-mic starts pinging the map, and every ping is perfect. We go quiet. We follow the pings.\n\nLast round, everyone's down but no-mic, one against four. I'm not going to talk over this. Just watch.\n\nWe never found out who they were. If you're out there: thank you. Soup guy says hi.",
  ],
];

const FASHION: Row[] = [
  [
    "GRWM",
    "GRWM for a last-minute dinner date",
    "Talk through the outfit decision in real time: the base piece, the one risky accessory, and the shoe swap that pulls it together. Keep it conversational.",
    "#GRWM #OOTD #DateNight",
    "He said seven. It's six twenty. My hair is wet. Let's go.\n\nBase first: black slip dress, because it has never once let me down. It's a little quiet, though, so we need one risk.\n\nOption A is the red belt. Option B is my grandmother's enormous earrings. I'm looking at you like you can answer.\n\nEarrings. Obviously.\n\nThese heels are wrong, they're trying too hard. Loafers? Oh. Oh, that's the one. Six fifty-one. Where are my keys?",
  ],
  [
    "Haul",
    "Affordable haul: everything under $40",
    "Try-on haul of budget finds. Rate each piece on fit, fabric, and how many outfits it unlocks. Flag the one return and the one repeat-buy.",
    "#Haul #Affordable #TryOn",
    "Eight pieces, nothing over forty dollars, and one of them is going straight back.\n\nEverything gets three scores: fit, fabric, and how many outfits I can build with it in sixty seconds.\n\nThese trousers look like a mistake on the hanger. On? Nine outfits. I counted. I'm buying the other colour while you watch.\n\nThis cardigan photographed beautifully and feels like a carpet tile. That's the return.\n\nStay for the last one. It was the cheapest thing in the bag and three people asked about it at lunch.",
  ],
  [
    "Long form",
    "The quiet luxury trend, decoded",
    "Break down what actually makes a look read as 'quiet luxury' (fabric, fit, and neutral palette), then recreate it on a normal budget.",
    "#QuietLuxury #TrendGuide #Style",
    "Two beige coats. One costs more than my rent. Which one? Take a second.\n\nIt's hard, and that's useful, because it tells you what your eye is reading. It isn't the price. It's where the shoulder seam sits, whether the hem hangs straight, and how the cloth moves when I turn.\n\nSo here's the plan: one good fabric, one trip to the tailor, and three colours that already live in your wardrobe.\n\nI spent an ordinary amount of money on this. Let me show you where every bit of it went.",
  ],
  [
    "Post",
    "Outfit of the day: one blazer, three ways",
    "Style a single blazer for work, weekend, and night out. Show the swap pieces and explain why each combo changes the vibe.",
    "#OOTD #Styling #Versatile",
    "One navy blazer. Three completely different people.\n\nMonday: buttoned, white shirt, straight trousers. She answers emails with full stops.\n\nSaturday: sleeves pushed up, old band tee, jeans with a history. Same jacket, but now it looks borrowed, and that's the trick. Undo one formal thing and the rest relaxes.\n\nSaturday night: nothing underneath but a slip top, and the loudest earrings I own.\n\nWhich one are you wearing first? Tell me and I'll do the next post around it.",
  ],
  [
    "Haul",
    "Trying the viral Y2K denim everyone's posting",
    "Honest try-on of the low-rise revival. Who it flatters, how to size it, and the tops that balance the proportion.",
    "#Y2K #Denim #TryOn",
    "I wore low-rise jeans the first time round. I have photos. I swore never again. Anyway, I bought three pairs.\n\nSizing first: go up one. The waist sits on your hips now, so your usual number is a lie.\n\nPair one is a no, and I'm going to sit down on camera so you understand why.\n\nPair two works, because the leg is long and wide and it evens everything out. Add a top that ends right at the waistband. Not above it.\n\nPair three? I'm annoyed at how much I like pair three.",
  ],
  [
    "Long form",
    "Build a 10-piece capsule wardrobe",
    "Pick 10 pieces that make 20+ outfits. Lay out the formula (neutrals, one statement, layering) and show the grid of combinations.",
    "#Capsule #Minimalist #Wardrobe",
    "Everything I'm wearing this month fits on this one rail. Ten pieces. I'll prove it makes more than twenty outfits, because I've laid them all out on the floor behind me.\n\nThe formula: four tops, three bottoms, two layers, one thing with a personality.\n\nThe layers do most of the work. Every one you add doubles what's under it.\n\nThe personality piece is where people panic and buy beige. Don't. Mine's a green silk shirt, and it's in seven of these.\n\nPause here and screenshot the grid.",
  ],
  [
    "GRWM",
    "Get ready with me: thrifted-only outfit",
    "Style a full look using only second-hand finds. Narrate the thrift-flip: what you hemmed, tucked, or belted to make it look intentional.",
    "#Thrifted #GRWM #Sustainable",
    "Everything I'm about to put on belonged to somebody else first.\n\nThe trousers were a men's forty. I took the waist in with two darts, and I'll show you the inside because it's ugly and it doesn't matter.\n\nThe shirt had a stain on the cuff. Roll the cuff. Done.\n\nIt still looks like a costume at this point, so: belt. The belt is what makes it look like I meant it.\n\nWhole outfit, less than one new T-shirt. The shoes were free, and that's a story for another video.",
  ],
  [
    "Post",
    "5 ways to instantly elevate a basic outfit",
    "Quick list: tuck, cuff, layer, accessorize, tailor. Show a plain jeans-and-tee before/after for each tweak.",
    "#StyleTips #Everyday #Basics",
    "White tee, blue jeans. We're not buying anything. Five tweaks, one at a time.\n\nTuck just the front. You have a waist again.\n\nCuff the jeans once, so there's ankle between hem and shoe.\n\nLayer an open shirt over the top and let it hang.\n\nOne accessory. One. Pick the thing you'd grab in a fire.\n\nAnd the one people skip: get the tee shortened. It costs almost nothing and it changes everything above.\n\nSwipe back to the first photo. Same clothes.",
  ],
];

const build = (niche: DeckNiche, rows: Row[]): Idea[] =>
  rows.map(([category, title, description, tags, script], i) => ({
    id: `${niche}-${i + 1}`,
    niche,
    category,
    title,
    description,
    tags: tags.split(" "),
    script,
  }));

export const DECKS: Record<DeckNiche, Idea[]> = {
  tech: build("tech", TECH),
  gaming: build("gaming", GAMING),
  fashion: build("fashion", FASHION),
};

export const isDeckNiche = (id: string): id is DeckNiche => id in DECKS;
