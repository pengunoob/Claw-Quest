const STORAGE_KEY = "clawQuestStateV4";
const LEGACY_STORAGE_KEYS = ["clawQuestStateV3"];
const PIT_SIZE = 10;
const MIN_PIT_SIZE = 7;
const CLAW_HOME = 50;
const CLAW_CHUTE = 84;
const PRIZE_HOVER_TOLERANCE = 5.4;
const BASE_MISS_CHANCE = 0.08;
const MAX_MISS_CHANCE = 0.34;
const BREAK_COOLDOWN_MS = 2 * 60 * 60 * 1000;

const defaultActiveSkins = {
  claw: "classic",
  border: "classic",
  cabinet: "classic",
  color: "classic",
  background: "classic",
  showcase: "classic",
  text: "classic",
  full: "classic"
};

const rarityConfig = {
  common: { label: "Common", weight: 48, price: 40, repeatCaps: 16 },
  rare: { label: "Rare", weight: 28, price: 95, repeatCaps: 38 },
  epic: { label: "Epic", weight: 16, price: 190, repeatCaps: 82 },
  legendary: { label: "Legendary", weight: 8, price: 360, repeatCaps: 170 }
};

const taskTypes = {
  daily: { label: "Daily", plays: 1 },
  weekly: { label: "Weekly", plays: 2 },
  monthly: { label: "Monthly", plays: 4 },
  longterm: { label: "Long term", plays: 7 }
};

const typeLabels = {
  claw: "Claw skin",
  border: "Border theme",
  cabinet: "Cabinet theme",
  color: "Color theme",
  background: "Background",
  showcase: "Showcase",
  text: "Text skin",
  full: "Full theme"
};

