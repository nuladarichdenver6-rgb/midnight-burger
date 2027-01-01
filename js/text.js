import { PERSON } from './people.js';
/* what this person says: HELLO, HUMAN, OWN, BYE, SHUT or LATE */
export const says = (name, k) => PERSON[name][k];
export const NAMES = { RawPatty: 'Raw patty', SpatulaPatty: 'Cooked patty on the spatula', BurntPatty: 'Burnt patty on the spatula', Spatula: 'Spatula', RawFries: 'Raw fries', Fries: 'Fries', BurntFries: 'Burnt fries', Classic: 'Burger', Cheese: 'Cheeseburger', Deluxe: 'Deluxe burger', Cola: 'Cola', Orange: 'Orange soda', Shake: 'Milkshake', BoxBun: 'Box of buns', BoxPatty: 'Box of meat', BoxCheese: 'Box of cheese', BoxLettuce: 'Box of lettuce', BoxFries: 'Box of fries', BoxCola: 'Box of cola', BoxOrange: 'Box of oranges', BoxShake: 'Box of milkshake mix' };
export const PARTS = { Classic: 'bun, patty', Cheese: 'bun, patty, cheese', Deluxe: 'bun, patty, cheese, lettuce' };
export const PLAIN = { Bun: 'buns', Patty: 'meat', Cheese: 'cheese', Lettuce: 'lettuce', Fries: 'fries', Cola: 'cola', Orange: 'oranges', Shake: 'milkshake mix' };
export const SPOKEN = { Classic: 'a burger', Cheese: 'a cheeseburger', Deluxe: 'a deluxe burger', Fries: 'some fries', Cola: 'a cola', Orange: 'an orange soda', Shake: 'a milkshake' };
export const TEACH = [
  "You are on eighty eight point eight, Night Talk. This is Vernon. Hello to the new clerk at Midnight Burger. Number four. Keep the lights on, and listen to me.",
  "The stove is on the left wall. Raw meat is in the fridge, and it goes on the grill. Smoke means flip it, with the spatula from the wall. Smoke again means take it off.",
  "Build it on the wooden board. Bun, then patty, then cheese or lettuce. Fries go down in the basket. Lift them while they are still golden.",
  "When a shelf is empty, go out back to the yard, through the storage room. One box at a time. Do not stay out there. You are not the only one in the yard.",
  "Now listen. Some of your customers are not people. They wear people. Check the eyes, the mouth and the skin. If it is wrong, drop the shutter and hold it until it leaves.",
  "Talk to them on the microphone. Ask what day it is. It is Friday, and they always get it wrong. The camera on the desk sees bones. Theirs are not like ours.",
  "After your shift, a truck brings boxes. The driver has no face. Do not look at the front of his head. He hates that.",
  "Last thing. If the lights die, the breaker is in storage. If the manager stands in your kitchen, stare at him. He moves when you blink. Punch the clock when you are ready.",
];
export const AGAIN = 'One more time, for the sleepy ones.', BREAKING = 'This just came in.';
export const TRUCK = "I hear brakes behind your shop. That is the supply driver. Be kind, and keep your eyes off the front of his head. If you stare at where his face was, he takes the food back. He will be gone in a minute.";
export const LOOKED = "Oh no. You looked at him. I heard him cry from here. He took your food back, and the boxes he left are breathing. He also took your face, so others will wear it tonight. Use the bone camera, and ask questions.";

export const RULES = [
  { color: 'Red', say: "A red car was found in the trees. The whole family was inside. Tonight that car is on the road again. Nobody in a red car gets food." },
  { color: 'Blue', say: "Three clerks opened the window for a blue car. I have three empty aprons here. Tonight, blue cars find a closed shutter." },
  { color: 'Black', say: "The funeral home owns four black cars. Tonight five came back. Do not serve a black car. Any black car." },
  { color: 'Yellow', say: "All the yellow cars in this county are locked up by the police, with blood on the seats. If a yellow car stops at your window, keep it shut." },
  { hat: true, say: "They found out we look at the head first. So they hide it. Tonight, a hat means no food." },
  { glasses: true, say: "Last night they learned to hide their eyes. Tonight, anybody wearing glasses gets the shutter." },
  { item: 'Shake', say: "Something out there repeats the last words of a dead clerk. He said, one milkshake, please. So no milkshakes tonight." },
  { item: 'Orange', say: "They tasted orange soda last night, and now they all want it. If anybody asks for orange soda, shut that window." },
];
export const CREEPY = [
  "I am Walter. I am Nora. I am hungry. Give me",
  "The one before you screamed so nicely. We want",
  "You smell better than the food. Bring me",
  "Come closer to the glass, with",
  "My other mouth would like",
  "I can see your neck from here. I want",
  "I practiced this sentence all day. Can I get",
  "Do not look behind you. Just make",
];
export const QUESTIONS = ['Where are you headed?', 'Busy night?', 'Is anyone with you?', 'Do you live around here?', 'What day is it today?', 'What is your name?', 'Have we met before?', 'Are you feeling okay?'];
export const FAKE = [
  ["Inside. To you.", "I am already here.", "To your house. Your mother let me in.", "Down. Then up, through your floor."],
  ["Yes. I ate the others.", "I have been busy learning your face.", "You are the last one on this road.", "Four doors. Nobody locked them."],
  ["They are behind you.", "My family is in the trunk. They stopped kicking.", "Everyone is with me. In me.", "You are, soon."],
  ["Under your floor.", "In your walls. You heard me scratching.", "In the last house you sleep in.", "I live in this skin. It is tight."],
  ["Monday. It is always Monday.", "The day you die.", "Is it still a day when nobody breathes?", "Tuesday. Is that right? Did I say it right?"],
  ["I had one. I chewed it.", "Say a name. I will wear it.", "The same as yours now.", "Your name. Give it to me."],
  ["I stand next to your bed.", "I knocked on your window when you were small.", "We meet every night. You always scream.", "I was in your kitchen. Before you turned the light on."],
  ["My skin is too big today.", "Cold. Open the window. Warm me.", "Okay. Okay. Okay. Is that the right word?", "I will be, when I get in."],
];
/* the fakes share these, and everybody uses a different part */
export const mine = (list, i, n) => { const o = []; for (let k = 0; k < Math.min(n, list.length); k++) { let j = (i * 3 + k * (list.length > 4 ? 3 : 1)) % list.length; while (o.includes(j)) j = (j + 1) % list.length; o.push(j); } return o.map(j => list[j]); };
export const SHARE = { CREEPY: 2, FAKE: 1 };
export const orderParts = kinds => kinds.map((k, i) => (i && i === kinds.length - 1 ? 'and ' + SPOKEN[k] + '.' : SPOKEN[k] + (kinds.length === 1 ? '.' : ',')));

export const CHAT = [
  "This is Vernon. I can see your shop from up here. Who is that on your roof?",
  "A caller says the burger statue at the bus stop is looking the other way now. Sir, run.",
  "Somebody is coming up the studio stairs. I work alone.",
  "Word of advice. If you hear somebody walk when you walk, stop. If they stop later than you, run.",
  "If you hear your own voice from the storage room, do not answer it.",
  "Number three called me from your kitchen once. I could hear chewing. It was not hers.",
  "If your phone rings and it is your own voice, hang up before it finishes.",
  "To whoever is tapping on the studio glass. This is the third floor. Please stop.",
  "Count the people you can see right now. Now count the shadows.",
  "Do not fall asleep. They come in when it is quiet.",
];
export const NEWS = [
  "County news. Dana Reyes, a night clerk, has been missing for four weeks. Only her teeth were found.",
  "A hunter found a human nest in the pine trees. It was made of aprons.",
  "Police report a very tall man in the pine trees. He is there in every photo. He is closer in every photo.",
  "Weather. Rain, then fog. If something knocks in the fog, it is not the wind.",
  "An electrician went to fix the lights on your road. He called for help with somebody else's voice.",
  "The hospital is looking for a patient who left without his skin. He is polite, and he is cold.",
  "A family of four was found at home, sitting at the table, smiling. They had been dead for a week.",
  "Food inspectors have a warning. If a delivery box is warm and it breathes, do not open it.",
];
export const NUMBERS = [
  "Nineteen. Seventy four. Ninety. Ninety. Eighty nine. One is upstairs. One is upstairs.",
  "He counts the bones. Two. Hundred. Six. You may keep most of them.",
  "Do not turn around. Do not turn around. Too late. Too late.",
  "Clerk one, cold. Clerk two, cold. Clerk three, cold. Clerk four. Still warm.",
];