const skinSeeds = [
  ["Bubblegum Claw", "claw", "common", "Pink claw finish", "#ff3f9f", "#ffe1f2"],
  ["Mint Claw", "claw", "common", "Fresh green claw finish", "#32df82", "#ddfff0"],
  ["Lemon Stand Cabinet", "cabinet", "common", "Yellow-green cabinet theme", "#ffd447", "#32df82"],
  ["Soda Pop Cabinet", "cabinet", "common", "Fizzy blue-pink cabinet", "#24c6dc", "#ff3f9f"],
  ["Candy Frame", "border", "common", "Candy-colored border", "#ff3f9f", "#24c6dc"],
  ["Neon Rail Frame", "border", "common", "Blue and pink rail border", "#1247ff", "#ff3f9f"],
  ["Sunset Pop", "color", "common", "Warm orange-pink UI palette", "#ff7a55", "#24c6dc"],
  ["Arcade Carpet", "background", "common", "Classic patterned arcade floor backdrop", "#3b1c72", "#ff3f9f"],
  ["Sticker Bomb Glass", "showcase", "common", "Sticker decals on the machine glass", "#ffffff", "#ff8b35"],
  ["Cherry Token Claw", "claw", "common", "Red arcade-token claw", "#ff4f63", "#ffd447"],
  ["Blue Raspberry Cabinet", "cabinet", "common", "Cool blue machine shell", "#24c6dc", "#1a8cff"],
  ["Prize Stripe Frame", "border", "common", "Striped prize-booth border", "#ff3f9f", "#ffd447"],
  ["Cotton Candy Text", "text", "common", "Pink and cyan heading colors", "#ff9bd6", "#24c6dc"],
  ["Quarter Slot Gold", "cabinet", "common", "Gold coin-slot accents", "#ffd447", "#ff8b35"],
  ["Gumball Window", "showcase", "common", "Round candy-glass highlights", "#ff3f9f", "#32df82"],
  ["Orange Cream Cabinet", "cabinet", "common", "Orange and white cabinet finish", "#ff8b35", "#fff4df"],
  ["Ticket Stub Frame", "border", "common", "Dashed ticket-style edges", "#ff8b35", "#ffd447"],
  ["Pixel Sticker Set", "showcase", "common", "Pixel stickers around display", "#6a4cff", "#ffd447"],
  ["Lemon Lime Text", "text", "common", "Bright citrus text colors", "#d9ff6a", "#32df82"],
  ["Cherry Soda Background", "background", "common", "Red soda-pop gradient backdrop", "#ff4f63", "#ff8b35"],
  ["Plastic Toy Claw", "claw", "common", "Glossy toy-like claw", "#ffcfdf", "#24c6dc"],
  ["Prize Bin Pastel", "showcase", "common", "Softer pastel prize pit colors", "#ffd7ef", "#bff5ff"],
  ["Snack Bar Cabinet", "cabinet", "common", "Concession-stand palette", "#ff8b35", "#ffe9a8"],
  ["Arcade Blue Frame", "border", "common", "Simple electric blue border", "#1a8cff", "#24c6dc"],
  ["Lucky Button Deck", "cabinet", "common", "Green control-deck accents", "#32df82", "#ffd447"],
  ["Confetti Glass", "showcase", "common", "Static confetti specks on glass", "#ff3f9f", "#ffd447"],
  ["Bubble Letter Text", "text", "common", "Chunkier arcade text treatment", "#6a4cff", "#ffd447"],
  ["Day Pass Colors", "color", "common", "Bright daytime palette", "#ffe96f", "#36d2f4"],
  ["Token Bronze Claw", "claw", "common", "Bronze metal claw", "#b87333", "#ffd69a"],
  ["Foam Prize Pit", "showcase", "common", "Soft foam-like bottom bin", "#d8ffe8", "#ffd7ef"],
  ["Cream Soda Cabinet", "cabinet", "common", "Cream and coral cabinet", "#fff3d6", "#ff7a55"],
  ["High Score Frame", "border", "common", "Scoreboard-style trim", "#21133f", "#32df82"],
  ["Sticky Note Colors", "color", "common", "Task-board yellow palette", "#fff16e", "#5bd3ff"],
  ["Mini Marquee Lights", "cabinet", "common", "Extra bulb color accents", "#ffd447", "#ff3f9f"],
  ["Arcade Floor Glow", "background", "common", "Subtle floor-glow backdrop", "#21133f", "#24c6dc"],
  ["Chrome Claw", "claw", "rare", "Metallic reflective claw", "#cad2df", "#24c6dc"],
  ["Galaxy Cabinet", "cabinet", "rare", "Dark cosmic cabinet colors", "#21133f", "#6a4cff"],
  ["Mint Byte Colors", "color", "rare", "Cool mint-cyan palette", "#32df82", "#24c6dc"],
  ["Ticket Frame", "border", "rare", "Dashed ticket frame", "#ff8b35", "#ffd447"],
  ["Lucky Seven Claw", "claw", "rare", "Red and gold casino claw", "#d7182a", "#ffd447"],
  ["Prize Vault Cabinet", "cabinet", "rare", "Safe-door cabinet accents", "#394150", "#ffd447"],
  ["Moonlit Arcade", "background", "rare", "Night arcade gradient", "#160c2b", "#6a4cff"],
  ["Laser Grid Glass", "showcase", "rare", "Grid overlay on glass", "#24c6dc", "#6a4cff"],
  ["Jackpot Text", "text", "rare", "Gold prize text accents", "#ffd447", "#ff8b35"],
  ["Blue Flame Claw", "claw", "rare", "Blue flame-painted claw", "#1a8cff", "#9ff5ff"],
  ["Pinball Bumper Frame", "border", "rare", "Bumper-inspired rounded trim", "#ff4f63", "#ffd447"],
  ["Jelly Cabinet", "cabinet", "rare", "Translucent candy-machine feel", "#ff9bd6", "#24c6dc"],
  ["Synthwave Colors", "color", "rare", "Magenta and cyan retro palette", "#ff3f9f", "#24c6dc"],
  ["Sticker Prize Window", "showcase", "rare", "Sticker-trimmed prize window", "#ffd447", "#6a4cff"],
  ["Blacklight Carpet", "background", "rare", "UV arcade carpet style", "#160c2b", "#ff3f9f"],
  ["Coin Cascade Frame", "border", "rare", "Coin-pattern frame", "#ffd447", "#ff8b35"],
  ["Snow Cone Cabinet", "cabinet", "rare", "Icy red-blue cabinet", "#ff4f63", "#24c6dc"],
  ["Turbo Text", "text", "rare", "Slanted racing-style labels", "#ff8b35", "#21133f"],
  ["Glitter Claw", "claw", "rare", "Sparkly claw finish", "#ff9bd6", "#ffd447"],
  ["Prize Portal Glass", "showcase", "rare", "Portal-ring glass accents", "#6a4cff", "#24c6dc"],
  ["Retro CRT Colors", "color", "rare", "Old-screen green and purple palette", "#32df82", "#6a4cff"],
  ["Raceway Cabinet", "cabinet", "rare", "Checkered cabinet trim", "#ffffff", "#21133f"],
  ["Token Rain Background", "background", "rare", "Falling-token pattern backdrop", "#ffd447", "#21133f"],
  ["Bubble Tube Frame", "border", "rare", "Tube-like rounded trim", "#24c6dc", "#ffffff"],
  ["Firecracker Claw", "claw", "rare", "Red and yellow burst paint", "#ff4f63", "#ffd447"],
  ["Crane Night Cabinet", "cabinet", "rare", "Dark cabinet with lit controls", "#21133f", "#ff3f9f"],
  ["Sour Candy Colors", "color", "rare", "Lime and purple UI palette", "#d9ff6a", "#6a4cff"],
  ["Arcade Badge Text", "text", "rare", "Badge-style labels", "#ffd447", "#ff3f9f"],
  ["Capsule Shelf", "showcase", "rare", "Capsule display trim", "#24c6dc", "#ffd447"],
  ["Prize Ribbon Frame", "border", "rare", "Ribbon-wrapped edges", "#ff3f9f", "#ffd447"],
  ["Laser Loop Frame", "border", "epic", "Animated border pulse", "#6a4cff", "#24c6dc", "pulse"],
  ["Night Glow Colors", "color", "epic", "Dark glowing UI palette", "#160c2b", "#ff3f9f", "glow"],
  ["Prism Claw", "claw", "epic", "Animated rainbow shine on claw", "#ff3f9f", "#24c6dc", "shimmer"],
  ["Storm Cabinet", "cabinet", "epic", "Flashing storm-light cabinet accents", "#394150", "#24c6dc", "flicker"],
  ["Hologram Glass", "showcase", "epic", "Animated shimmer over machine glass", "#9ff5ff", "#6a4cff", "shimmer"],
  ["Meteor Shower Background", "background", "epic", "Slow drifting star streaks", "#160c2b", "#ffd447", "drift"],
  ["Plasma Text", "text", "epic", "Pulsing neon text glow", "#ff3f9f", "#24c6dc", "pulse"],
  ["Chrome Dragon Claw", "claw", "epic", "Metallic claw with ember glow", "#cad2df", "#ff8b35", "glow"],
  ["Vortex Cabinet", "cabinet", "epic", "Rotating color-band marquee", "#6a4cff", "#ff3f9f", "shift"],
  ["Glitch Frame", "border", "epic", "Jittering pixel border animation", "#24c6dc", "#ff3f9f", "glitch"],
  ["Aurora Arcade", "color", "epic", "Slow color-drift background", "#32df82", "#6a4cff", "drift"],
  ["Crystal Prize Pit", "showcase", "epic", "Sparkling crystal bin effect", "#bff5ff", "#6a4cff", "sparkle"],
  ["Turbo Coin Background", "background", "epic", "Scrolling coin trail backdrop", "#ffd447", "#ff8b35", "scroll"],
  ["Phantom Claw", "claw", "epic", "Transparent ghost-claw shimmer", "#dfe8ff", "#6a4cff", "shimmer"],
  ["Reactor Cabinet", "cabinet", "epic", "Pulsing reactor-core accents", "#32df82", "#21133f", "pulse"],
  ["Rainbow Scanline Text", "text", "epic", "Moving scanline through headings", "#ff3f9f", "#ffd447", "scan"],
  ["Star Ticket Frame", "border", "epic", "Twinkling ticket border", "#ffd447", "#6a4cff", "sparkle"],
  ["Bubble Warp Glass", "showcase", "epic", "Floating bubble animation", "#24c6dc", "#ffffff", "float"],
  ["Gold Rush Cabinet", "cabinet", "epic", "Animated gold glints", "#ffd447", "#ff8b35", "sparkle"],
  ["Comet Claw", "claw", "epic", "Trailing light streak on claw movement", "#24c6dc", "#ffd447", "trail"],
  ["Pixel Storm Colors", "color", "epic", "Animated pixel sparkle palette", "#21133f", "#32df82", "sparkle"],
  ["Neon Rain Background", "background", "epic", "Falling light streaks", "#160c2b", "#24c6dc", "rain"],
  ["Prize Magnet Showcase", "showcase", "epic", "Magnetic ring pulse near prizes", "#6a4cff", "#32df82", "pulse"],
  ["Circuit Board Frame", "border", "epic", "Moving circuit-light border", "#32df82", "#21133f", "scan"],
  ["Carnival Midnight", "cabinet", "epic", "Dark carnival bulbs flicker", "#21133f", "#ff3f9f", "flicker"],
  ["Starforge Claw", "claw", "legendary", "Spark pulse and gold aura", "#160c2b", "#ffd447", "sparkle"],
  ["Prism Dance Cabinet", "cabinet", "legendary", "Animated rainbow marquee shimmer", "#ff3f9f", "#6a4cff", "shift"],
  ["Aurora Spin Colors", "color", "legendary", "Full-page animated aurora drift", "#24c6dc", "#ffd447", "drift"],
  ["Crown Jewel Frame", "border", "legendary", "Gem lights sparkle around panels", "#6a4cff", "#ffd447", "sparkle"],
  ["Black Hole Showcase", "showcase", "legendary", "Prize window gets orbiting glow rings", "#160c2b", "#6a4cff", "orbit"],
  ["Time Warp Claw", "claw", "legendary", "Claw leaves brief motion echoes", "#24c6dc", "#6a4cff", "trail"],
  ["Jackpot Universe", "background", "legendary", "Stars, coins, and lights drift slowly", "#160c2b", "#ffd447", "drift"],
  ["Dragon Parade Cabinet", "cabinet", "legendary", "Animated scale pattern and ember bulbs", "#ff8b35", "#21133f", "flicker"],
  ["Celestial Arcade Text", "text", "legendary", "Headings glow with moving starlight", "#ffd447", "#24c6dc", "sparkle"],
  ["Golden Finale Set", "full", "legendary", "Synchronized gold sparkle across app", "#ffd447", "#ff8b35", "sparkle"],
  ["Crane Operator Gloves", "claw", "rare", "Adds little glove cuffs to the claw arms", "#ff8b35", "#fff4df"],
  ["Magnet Claw", "claw", "epic", "Prize capsules wobble toward the claw before drop", "#394150", "#ff4f63", "magnet"],
  ["Suction Cup Claw", "claw", "rare", "Rubber plunger-style grabber", "#ff4f63", "#ffe1f2"],
  ["Toy Robot Claw", "claw", "epic", "Robot fingers with blinking joint lights", "#cad2df", "#32df82", "blink"],
  ["UFO Beam Claw", "claw", "legendary", "Tractor-beam cone while dropping", "#24c6dc", "#6a4cff", "beam"],
  ["Fishing Hook Rig", "claw", "rare", "Dangling hook-and-line look", "#b87333", "#cad2df"],
  ["Puppet String Claw", "claw", "epic", "Multi-string cable with bouncy drop", "#21133f", "#ffd447", "bounce"],
  ["Construction Grabber", "claw", "rare", "Industrial clamp with hazard striping", "#ffd447", "#21133f"],
  ["Crystal Pincer", "claw", "epic", "Faceted crystal tongs with sparkle flashes", "#bff5ff", "#6a4cff", "sparkle"],
  ["Clockwork Claw", "claw", "legendary", "Gears rotate near the claw joint", "#b87333", "#ffd447", "spin"],
  ["Prize Aquarium", "showcase", "epic", "Aquarium window with drifting bubbles", "#24c6dc", "#32df82", "float"],
  ["Mini Zoo Shelf", "showcase", "rare", "Tiny exhibit pedestals and rails", "#32df82", "#ffd447"],
  ["Space Capsule Bay", "showcase", "epic", "Docking slots with blinking runway lights", "#21133f", "#24c6dc", "blink"],
  ["Toy Workshop Bin", "showcase", "rare", "Workbench prize bin with screws and buttons", "#b87333", "#ff8b35"],
  ["Cloud Cradle", "showcase", "rare", "Soft cloud platforms in the prize pit", "#ffffff", "#bff5ff"],
  ["Volcano Prize Pit", "showcase", "legendary", "Lava glow with occasional ember pulses", "#ff4f63", "#ff8b35", "flicker"],
  ["Moon Base Window", "showcase", "epic", "Moon terrain and crater shadows", "#cad2df", "#6a4cff", "drift"],
  ["Haunted Display Case", "showcase", "epic", "Faint drifting ghost silhouettes", "#dfe8ff", "#6a4cff", "float"],
  ["Undersea Treasure Case", "showcase", "legendary", "Seaweed silhouettes and treasure glow", "#24c6dc", "#ffd447", "glow"],
  ["Bento Prize Tray", "showcase", "rare", "Segmented lunchbox compartments", "#ff7a55", "#fff4df"],
  ["Pinball Cabinet", "cabinet", "epic", "Pinball lanes and bumpers on cabinet sides", "#ff4f63", "#ffd447", "pulse"],
  ["Train Station Cabinet", "cabinet", "rare", "Flip-board station-sign marquee", "#394150", "#ffd447"],
  ["Movie Theater Cabinet", "cabinet", "rare", "Curtain trim and spotlight bulbs", "#d7182a", "#ffd447"],
  ["Potion Shop Cabinet", "cabinet", "epic", "Bottle shelves and glowing labels", "#6a4cff", "#32df82", "glow"],
  ["Rocket Launch Cabinet", "cabinet", "legendary", "Launch rails with exhaust flicker", "#ff4f63", "#cad2df", "flicker"],
  ["Library Arcade Cabinet", "cabinet", "rare", "Bookish shelf trim and label tabs", "#b87333", "#fff3d6"],
  ["Food Truck Cabinet", "cabinet", "epic", "Awning stripes and service-window trim", "#ff8b35", "#24c6dc", "shift"],
  ["Pirate Cove Cabinet", "cabinet", "epic", "Plank trim, rope edges, and lantern bulbs", "#b87333", "#ffd447", "flicker"],
  ["Observatory Cabinet", "cabinet", "legendary", "Telescope dome with star tracking lights", "#21133f", "#24c6dc", "scan"],
  ["Arcade Laundromat", "cabinet", "rare", "Washer-door trim and coin-op dials", "#ffffff", "#24c6dc"],
  ["Quest Log UI", "text", "rare", "RPG quest-entry task labels", "#b87333", "#ffd447"],
  ["Comic Book UI", "text", "epic", "Comic burst shadows and speech-bubble badges", "#ff4f63", "#ffd447", "pop"],
  ["Detective Case UI", "text", "rare", "File-folder label styling", "#394150", "#fff3d6"],
  ["Spellbook UI", "text", "epic", "Parchment title strips and rune dividers", "#6a4cff", "#ffd447", "glow"],
  ["Sports Scoreboard UI", "text", "rare", "Arena scoreboard stat numbers", "#21133f", "#32df82"],
  ["Radio Host UI", "text", "rare", "Broadcast lower-third messages", "#ff4f63", "#ffffff"],
  ["Dungeon Loot UI", "text", "epic", "Reward labels become loot cards", "#21133f", "#ffd447", "sparkle"],
  ["Lab Notes UI", "text", "rare", "Specimen-tag task metadata", "#ffffff", "#32df82"],
  ["Retro Terminal UI", "text", "epic", "Terminal panels and cursor blink", "#102f34", "#32df82", "blink"],
  ["Royal Decree UI", "text", "legendary", "Completed tasks stamp like wax-sealed proclamations", "#ffd447", "#d7182a", "stamp"],
  ["Conveyor Belt Frame", "border", "epic", "Moving conveyor-track border", "#394150", "#ffd447", "scroll"],
  ["Film Reel Frame", "border", "rare", "Reel holes along panel edges", "#21133f", "#ffffff"],
  ["Castle Wall Frame", "border", "rare", "Stone-block panel edges", "#8c7da1", "#cad2df"],
  ["Circuit Gate Frame", "border", "epic", "Powered circuit-gate corners", "#32df82", "#21133f", "scan"],
  ["Aquarium Tank Frame", "border", "epic", "Glass tank seams with bubbles", "#24c6dc", "#ffffff", "float"],
  ["Stage Lights Frame", "border", "legendary", "Sweeping spotlight beams on edges", "#ffd447", "#ff3f9f", "beam"],
  ["Racetrack Frame", "border", "rare", "Checkered corners and lane dividers", "#21133f", "#ffffff"],
  ["Rope Bridge Frame", "border", "rare", "Panels hang from rope-like borders", "#b87333", "#fff3d6"],
  ["Snow Globe Frame", "border", "epic", "Drifting snow particles along edges", "#bff5ff", "#ffffff", "snow"],
  ["Treasure Map Frame", "border", "legendary", "Aged map edges with dotted-route animation", "#b87333", "#ffd447", "route"],
  ["Rainy Window Background", "background", "epic", "Soft rain streaks over backdrop", "#394150", "#24c6dc", "rain"],
  ["Boardwalk Night Background", "background", "rare", "Carnival boardwalk at dusk", "#21133f", "#ff8b35"],
  ["Toy Box Room Background", "background", "rare", "Playful shelf silhouettes", "#ff9bd6", "#ffd447"],
  ["Starship Arcade Background", "background", "epic", "Arcade inside a spaceship", "#160c2b", "#24c6dc", "scan"],
  ["Rooftop Neon Background", "background", "epic", "City sign silhouettes glow behind app", "#21133f", "#ff3f9f", "glow"],
  ["Cozy Desk Background", "background", "rare", "Warm desk-mat task focus backdrop", "#fff3d6", "#ff8b35"],
  ["Snow Day Arcade Background", "background", "epic", "Gentle snowfall behind panels", "#bff5ff", "#ffffff", "snow"],
  ["Jungle Canopy Background", "background", "rare", "Leaf silhouettes and sun spots", "#116b39", "#d9ff6a"],
  ["Dream Factory Background", "background", "legendary", "Moving gears, clouds, and tiny light trails", "#6a4cff", "#ffd447", "drift"],
  ["Parade Street Background", "background", "legendary", "Confetti lanes and marquee flags drift subtly", "#ff3f9f", "#ffd447", "scroll"]
];

const skinSignatureRules = [
  [/royal|crown|jewel|decree|golden finale/, "royal"],
  [/black hole|time warp|universe|celestial|starforge|galaxy|star|meteor|comet|moon|observatory|starship|space/, "space"],
  [/dragon|ember|volcano|lava|fire|flame|firecracker|rocket|launch/, "fire"],
  [/robot|clockwork|gear|reactor|circuit|terminal|lab|hologram|glitch|crt|scanline|pixel/, "tech"],
  [/magnet|ufo|beam|portal|vortex|phantom|warp/, "gravity"],
  [/rain|storm|snow|ice|snow cone|snow day|snow globe/, "weather"],
  [/aquarium|undersea|seaweed|bubble|gumball|soda|jelly|foam|tube|bubbles/, "bubble"],
  [/candy|cotton|gum|sour|sticker|confetti|pastel|plastic|toy|snack|cream|cherry|orange|lemon|lime/, "candy"],
  [/coin|token|quarter|bronze|gold rush|jackpot|lucky|casino|ticket/, "prize"],
  [/pinball|race|turbo|scoreboard|sports|bumper|raceway|racetrack/, "arcade-sport"],
  [/comic|speech|burst/, "comic"],
  [/train|laundromat|food truck|movie|theater|library|workshop|desk|bento|potion|spellbook|detective|radio/, "story"],
  [/pirate|treasure|map|rope|castle|dungeon|quest|jungle|boardwalk|parade|carnival/, "adventure"],
  [/crystal|prism|aurora|chrome|glitter|glow|laser|neon|blacklight|plasma|synthwave/, "light"],
  [/cloud|haunted|dream|cozy/, "soft"]
];

const signatureMotions = {
  "arcade-sport": "bounce",
  adventure: "route",
  bubble: "float",
  candy: "pop",
  comic: "pop",
  fire: "flicker",
  gravity: "beam",
  light: "shimmer",
  prize: "sparkle",
  royal: "stamp",
  soft: "drift",
  space: "orbit",
  story: "scroll",
  tech: "scan",
  weather: "rain"
};

const customSkinEffectRules = [
  [/black hole/, "black-hole"],
  [/time warp|phantom|warp/, "time-echo"],
  [/jackpot universe|celestial|galaxy|starship|meteor|comet|moon|observatory|space/, "star-orbit"],
  [/ufo|beam/, "tractor-beam"],
  [/magnet/, "magnet-field"],
  [/portal|vortex/, "portal-ring"],
  [/clockwork|gear/, "clockwork-gears"],
  [/robot/, "robot-blink"],
  [/circuit|terminal|crt|scanline|hologram|reactor|lab/, "crt-scan"],
  [/glitch|pixel storm/, "glitch-split"],
  [/pinball|bumper/, "pinball-bumpers"],
  [/race|raceway|racetrack|turbo|scoreboard|sports/, "speed-lines"],
  [/coin|token|quarter|gold rush|jackpot|lucky|casino/, "coin-cascade"],
  [/ticket/, "ticket-flutter"],
  [/storm|lightning/, "lightning-pop"],
  [/rain/, "rain-streaks"],
  [/snow|ice|snow cone|snow day|snow globe/, "snow-swirl"],
  [/aquarium|undersea|seaweed|bubble|tube|jelly/, "bubble-rise"],
  [/volcano|lava|dragon|ember|fire|flame|firecracker/, "ember-burst"],
  [/rocket|launch/, "rocket-exhaust"],
  [/pirate|treasure|map/, "map-route"],
  [/castle|dungeon|quest|rope|jungle|boardwalk|parade|carnival/, "adventure-route"],
  [/movie|theater|stage|spotlight/, "spotlight-sweep"],
  [/train|station|flip-board/, "flip-board"],
  [/potion|spellbook|royal|decree|crown|jewel/, "magic-runes"],
  [/comic|speech|burst/, "comic-burst"],
  [/detective|case|file/, "case-stamp"],
  [/radio|broadcast/, "radio-waves"],
  [/library|book/, "page-flip"],
  [/food truck|bento|workshop|desk|laundromat/, "story-props"],
  [/neon|laser|prism|aurora|plasma|chrome|crystal|glitter|blacklight|synthwave/, "light-sweep"],
  [/cloud|haunted|dream/, "ghost-float"]
];