/* the phone on the kitchen wall. who: which voice is on the line */
export const CALLS = [
  { who: 'dana', lines: ["Hello? It is Dana. I still work here, I think.", "I can see your feet from where I am. I like your shoes.", "Please do not say my name out loud. It wakes her up."] },
  { who: 'boss', lines: ["This is the manager. I am proud of you, number four.", "I am parking the car. I am opening the back door.", "I am right behind the fridge."] },
  { who: 'child', lines: ["Is this the burger place? My mom said to call if I get lost.", "It is dark, and I can hear chewing.", "I can see your light. I am under your window."] },
  { who: 'you', lines: ["Midnight Burger, good evening. How can I help?", "No. Listen. I am the one who works here.", "So who is standing at my grill?"] },
  { who: 'police', lines: ["Sheriff here. We found the clerk from Midnight Burger. Most of her.", "Young. Red apron. Clerk number four.", "Wait. Who is this? Who picked up?"] },
  { who: 'order', lines: ["I would like to order. Ninety burgers, please.", "No, nobody has a car. We will walk.", "Leave the door open. We are already in the yard."] },
  { who: 'old', lines: ["Listen to me. Do not say a word. It is standing behind you.", "It cannot see you if you do not turn around.", "You turned around, didn't you?"] },
];
/* what each monster says right before it takes you */
export const MONSTER = {
  Manager: ["Your contract ends now.", "I never fired anyone. I kept them."],
  Crawler: ["Warm grease. Warm you.", "I know every vent. I know your locker."],
  Watcher: ["You look bigger from far away.", "I let you finish your shift."],
  Face: ["I wore it better.", "Hold still. I am almost you."],
  Hanger: ["You never look up.", "I have been holding my breath for you."],
  Cook: ["One clerk, well done.", "My kitchen. My knife. My rules."],
  Lady: ["He left me at the church. Will you stay?", "Dance with me. I will carry your feet."],
  Regular: ["I will have what you are.", "Every night I tip you. Tonight you pay."],
  Stranger: ["I kept smiling until you noticed.", "Do you like this one? It was my brother's."],
  Driver: ["You looked."],
  Bob: ["Ninety nine cents. That is what you cost.", "Smile! You are the filling."],
  Folded: ["I fit in very small places. So will you.", "You opened it. That means I am yours."],
  Skinless: ["It is so cold without it.", "Yours looks about my size."],
  Dana: ["You said my name. So I came.", "Do not worry. Number five starts tomorrow."],
};
/* very quiet voices close to your ear */
export const WHISPERS = ["It is warm in here.", "Number four.", "Do not turn around.", "We can hear your heart.", "Leave the door open.", "Is it Friday?", "Look up.", "I am under the counter.", "Stay until morning.", "Help me up."];
/* the clerk (you), thinking out loud */
export const THINK = {"dark": "The lights. No, no, no.", "steps": "Those are not my steps.", "gone": "Nobody. Nobody was ever there.", "phone": "Who calls a burger place at this hour?", "window": "Something touched the window.", "box": "That box just took a breath.", "vent": "Something is crawling above me.", "safe": "Okay. Breathe. It is gone.", "door": "Somebody is at the back door.", "tall": "The manager. Do not blink." };
export const CARD = { Shift1: 'Serve people. Shut out the rest.', Shift: 'Listen to the radio for the rule of tonight.', Failed: 'It got in.', GameOver: 'Game over. The next clerk starts at night one.', Survived: 'Six A M. You made it. A supply truck is on its way.', Won: 'You made it. Five nights. Somebody else has the job now.', Title: 'Welcome to Midnight Burger. You run the drive thru alone tonight.' };
export const NIGHT = ['Night one.', 'Night two.', 'Night three.', 'Night four.', 'Night five.'];
export const HOLD = { RawPatty: 'Raw patty.', SpatulaPatty: 'Cooked patty.', BurntPatty: 'Burnt patty.', Spatula: 'Spatula.', RawFries: 'Raw fries.', Fries: 'Fries.', BurntFries: 'Burnt fries.', Classic: 'Burger.', Cheese: 'Cheeseburger.', Deluxe: 'Deluxe burger.', Cola: 'Cola.', Orange: 'Orange soda.', Shake: 'Milkshake.', BoxBun: 'Box of buns.', BoxPatty: 'Box of meat.', BoxCheese: 'Box of cheese.', BoxLettuce: 'Box of lettuce.', BoxFries: 'Box of fries.', BoxCola: 'Box of cola.', BoxOrange: 'Box of oranges.', BoxShake: 'Box of milkshake mix.' };
export const TELLS = ['Empty. The boxes are out back.', 'No power.', 'That was not food.', 'The tray is full.', 'There is already one on the board.', 'They stopped answering.', 'This box does not go here.', 'This is still full.', 'Use the trash can.', 'You need the spatula.', 'Your hands are full.', 'They hung up.', 'Nobody is on the line.'];
export const HINTS = ["Add a bun from the middle table.", "Add cheese.", "Add lettuce.", "Carry it to the matching place in the kitchen.", "Drop them in the fryer.", "Find the breaker in the storage room.", "Flip it with the spatula from the wall.", "He kept your food. The boxes out back are breathing.", "Hold the back door shut.", "It burned. Scrape it off.", "Lift it with the spatula.", "Lift the basket when it smokes a lot.", "Listen to the radio. Punch in at the time clock right of the window when you are ready.", "Look at him.", "Pour the drink on the right side.", "Punch in at the time clock when you are ready. Upgrades are in the storage room.", "Put it on the grill.", "Put it on the tray at the window.", "Put it on the wooden board.", "Ring the bell to hand it over. If the customer looks wrong, close the shutter.", "Take a raw patty from the fridge.", "Take raw fries from the chest freezer.", "Take the burger off the board.", "The supply truck is here. Do not look at the driver's face.", "Wait for the smoke.", "Watch the road.", "Answer the phone, or let it ring.", "Do not move until it passes."];