const fallbackCustomEffects = {
  claw: {
    "arcade-sport": "claw-juke",
    adventure: "hook-swing",
    bubble: "bubble-rise",
    candy: "candy-pop",
    fire: "ember-burst",
    gravity: "tractor-beam",
    light: "light-sweep",
    prize: "coin-cascade",
    royal: "magic-runes",
    soft: "ghost-float",
    space: "star-orbit",
    story: "hook-swing",
    tech: "clockwork-gears",
    weather: "lightning-pop"
  },
  border: {
    "arcade-sport": "speed-lines",
    adventure: "map-route",
    bubble: "bubble-rise",
    candy: "ticket-flutter",
    fire: "ember-burst",
    gravity: "portal-ring",
    light: "light-sweep",
    prize: "ticket-flutter",
    royal: "magic-runes",
    soft: "ghost-float",
    space: "star-orbit",
    story: "page-flip",
    tech: "crt-scan",
    weather: "snow-swirl"
  },
  cabinet: {
    "arcade-sport": "pinball-bumpers",
    adventure: "adventure-route",
    bubble: "bubble-rise",
    candy: "candy-pop",
    fire: "rocket-exhaust",
    gravity: "portal-ring",
    light: "light-sweep",
    prize: "coin-cascade",
    royal: "magic-runes",
    soft: "ghost-float",
    space: "star-orbit",
    story: "flip-board",
    tech: "crt-scan",
    weather: "lightning-pop"
  },
  color: {
    "arcade-sport": "speed-lines",
    adventure: "adventure-route",
    bubble: "bubble-rise",
    candy: "candy-pop",
    fire: "ember-burst",
    gravity: "portal-ring",
    light: "light-sweep",
    prize: "coin-cascade",
    royal: "magic-runes",
    soft: "ghost-float",
    space: "star-orbit",
    story: "page-flip",
    tech: "glitch-split",
    weather: "rain-streaks"
  },
  background: {
    "arcade-sport": "speed-lines",
    adventure: "map-route",
    bubble: "bubble-rise",
    candy: "ticket-flutter",
    fire: "ember-burst",
    gravity: "portal-ring",
    light: "light-sweep",
    prize: "coin-cascade",
    royal: "magic-runes",
    soft: "ghost-float",
    space: "star-orbit",
    story: "story-props",
    tech: "crt-scan",
    weather: "rain-streaks"
  },
  showcase: {
    "arcade-sport": "pinball-bumpers",
    adventure: "adventure-route",
    bubble: "bubble-rise",
    candy: "candy-pop",
    fire: "ember-burst",
    gravity: "magnet-field",
    light: "light-sweep",
    prize: "coin-cascade",
    royal: "magic-runes",
    soft: "ghost-float",
    space: "black-hole",
    story: "story-props",
    tech: "crt-scan",
    weather: "snow-swirl"
  },
  text: {
    "arcade-sport": "speed-lines",
    adventure: "case-stamp",
    bubble: "bubble-rise",
    candy: "comic-burst",
    comic: "comic-burst",
    fire: "ember-burst",
    gravity: "portal-ring",
    light: "light-sweep",
    prize: "coin-cascade",
    royal: "case-stamp",
    soft: "ghost-float",
    space: "star-orbit",
    story: "page-flip",
    tech: "crt-scan",
    weather: "snow-swirl"
  },
  full: {
    light: "gold-finale",
    prize: "gold-finale",
    royal: "gold-finale"
  }
};

const skinCatalog = skinSeeds.map(([name, type, rarity, effect, colorA, colorB, animation]) => {
  const signature = getSkinSignature(name, type, effect, animation);
  const motion = getSkinMotion(signature, animation, rarity);
  const customEffect = getCustomSkinEffect(name, type, rarity, signature, effect, animation);
  return {
    id: `${type}-${slugify(name)}`,
    name,
    type,
    value: slugify(name),
    category: typeLabels[type],
    rarity,
    effect,
    animation: animation || null,
    motion,
    signature,
    customEffect,
    profile: getSkinProfile(name, type, rarity, signature),
    colors: [colorA, colorB],
    price: rarityConfig[rarity].price,
    repeatCaps: rarityConfig[rarity].repeatCaps
  };
});

const demoTasks = [
  "Clear the email pile",
  "Plan tomorrow's top three",
  "Tidy the desk zone",
  "Finish one focused work sprint"
];

const elements = {
  taskForm: document.querySelector("#taskForm"),
  taskInput: document.querySelector("#taskInput"),
  taskMinutes: document.querySelector("#taskMinutes"),
  taskType: document.querySelector("#taskType"),
  taskList: document.querySelector("#taskList"),
  emptyState: document.querySelector("#emptyState"),
  demoButton: document.querySelector("#demoButton"),
  doneCount: document.querySelector("#doneCount"),
  creditCount: document.querySelector("#creditCount"),
  currencyCount: document.querySelector("#currencyCount"),
  prizeCount: document.querySelector("#prizeCount"),
  progressText: document.querySelector("#progressText"),
  progressFill: document.querySelector("#progressFill"),
  machineWindow: document.querySelector("#machineWindow"),
  clawRig: document.querySelector("#clawRig"),
  claw: document.querySelector("#claw"),
  grabbedPrize: document.querySelector("#grabbedPrize"),
  prizePit: document.querySelector("#prizePit"),
  moveLeft: document.querySelector("#moveLeft"),
  moveRight: document.querySelector("#moveRight"),
  dropButton: document.querySelector("#dropButton"),
  dropChute: document.querySelector("#dropChute"),
  tokenStatus: document.querySelector("#tokenStatus"),
  machineMessage: document.querySelector("#machineMessage"),
  lockerMessage: document.querySelector("#lockerMessage"),
  wonPrizes: document.querySelector("#wonPrizes"),
  shelfEmpty: document.querySelector("#shelfEmpty"),
  skinCount: document.querySelector("#skinCount"),
  shopList: document.querySelector("#shopList"),
  shopRefresh: document.querySelector("#shopRefresh"),
  resetButton: document.querySelector("#resetButton"),
  coinStat: document.querySelector(".coin-stat"),
  currencyStat: document.querySelector(".currency-stat"),
  confettiCanvas: document.querySelector("#confettiCanvas")
};

let state = loadState();
let isDropping = false;
let earnedTaskId = null;
let audioContext = null;
let confettiParticles = [];
let confettiFrame = null;
let clawMoveTimer = null;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const repairedPrizeRound = repairPrizeRound();
ensurePit();
refreshShopIfNeeded();
if (repairedPrizeRound) saveState();
renderAll();
bindEvents();
resizeConfetti();
if (elements.taskList) window.setInterval(refreshTimers, 1000);

function defaultState() {
  return {
    tasks: [],
    credits: 0,
    caps: 0,
    skins: [],
    activeSkins: { ...defaultActiveSkins },
    clawX: CLAW_HOME,
    pit: [],
    winCapsules: [],
    shopDate: "",
    shopItems: [],
    lastBreakAt: 0,
    breaks: []
  };
}

function loadState() {
  try {
    const saved = readSavedState();
    const base = defaultState();
    return {
      ...base,
      ...saved,
      tasks: Array.isArray(saved?.tasks) ? saved.tasks.map(normalizeTask) : [],
      caps: Number.isFinite(saved?.caps) ? saved.caps : 0,
      skins: Array.isArray(saved?.skins) ? saved.skins.map(normalizeSkin).filter(Boolean) : [],
      activeSkins: {
        ...defaultActiveSkins,
        ...(saved?.activeSkins || {})
      },
      pit: Array.isArray(saved?.pit) ? saved.pit : [],
      winCapsules: Array.isArray(saved?.winCapsules) ? saved.winCapsules : [],
      shopItems: Array.isArray(saved?.shopItems) ? saved.shopItems : [],
      breaks: Array.isArray(saved?.breaks) ? saved.breaks : []
    };
  } catch {
    return defaultState();
  }
}

function readSavedState() {
  const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (current) return current;
  for (const key of LEGACY_STORAGE_KEYS) {
    const legacy = JSON.parse(localStorage.getItem(key) || "null");
    if (legacy) return legacy;
  }
  return {};
}

function normalizeTask(task) {
  const taskType = task.type && taskTypes[task.type] ? task.type : "daily";
  return {
    ...task,
    type: taskType,
    rewardedPlays: task.rewardedPlays || 0,
    rewardBonus: Boolean(task.rewardBonus)
  };
}

function normalizeSkin(skin) {
  const catalogSkin = skinCatalog.find((item) => item.id === skin.id);
  if (!catalogSkin) return null;
  return {
    ...catalogSkin,
    wonAt: skin.wonAt || Date.now()
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindEvents() {
  elements.taskForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    addTasks(elements.taskInput.value);
  });

  elements.taskList?.addEventListener("change", (event) => {
    if (!event.target.matches(".task-check")) return;
    toggleTask(event.target.closest(".task-item").dataset.id, event.target.checked);
  });

  elements.taskList?.addEventListener("click", (event) => {
    const button = event.target.closest(".delete-button");
    if (!button) return;
    deleteTask(button.closest(".task-item").dataset.id);
  });

  elements.wonPrizes?.addEventListener("click", (event) => {
    const button = event.target.closest(".apply-skin-button");
    if (!button || button.disabled) return;
    applySkin(button.dataset.skinId);
  });

  elements.shopList?.addEventListener("click", (event) => {
    const button = event.target.closest(".buy-skin-button");
    if (!button || button.disabled) return;
    buyShopSkin(button.dataset.skinId);
  });

  elements.demoButton?.addEventListener("click", () => {
    addTasks(demoTasks.join(", "));
    setMessage("Demo missions loaded.");
  });

  bindHoldMove(elements.moveLeft, -6);
  bindHoldMove(elements.moveRight, 6);
  elements.dropButton?.addEventListener("click", playClaw);

  elements.resetButton?.addEventListener("click", () => {
    const shouldReset = window.confirm("Reset tasks, plays, caps, skins, and breaks?");
    if (!shouldReset) return;
    state = defaultState();
    ensurePit();
    refreshShopIfNeeded();
    saveState();
    renderAll();
    setMessage("Fresh cabinet, fresh board.");
  });

  document.addEventListener("keydown", (event) => {
    if (!elements.dropButton || event.target.matches("input, textarea, button, select")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveClaw(-10);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveClaw(10);
    }
    if (event.key === " " && !isDropping) {
      event.preventDefault();
      playClaw();
    }
  });

  window.addEventListener("resize", resizeConfetti);
}

function bindHoldMove(button, delta) {
  if (!button) return;

  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    button.setPointerCapture?.(event.pointerId);
    startHoldMove(delta);
  });
  button.addEventListener("pointerup", stopHoldMove);
  button.addEventListener("pointercancel", stopHoldMove);
  button.addEventListener("pointerleave", stopHoldMove);
  button.addEventListener("lostpointercapture", stopHoldMove);
}

function startHoldMove(delta) {
  if (isDropping) return;
  stopHoldMove();
  moveClaw(delta);
  clawMoveTimer = window.setInterval(() => moveClaw(delta), 95);
}

function stopHoldMove(event) {
  if (event?.currentTarget?.hasPointerCapture?.(event.pointerId)) {
    event.currentTarget.releasePointerCapture(event.pointerId);
  }
  if (!clawMoveTimer) return;
  window.clearInterval(clawMoveTimer);
  clawMoveTimer = null;
}

function addTasks(rawValue) {
  const titles = rawValue
    .split(/[,;]+/)
    .map((title) => title.trim())
    .filter(Boolean);

  if (!titles.length) {
    setMessage("Name the next mission first.");
    playTone("soft");
    return;
  }

  const minutes = getTaskLimit();
  const type = elements.taskType?.value || "daily";
  const now = Date.now();
  const existing = new Set(state.tasks.map((task) => task.title.toLowerCase()));
  const newTasks = titles
    .filter((title) => !existing.has(title.toLowerCase()))
    .map((title) => ({
      id: createId(),
      title,
      type,
      done: false,
      rewarded: false,
      rewardBonus: false,
      rewardedPlays: 0,
      createdAt: now,
      completedAt: null,
      timeLimitMinutes: minutes,
      dueAt: minutes ? now + minutes * 60000 : null
    }));

  if (!newTasks.length) {
    setMessage("Those missions are already on the board.");
    if (elements.taskInput) elements.taskInput.value = "";
    return;
  }

  state.tasks = [...newTasks, ...state.tasks];
  if (elements.taskInput) elements.taskInput.value = "";
  if (elements.taskMinutes) elements.taskMinutes.value = "";
  saveState();
  renderAll();
  setMessage(newTasks.length === 1 ? "Mission added." : "Mission set added.");
}

function getTaskLimit() {
  const value = Number(elements.taskMinutes?.value);
  if (!Number.isFinite(value) || value <= 0) return null;
  return Math.round(clamp(value, 1, 720));
}

function toggleTask(id, checked) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;

  const now = Date.now();
  task.done = checked;
  task.completedAt = checked ? now : null;

  if (checked && !task.rewarded) {
    const earnedPlays = getEarnedPlays(task, now);
    task.rewarded = true;
    task.rewardedPlays = earnedPlays;
    task.rewardBonus = Boolean(task.dueAt && now <= task.dueAt);
    state.credits += earnedPlays;
    earnedTaskId = id;
    playTone("coin");
    burstConfetti(task.rewardBonus ? 100 : 64, 0.28, 0.2);
    popCredits();
    setMessage(`${taskTypes[task.type].label} clear: ${earnedPlays} ${earnedPlays === 1 ? "play" : "plays"} earned.`);
    window.setTimeout(() => {
      earnedTaskId = null;
      renderTasks();
    }, 820);
  }

  saveState();
  renderAll();
}

function getEarnedPlays(task, completedAt) {
  const type = taskTypes[task.type] || taskTypes.daily;
  const onTimeBonus = task.dueAt && completedAt <= task.dueAt ? 1 : 0;
  return type.plays + onTimeBonus;
}

function deleteTask(id) {
  state.tasks = state.tasks.filter((task) => task.id !== id);
  saveState();
  renderAll();
}

function moveClaw(delta) {
  if (isDropping) return;
  const drift = randomBetween(-3.5, 3.5);
  state.clawX = clamp(state.clawX + delta + drift, 12, 88);
  updateClawPosition();
  saveState();
}

async function playClaw() {
  if (isDropping) return;
  stopHoldMove();

  if (state.credits < 1) {
    setMessage("No play token loaded yet.");
    playTone("soft");
    nudgeDropButton();
    return;
  }

  ensurePit();
  if (!state.pit.length) return;

  isDropping = true;
  state.credits -= 1;
  saveState();
  renderStats();
  updateControls();

  setMessage("Claw is drifting...");
  await wobbleClaw();

  const landingX = clamp(state.clawX + randomBetween(-7, 7), 9, 91);
  state.clawX = landingX;
  updateClawPosition();
  await wait(260);

  const target = getHoveredPrize(landingX);
  const distance = target ? Math.abs(target.x - landingX) : PRIZE_HOVER_TOLERANCE + 4;
  const missChance = target
    ? clamp(BASE_MISS_CHANCE + distance / 40 + randomBetween(-0.03, 0.07), BASE_MISS_CHANCE, MAX_MISS_CHANCE)
    : 1;
  const missed = !target || Math.random() < missChance;

  const dropHeight = getDropHeight();
  elements.clawRig.style.setProperty("--cable-height", `${dropHeight}px`);
  setMessage(!target ? "Dropping over empty space..." : missed ? "The claw slipped..." : "Dropping...");
  playTone("drop");
  await wait(420);

  if (missed || !target) {
    elements.claw.classList.add("is-grabbing");
    await wait(180);
    elements.claw.classList.remove("is-grabbing");
    elements.clawRig.style.setProperty("--cable-height", "86px");
    setMessage("Miss. The machine keeps it spicy.");
    playTone("soft");
    await wait(260);
    state.clawX = CLAW_HOME;
    updateClawPosition();
    isDropping = false;
    saveState();
    renderAll();
    return;
  }

  const targetElement = elements.prizePit.querySelector(`[data-prize-id="${target.id}"]`);
  if (targetElement) targetElement.classList.add("is-captured");

  elements.claw.classList.add("is-grabbing");
  showGrabbedPrize(target, landingX, dropHeight + 70);
  playTone("grab");
  await wait(330);

  elements.clawRig.style.setProperty("--cable-height", "86px");
  elements.grabbedPrize.style.top = "142px";
  setMessage("Capsule secured...");
  await wait(620);

  state.clawX = CLAW_CHUTE;
  updateClawPosition();
  elements.grabbedPrize.style.left = `${CLAW_CHUTE}%`;
  await wait(420);

  elements.claw.classList.remove("is-grabbing");
  elements.grabbedPrize.style.top = `${elements.machineWindow.clientHeight - 58}px`;
  elements.grabbedPrize.style.opacity = "0";
  await wait(280);

  finishPrize(target);
  hideGrabbedPrize();
  state.clawX = CLAW_HOME;
  updateClawPosition();
  elements.clawRig.style.setProperty("--cable-height", "86px");
  isDropping = false;
  saveState();
  renderAll();
}

async function wobbleClaw() {
  const start = state.clawX;
  const steps = [
    start + randomBetween(-7, 7),
    start + randomBetween(-16, 16),
    start + randomBetween(-9, 9)
  ];
  for (const step of steps) {
    state.clawX = clamp(step, 12, 88);
    updateClawPosition();
    await wait(115);
  }
}

function finishPrize(prize) {
  state.pit = state.pit.filter((item) => item.id !== prize.id);
  state.winCapsules = [{ id: prize.id, wonAt: Date.now() }, ...state.winCapsules].slice(0, PIT_SIZE);
  const pitCleared = state.pit.length === 0;
  if (pitCleared) {
    state.winCapsules = [];
    ensurePit();
  }

  const outcome = rollPrizeOutcome();
  if (outcome === "skin") {
    awardSkinDrop();
  } else if (outcome === "break") {
    awardBreak();
  } else {
    const amount = randomInt(18, 66);
    addCaps(amount);
    setMessage(`Capsule payout: ${amount} caps.`, true);
  }

  playTone("win");
  burstConfetti(130, 0.76, 0.36);
  if (pitCleared) {
    window.setTimeout(() => setMessage("Prize bin emptied. Fresh capsules loaded.", true), 650);
  }
}

function rollPrizeOutcome() {
  const canBreak = canAwardBreak();
  const roll = Math.random();
  if (canBreak && roll < 0.16) return "break";
  if (roll < (canBreak ? 0.48 : 0.42)) return "caps";
  return "skin";
}

function awardSkinDrop() {
  const reward = chooseSkinReward();
  const alreadyUnlocked = state.skins.some((skin) => skin.id === reward.id);

  if (alreadyUnlocked) {
    addCaps(reward.repeatCaps);
    setMessage(`Repeat ${reward.name}: ${reward.repeatCaps} caps.`, true);
    return;
  }

  state.skins = [{ ...reward, wonAt: Date.now() }, ...state.skins];
  state.activeSkins[reward.type] = reward.value;
  applyActiveSkins();
  setMessage(`${rarityConfig[reward.rarity].label} skin unlocked: ${reward.name}.`, true);
}

function chooseSkinReward() {
  return weightedPick(skinCatalog, (skin) => rarityConfig[skin.rarity].weight);
}

function awardBreak() {
  const duration = weightedPick(
    [
      { minutes: 30, weight: 48 },
      { minutes: 45, weight: 28 },
      { minutes: 60, weight: 18 },
      { minutes: 90, weight: 6 }
    ],
    (breakReward) => breakReward.weight
  ).minutes;

  state.lastBreakAt = Date.now();
  state.breaks = [{ id: createId(), minutes: duration, awardedAt: Date.now() }, ...state.breaks].slice(0, 12);
  setMessage(`Break reward: ${duration}m. Break drops cool down for 2h.`, true);
}

function canAwardBreak() {
  return !state.lastBreakAt || Date.now() - state.lastBreakAt >= BREAK_COOLDOWN_MS;
}

function addCaps(amount) {
  state.caps += amount;
  popCurrency();
}

function buyShopSkin(id) {
  const skin = skinCatalog.find((item) => item.id === id);
  if (!skin) return;
  if (state.skins.some((item) => item.id === id)) {
    setMessage(`${skin.name} is already in your locker.`);
    return;
  }
  if (state.caps < skin.price) {
    setMessage(`${skin.name} needs ${skin.price} caps.`);
    return;
  }

  state.caps -= skin.price;
  state.skins = [{ ...skin, wonAt: Date.now() }, ...state.skins];
  state.activeSkins[skin.type] = skin.value;
  applyActiveSkins();
  saveState();
  renderAll();
  setMessage(`${skin.name} purchased and applied.`, true);
  playTone("win");
  burstConfetti(90, 0.5, 0.32);
}

function applySkin(id) {
  const skin = state.skins.find((item) => item.id === id);
  if (!skin) return;
  state.activeSkins[skin.type] = skin.value;
  applyActiveSkins();
  saveState();
  renderAll();
  setMessage(`${skin.name} applied.`);
}

function refreshShopIfNeeded() {
  const today = getTodayKey();
  const validShopItems = Array.isArray(state.shopItems)
    ? state.shopItems.filter((id) => skinCatalog.some((skin) => skin.id === id))
    : [];
  if (validShopItems.length !== state.shopItems.length) {
    state.shopItems = validShopItems;
  }
  if (state.shopDate === today && state.shopItems.length >= 4) return;
  state.shopDate = today;
  state.shopItems = generateShopItems(today);
  saveState();
}

function generateShopItems(dateKey) {
  const random = seededRandom(hashString(dateKey));
  const byRarity = {
    common: skinCatalog.filter((skin) => skin.rarity === "common"),
    rare: skinCatalog.filter((skin) => skin.rarity === "rare"),
    epic: skinCatalog.filter((skin) => skin.rarity === "epic"),
    legendary: skinCatalog.filter((skin) => skin.rarity === "legendary")
  };
  const chosen = [
    pickFromPool(byRarity.common, random),
    pickFromPool(byRarity.common, random),
    pickFromPool(byRarity.rare, random),
    pickFromPool(byRarity.epic, random)
  ];
  if (random() > 0.45) chosen.push(pickFromPool(byRarity.legendary, random));
  else chosen.push(pickFromPool(byRarity.rare, random));
  return [...new Set(chosen.map((skin) => skin.id))];
}

function pickFromPool(pool, random) {
  return pool[Math.floor(random() * pool.length)];
}

function getHoveredPrize(x) {
  const candidates = state.pit.filter((prize) => Math.abs(prize.x - x) <= PRIZE_HOVER_TOLERANCE);
  if (!candidates.length) return null;
  return candidates.reduce((highest, prize) => {
    if (!highest) return prize;
    if (prize.level > highest.level) return prize;
    return Math.abs(prize.x - x) < Math.abs(highest.x - x) ? prize : highest;
  }, null);
}

function showGrabbedPrize(prize, x, top) {
  elements.grabbedPrize.innerHTML = "";
  elements.grabbedPrize.append(createMysteryPrizeNode(prize));
  elements.grabbedPrize.style.left = `${x}%`;
  elements.grabbedPrize.style.top = `${top}px`;
  elements.grabbedPrize.style.opacity = "1";
  elements.grabbedPrize.hidden = false;
}

function hideGrabbedPrize() {
  elements.grabbedPrize.hidden = true;
  elements.grabbedPrize.innerHTML = "";
  elements.grabbedPrize.style.opacity = "1";
}

function getDropHeight() {
  return clamp(elements.machineWindow.clientHeight - 196, 230, 342);
}

function repairPrizeRound() {
  let repaired = false;

  if (!Array.isArray(state.pit)) {
    state.pit = [];
    repaired = true;
  }

  if (!Array.isArray(state.winCapsules)) {
    state.winCapsules = [];
    repaired = true;
  }

  const cleanPit = state.pit
    .filter((prize) => prize && Number.isFinite(prize.x))
    .slice(0, PIT_SIZE);
  const cleanWins = state.winCapsules
    .filter((capsule) => capsule && capsule.id)
    .slice(0, PIT_SIZE);

  if (cleanPit.length !== state.pit.length) repaired = true;
  if (cleanWins.length !== state.winCapsules.length) repaired = true;
  state.pit = cleanPit;
  state.winCapsules = cleanWins;

  if (!state.pit.length || state.winCapsules.length >= PIT_SIZE) {
    resetPrizeRound();
    return true;
  }

  const maxWinCapsules = Math.max(0, PIT_SIZE - state.pit.length);
  if (state.winCapsules.length > maxWinCapsules) {
    state.winCapsules = state.winCapsules.slice(0, maxWinCapsules);
    repaired = true;
  }

  if (!state.winCapsules.length && state.pit.length < PIT_SIZE) {
    fillPit();
    repaired = true;
  }

  return repaired;
}

function ensurePit() {
  if (state.pit.length && state.winCapsules.length < PIT_SIZE) return;
  resetPrizeRound();
}

function resetPrizeRound() {
  state.pit = [];
  state.winCapsules = [];
  fillPit();
}

function fillPit() {
  while (state.pit.length < PIT_SIZE) {
    state.pit.push(createPrize(state.pit.length));
  }
}

function createPrize(index = 0) {
  const slotWidth = 76 / Math.max(PIT_SIZE - 1, 1);
  const slot = index % PIT_SIZE;
  const baseX = 12 + slot * slotWidth;
  return {
    id: createId(),
    x: clamp(baseX + randomBetween(-4, 4), 9, 91),
    level: Math.floor(index / 4) % 3,
    tilt: Math.round(randomBetween(-16, 16))
  };
}

function renderAll() {
  applyActiveSkins();
  refreshShopIfNeeded();
  renderStats();
  renderTasks();
  renderProgress();
  renderPit();
  renderWinChute();
  renderShelf();
  renderShop();
  updateClawPosition();
  updateControls();
}

function applyActiveSkins() {
  const active = {
    ...defaultActiveSkins,
    ...state.activeSkins
  };
  const activeByType = Object.fromEntries(
    Object.keys(defaultActiveSkins).map((type) => [type, skinCatalog.find((skin) => skin.type === type && skin.value === active[type])])
  );
  const fullSkin = activeByType.full;

  for (const type of Object.keys(defaultActiveSkins)) {
    const skin = activeByType[type] || fullSkin;
    const value = active[type] || "classic";
    document.body.dataset[`${type}Skin`] = value;
    document.body.dataset[`${type}Motion`] = skin?.motion || "none";
    document.body.dataset[`${type}Signature`] = skin?.signature || "none";
    document.body.dataset[`${type}Custom`] = skin?.customEffect || "none";
    if (skin) {
      document.body.style.setProperty(`--skin-${type}-a`, skin.colors[0]);
      document.body.style.setProperty(`--skin-${type}-b`, skin.colors[1]);
      document.body.style.setProperty(`--skin-${type}-angle`, `${skin.profile.angle}deg`);
      document.body.style.setProperty(`--skin-${type}-gap`, `${skin.profile.gap}px`);
      document.body.style.setProperty(`--skin-${type}-size`, `${skin.profile.size}px`);
      document.body.style.setProperty(`--skin-${type}-speed`, `${skin.profile.speed}ms`);
      document.body.style.setProperty(`--skin-${type}-alpha`, skin.profile.alpha);
    } else {
      document.body.style.removeProperty(`--skin-${type}-a`);
      document.body.style.removeProperty(`--skin-${type}-b`);
      document.body.style.removeProperty(`--skin-${type}-angle`);
      document.body.style.removeProperty(`--skin-${type}-gap`);
      document.body.style.removeProperty(`--skin-${type}-size`);
      document.body.style.removeProperty(`--skin-${type}-speed`);
      document.body.style.removeProperty(`--skin-${type}-alpha`);
    }
  }

  document.body.dataset.clawSkin = active.claw;
  document.body.dataset.borderTheme = active.border;
  document.body.dataset.cabinetTheme = active.cabinet;
  document.body.dataset.colorTheme = active.color;
  renderActiveSkinEffects(Object.values(activeByType).filter(Boolean));
}

function renderActiveSkinEffects(skins) {
  document.querySelector(".active-skin-effects")?.remove();
  const activeEffects = [...new Map(
    skins
      .filter((skin) => skin.customEffect)
      .map((skin) => [skin.id, skin])
  ).values()].slice(0, 6);
  if (!activeEffects.length) return;

  const layer = document.createElement("div");
  layer.className = "active-skin-effects";
  layer.setAttribute("aria-hidden", "true");
  activeEffects.forEach((skin, index) => {
    layer.append(createActiveSkinEffectNode(skin, index));
  });
  document.body.append(layer);
}

function createActiveSkinEffectNode(skin, order) {
  const node = document.createElement("div");
  const random = seededRandom(hashString(`${skin.id}|${skin.customEffect}|active`));
  node.className = `skin-effect skin-effect--${skin.customEffect}`;
  node.dataset.slot = skin.type;
  node.dataset.rarity = skin.rarity;
  node.style.setProperty("--effect-a", skin.colors[0]);
  node.style.setProperty("--effect-b", skin.colors[1]);
  node.style.setProperty("--effect-speed", `${Math.max(760, skin.profile.speed - order * 120)}ms`);
  node.style.setProperty("--effect-angle", `${skin.profile.angle}deg`);
  node.style.setProperty("--effect-size", `${skin.profile.size}px`);
  node.style.setProperty("--effect-alpha", skin.profile.alpha);

  const pieceCount = skin.rarity === "legendary" ? 16 : skin.rarity === "epic" ? 12 : 8;
  for (let index = 0; index < pieceCount; index += 1) {
    const piece = document.createElement("span");
    piece.style.setProperty("--i", index);
    piece.style.setProperty("--x", `${Math.round(random() * 100)}%`);
    piece.style.setProperty("--y", `${Math.round(random() * 100)}%`);
    piece.style.setProperty("--scale", (0.62 + random() * 1.15).toFixed(2));
    piece.style.setProperty("--delay", `${Math.round(random() * -3200)}ms`);
    piece.style.setProperty("--spin", `${Math.round(random() * 360)}deg`);
    node.append(piece);
  }
  return node;
}

function renderStats() {
  const done = state.tasks.filter((task) => task.done).length;
  setText(elements.doneCount, done);
  setText(elements.creditCount, state.credits);
  setText(elements.currencyCount, state.caps);
  setText(elements.prizeCount, state.skins.length);
  setText(elements.skinCount, `${state.skins.length}/${skinCatalog.length}`);
  setText(elements.tokenStatus, state.credits > 0 ? "Token Ready" : "No Token");
}

function renderTasks() {
  if (!elements.taskList) return;
  elements.taskList.innerHTML = "";

  state.tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = getTaskClasses(task).join(" ");
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.className = "task-check";
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.title} complete`);

    const copy = document.createElement("div");
    copy.className = "task-copy";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    copy.append(title);

    const meta = createTaskMeta(task);
    copy.append(meta);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
    deleteButton.textContent = "x";

    item.append(checkbox, copy, deleteButton);
    elements.taskList.append(item);
  });

  if (elements.emptyState) elements.emptyState.hidden = state.tasks.length > 0;
}

function getTaskClasses(task) {
  const classes = ["task-item"];
  if (task.done) classes.push("is-done");
  if (task.id === earnedTaskId) classes.push("is-earned");
  if (!task.done && task.dueAt && Date.now() > task.dueAt) classes.push("is-overdue");
  if (task.done && task.rewardBonus) classes.push("is-bonus");
  return classes;
}

function createTaskMeta(task) {
  const meta = document.createElement("span");
  meta.className = "task-meta";
  meta.dataset.taskId = task.id;
  updateTaskMetaElement(meta, task);
  return meta;
}

function updateTaskMetaElement(meta, task) {
  meta.className = "task-meta";
  const type = taskTypes[task.type] || taskTypes.daily;
  if (task.done) {
    if (task.rewardBonus) meta.classList.add("is-bonus");
    const plays = task.rewardedPlays || type.plays;
    meta.textContent = `${type.label} / ${plays} ${plays === 1 ? "play" : "plays"}`;
    return;
  }

  if (task.dueAt && Date.now() > task.dueAt) {
    meta.classList.add("is-overdue");
    meta.textContent = `${type.label} / time up / ${type.plays} plays`;
    return;
  }

  if (task.dueAt) {
    meta.textContent = `${type.label} / ${formatTimeRemaining(task.dueAt - Date.now())} left / ${type.plays + 1} plays`;
    return;
  }

  meta.textContent = `${type.label} / ${type.plays} ${type.plays === 1 ? "play" : "plays"}`;
}

function refreshTimers() {
  elements.taskList?.querySelectorAll(".task-meta[data-task-id]").forEach((meta) => {
    const task = state.tasks.find((item) => item.id === meta.dataset.taskId);
    const item = meta.closest(".task-item");
    if (!task || !item) return;
    updateTaskMetaElement(meta, task);
    item.className = getTaskClasses(task).join(" ");
  });
}

function renderProgress() {
  if (!elements.progressText || !elements.progressFill) return;
  const total = state.tasks.length;
  const done = state.tasks.filter((task) => task.done).length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  elements.progressText.textContent = `${percent}%`;
  elements.progressFill.style.width = `${percent}%`;
}

function renderPit() {
  if (!elements.prizePit) return;
  elements.prizePit.innerHTML = "";
  state.pit.forEach((prize) => {
    const node = createMysteryPrizeNode(prize);
    node.dataset.prizeId = prize.id;
    elements.prizePit.append(node);
  });
}

function renderWinChute() {
  if (!elements.dropChute) return;
  elements.dropChute.querySelector(".chute-stack")?.remove();
  const visibleCapsules = state.winCapsules.slice(0, Math.max(0, PIT_SIZE - state.pit.length));
  if (!visibleCapsules.length) return;

  const stack = document.createElement("div");
  stack.className = "chute-stack";
  visibleCapsules.forEach((capsule, index) => {
    const dot = document.createElement("span");
    dot.className = "chute-capsule";
    dot.style.setProperty("--stack-index", index);
    stack.append(dot);
  });
  elements.dropChute.append(stack);
}

function renderShelf() {
  if (!elements.wonPrizes) return;
  elements.wonPrizes.innerHTML = "";
  state.skins.forEach((skin) => {
    elements.wonPrizes.append(createSkinCard(skin, "locker"));
  });
  if (elements.shelfEmpty) elements.shelfEmpty.hidden = state.skins.length > 0;
}

function renderShop() {
  if (!elements.shopList) return;
  elements.shopList.innerHTML = "";
  state.shopItems
    .map((id) => skinCatalog.find((skin) => skin.id === id))
    .filter(Boolean)
    .forEach((skin) => {
      elements.shopList.append(createSkinCard(skin, "shop"));
    });

  if (elements.shopRefresh) {
    elements.shopRefresh.textContent = `Refreshes ${getTomorrowLabel()}`;
  }
}

function createSkinCard(skin, mode) {
  const active = state.activeSkins[skin.type] === skin.value;
  const owned = state.skins.some((item) => item.id === skin.id);
  const rarity = rarityConfig[skin.rarity];
  const item = document.createElement("li");
  item.className = `won-prize skin-card rarity-${skin.rarity}${active ? " is-active" : ""}`;
  item.dataset.signature = skin.signature;
  item.dataset.motion = skin.motion || "none";
  item.dataset.custom = skin.customEffect || "none";

  const swatch = document.createElement("div");
  swatch.className = "skin-swatch";
  swatch.dataset.signature = skin.signature;
  swatch.dataset.motion = skin.motion || "none";
  swatch.dataset.custom = skin.customEffect || "none";
  swatch.style.setProperty("--swatch-a", skin.colors?.[0] ?? "#ff3f9f");
  swatch.style.setProperty("--swatch-b", skin.colors?.[1] ?? "#24c6dc");
  swatch.style.setProperty("--swatch-angle", `${skin.profile.angle}deg`);
  swatch.style.setProperty("--swatch-gap", `${skin.profile.gap}px`);
  swatch.style.setProperty("--swatch-size", `${skin.profile.size}px`);
  swatch.style.setProperty("--swatch-speed", `${skin.profile.speed}ms`);
  swatch.style.setProperty("--swatch-alpha", skin.profile.alpha);

  const label = document.createElement("div");
  label.className = "skin-copy";
  const name = document.createElement("strong");
  name.textContent = skin.name;
  const meta = document.createElement("span");
  const effectName = skin.customEffect ? formatSignatureLabel(skin.customEffect) : formatSignatureLabel(skin.signature);
  meta.textContent = `${skin.category} / ${rarity.label} / ${effectName}`;
  const effect = document.createElement("small");
  effect.textContent = skin.effect;
  label.append(name, meta, effect);

  if (mode === "shop") {
    const buyButton = document.createElement("button");
    buyButton.className = "buy-skin-button";
    buyButton.type = "button";
    buyButton.dataset.skinId = skin.id;
    buyButton.textContent = owned ? "Owned" : `${skin.price} caps`;
    buyButton.disabled = owned || state.caps < skin.price;
    item.append(swatch, label, buyButton);
    return item;
  }

  const applyButton = document.createElement("button");
  applyButton.className = `apply-skin-button${active ? " is-active" : ""}`;
  applyButton.type = "button";
  applyButton.dataset.skinId = skin.id;
  applyButton.textContent = active ? "Active" : "Apply";
  applyButton.disabled = active;

  item.append(swatch, label, applyButton);
  return item;
}

function createMysteryPrizeNode(prize) {
  const node = document.createElement("div");
  node.className = "prize mystery-prize";
  node.style.setProperty("--x", `${prize.x ?? 50}%`);
  node.style.setProperty("--level", prize.level ?? 0);
  node.style.setProperty("--tilt", `${prize.tilt ?? 0}deg`);

  const shape = document.createElement("span");
  shape.className = "prize-shape";
  node.append(shape);
  return node;
}

function updateClawPosition() {
  elements.clawRig?.style.setProperty("--claw-x", `${state.clawX}%`);
}

function updateControls() {
  if (elements.moveLeft) elements.moveLeft.disabled = isDropping;
  if (elements.moveRight) elements.moveRight.disabled = isDropping;
  if (elements.dropButton) elements.dropButton.disabled = isDropping || state.credits < 1;
}

function setMessage(text, celebrate = false) {
  const message = elements.machineMessage || elements.lockerMessage;
  if (!message) return;
  message.textContent = text;
  message.classList.remove("is-celebrating");
  if (celebrate) {
    void message.offsetWidth;
    message.classList.add("is-celebrating");
  }
}

function popCredits() {
  if (!elements.coinStat) return;
  elements.coinStat.classList.remove("is-popping");
  void elements.coinStat.offsetWidth;
  elements.coinStat.classList.add("is-popping");
}

function popCurrency() {
  if (!elements.currencyStat) return;
  elements.currencyStat.classList.remove("is-popping");
  void elements.currencyStat.offsetWidth;
  elements.currencyStat.classList.add("is-popping");
}

function nudgeDropButton() {
  elements.dropButton?.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-6px)" },
      { transform: "translateX(6px)" },
      { transform: "translateX(0)" }
    ],
    { duration: 260, easing: "ease-out" }
  );
}

function playTone(kind) {
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const tones = {
      soft: [180, 0.08],
      coin: [740, 0.12],
      drop: [240, 0.16],
      grab: [420, 0.1],
      win: [880, 0.18]
    };
    const [frequency, duration] = tones[kind] || tones.soft;

    oscillator.type = kind === "win" ? "triangle" : "square";
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    if (kind === "win") {
      oscillator.frequency.exponentialRampToValueAtTime(1180, audioContext.currentTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.05, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration + 0.03);
  } catch {
    // Sound is a bonus; gameplay keeps working if the browser blocks it.
  }
}

function resizeConfetti() {
  if (!elements.confettiCanvas) return;
  const canvas = elements.confettiCanvas;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function burstConfetti(amount, originX = 0.5, originY = 0.25) {
  if (!elements.confettiCanvas || reduceMotion.matches) return;
  const colors = ["#ff3f9f", "#24c6dc", "#ffd447", "#32df82", "#ff8b35", "#6a4cff"];
  for (let index = 0; index < amount; index += 1) {
    confettiParticles.push({
      x: window.innerWidth * originX + randomBetween(-24, 24),
      y: window.innerHeight * originY + randomBetween(-14, 14),
      vx: randomBetween(-5.5, 5.5),
      vy: randomBetween(-8.5, -2),
      gravity: randomBetween(0.16, 0.28),
      spin: randomBetween(-0.22, 0.22),
      rotation: randomBetween(0, Math.PI),
      size: randomBetween(6, 13),
      color: colors[Math.floor(Math.random() * colors.length)],
      life: randomBetween(70, 112)
    });
  }
  if (!confettiFrame) animateConfetti();
}

function animateConfetti() {
  const context = elements.confettiCanvas.getContext("2d");
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confettiParticles = confettiParticles.filter((particle) => particle.life > 0);
  confettiParticles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += particle.gravity;
    particle.rotation += particle.spin;
    particle.life -= 1;

    context.save();
    context.translate(particle.x, particle.y);
    context.rotate(particle.rotation);
    context.fillStyle = particle.color;
    context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.62);
    context.restore();
  });

  if (confettiParticles.length) {
    confettiFrame = requestAnimationFrame(animateConfetti);
  } else {
    confettiFrame = null;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function weightedPick(items, weightGetter) {
  const total = items.reduce((sum, item) => sum + weightGetter(item), 0);
  let roll = Math.random() * total;
  for (const item of items) {
    roll -= weightGetter(item);
    if (roll <= 0) return item;
  }
  return items[items.length - 1];
}

function seededRandom(seed) {
  let value = seed || 1;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function getSkinSignature(name, type, effect, animation) {
  const text = `${name} ${type} ${effect} ${animation || ""}`.toLowerCase();
  const matched = skinSignatureRules.find(([pattern]) => pattern.test(text));
  return matched ? matched[1] : `${type}-arcade`;
}

function getSkinMotion(signature, animation, rarity) {
  if (animation) return animation;
  if (rarity === "common") return "none";
  return signatureMotions[signature] || (rarity === "rare" ? "pulse" : "sparkle");
}

function getCustomSkinEffect(name, type, rarity, signature, effect, animation) {
  if (rarity === "common") return null;
  const text = `${name} ${type} ${effect} ${animation || ""}`.toLowerCase();
  const matched = customSkinEffectRules.find(([pattern]) => pattern.test(text));
  if (matched) return matched[1];
  return fallbackCustomEffects[type]?.[signature] || fallbackCustomEffects.full?.[signature] || "light-sweep";
}

function getSkinProfile(name, type, rarity, signature) {
  const seed = hashString(`${name}|${type}|${rarity}|${signature}`);
  const rarityBoost = { common: 0.18, rare: 0.24, epic: 0.32, legendary: 0.42 }[rarity] || 0.2;
  return {
    angle: seed % 180,
    gap: 8 + (seed % 17),
    size: 18 + (seed % 26),
    speed: 900 + (seed % 4200),
    alpha: Math.min(0.62, rarityBoost + (seed % 9) / 100)
  };
}

function formatSignatureLabel(signature) {
  if (!signature) return "Classic";
  return signature
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTomorrowLabel() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function formatTimeRemaining(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const totalMinutes = Math.ceil(totalSeconds / 60);
  if (totalMinutes < 60) return `${totalMinutes}m`;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes ? `${hours}h ${minutes}m` : `${hours}h`;
}

function setText(element, value) {
  if (element) element.textContent = value;
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function randomInt(min, max) {
  return Math.floor(randomBetween(min, max + 1));
}

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}
