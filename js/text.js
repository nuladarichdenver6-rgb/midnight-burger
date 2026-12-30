export const NAMES = { RawPatty: 'Raw patty', SpatulaPatty: 'Cooked patty on the spatula', BurntPatty: 'Burnt patty on the spatula', Spatula: 'Spatula', RawFries: 'Raw fries', Fries: 'Fries', BurntFries: 'Burnt fries', Classic: 'Burger', Cheese: 'Cheeseburger', Deluxe: 'Deluxe burger', Cola: 'Cola', Orange: 'Orange soda', Shake: 'Milkshake', BoxBun: 'Box of buns', BoxPatty: 'Box of meat', BoxCheese: 'Box of cheese', BoxLettuce: 'Box of lettuce', BoxFries: 'Box of fries', BoxCola: 'Box of cola', BoxOrange: 'Box of oranges', BoxShake: 'Box of milkshake mix' };
export const PARTS = { Classic: 'bun, patty', Cheese: 'bun, patty, cheese', Deluxe: 'bun, patty, cheese, lettuce' };
export const PLAIN = { Bun: 'buns', Patty: 'meat', Cheese: 'cheese', Lettuce: 'lettuce', Fries: 'fries', Cola: 'cola', Orange: 'oranges', Shake: 'milkshake mix' };
export const SPOKEN = { Classic: 'a burger', Cheese: 'a cheeseburger', Deluxe: 'a deluxe burger', Fries: 'some fries', Cola: 'a cola', Orange: 'an orange soda', Shake: 'a milkshake' };
export const TEACH = [
  'Good evening, night owls. This is eighty eight point eight, Night Talk. And hello to the new kid at Midnight Burger. The last clerk listened to me every night. You should too.',
  'Your stove is on the left wall. Take raw meat from the fridge and drop it on the grill. When it smokes, grab the spatula off the wall and flip it. When it smokes again, lift it up.',
  'Then build the burger on the wooden board. Bun first, then your patty, then cheese or lettuce. Fries go in the basket. Lift the basket before they turn black.',
  'You will run out of things. Boxes are out back, in the yard, through the storage room. Carry one box to the right place. You walk slow with a box. I would not stay out there long.',
  'Now listen closely. Not everybody who drives up is a person. Look at the eyes. Look at the neck. Ask them things on the microphone. If it feels wrong, press the shutter and keep it shut.',
  'The camera on the desk can see bones. People have normal bones. Use it when you are not sure. If the lights die, the breaker is in storage. If something beats on the back door, hold it shut.',
  'After every night a supply truck brings new boxes. Let the driver work, and never look at the front of his head. If a smiling man is looking at you through the cameras, change the camera.',
  'And if a tall man in a suit ever stands in your kitchen, look right at him. Do not look away until he leaves. That is all. Punch the clock when you are ready. Good night, kid.',
];
export const AGAIN = 'I will say it again.', BREAKING = 'Breaking in for the night shift.';
export const TRUCK = 'The supply truck is here. Stay calm. The delivery man has no face, so do not look at the front of his head. If you look too long, he will keep your food. Wait until he drives away.';
export const LOOKED = 'Somebody looked at the delivery man. I can tell. He kept your food, and the boxes he left out back are breathing. Do not open them unless you must. He took your face too, so use the x-ray, and ask people questions.';

export const RULES = [
  { color: 'Red', say: 'A trucker called in from route nine, and he was crying. He says a red car has been following him with nobody he knows inside. So if a red one pulls up, do not serve it. Shut the window and wait.' },
  { color: 'Blue', say: 'The sheriff says every blue car in the county was locked up tonight. Every single one. So if you see a blue car at your window, it is not from this county. Do not serve it.' },
  { color: 'Black', say: 'There was a funeral today, but nobody died. I saw the black cars leave the church, and I counted one too many. No black cars tonight. Shut the window.' },
  { color: 'Yellow', say: 'The yellow cars have been driving in circles around the town since sunset. All of them are empty when they start. So tonight, you do not serve a yellow car.' },
  { hat: true, say: 'They found a cap by the river this morning. The head was still, well, never mind. Listen. Tonight, nobody wearing a hat gets food. Nobody. I do not care how nice they ask.' },
  { glasses: true, say: 'The eye doctor in town locked his door at noon and never came out. But his patients did. So tonight, nobody wearing glasses gets food. Do not look too long behind the lenses.' },
  { item: 'Shake', say: 'Funny thing. The milk truck never came to town tonight. So nobody normal would ask you for a milkshake. If they want a milkshake, you shut that window.' },
  { item: 'Orange', say: 'The last clerk wrote one line in the log book before she went missing. It just says, the ones who want orange soda are not thirsty. So tonight, no orange soda. Shut the window.' },
];
export const HELLO = ['Hey there! Can I get', 'Evening. I would like', 'Long drive tonight. One order of', 'Hi! Could I have', 'Finally, somewhere open! I want', 'Hello, hello. Give me', 'Is this thing on? I will take', 'Good evening. Please give me', 'Man, I am starving. I need', 'Late night, huh? Let me get'];
export const CREEPY = ['I am a normal human person. Give me', 'I have been watching you cook. I want', 'My skin is hungry. Bring me', 'You looked so peaceful sleeping last night. I want', 'The one behind you ordered already. I want', 'I borrowed this mouth to ask you for', 'We are all very hungry in here. We want', 'I can hear your bones from here. Give me'];
export const QUESTIONS = ['Where are you headed?', 'Busy night?', 'Is anyone with you?', 'Do you live around here?', 'What day is it today?', 'What is your name?', 'Have we met before?', 'Are you feeling okay?'];
export const HUMAN = [
  ['Home. My dog is waiting up for me.', 'To see my sister, two towns over.', 'Night shift at the hospital.', 'Nowhere. I just like driving at night.'],
  ['You have no idea. I need a nap.', 'Long day at work, that is all.', 'Not really. Just hungry!', 'Always busy. You know how it is.'],
  ['Nope, just me and the radio.', 'My kid is asleep at home.', 'No, but I should bring some fries back.', 'Just me tonight.'],
  ['Yeah, just past the old bridge.', 'No, just passing through.', 'Moved here last spring. Quiet place.', 'Lived here my whole life.'],
  ['Friday, I think. Or is it Saturday already?', 'Honestly, I lost track. Is it Sunday?', 'Payday, finally.', 'Ask me after I eat.'],
  ['Sam. Nice to meet you.', 'Everyone calls me Alex.', 'It is on my license. Why, am I in trouble?', 'Robin. Like the bird.'],
  ['Maybe. I come here on weekends.', 'I do not think so. Nice to meet you, though.', 'You gave me extra fries once. I remember.', 'First time here, actually.'],
  ['Just tired. Thanks for asking.', 'Better after a burger.', 'Yeah, why? Do I look bad?', 'My back hurts, but I will live.'],
];
export const FAKE = [
  ['Inside.', 'There is no road. There never was.', 'Wherever you sleep.', 'Down.'],
  ['It is always night here.', 'The others were busy. They are quiet now.', 'I do not get tired. Do you?', 'We have been waiting in line since before you were born.'],
  ['Not anymore.', 'You are with me.', 'They are under the seat.', 'Four of us. We share the skin.'],
  ['I live under it.', 'I have always been behind your back door.', 'Yes. In your walls.', 'I live where you left me.'],
  ['Your last one.', 'The same day. It is always the same day.', 'What is a day?', 'The day they found you.'],
  ['The same as yours.', 'I had one. I ate it.', 'You said it in your sleep.', 'Say yours first. Slowly.'],
  ['Every night. You never remember.', 'I was standing behind you when you turned on the lights.', 'You buried me.', 'Not in this body.'],
  ['I feel everything you feel.', 'This one is almost worn out. I will need a new one.', 'I do not have okay.', 'Come closer and check.'],
];
export const BYE = ['Thank you. Drive safe. I mean, stay safe.', 'Mmm. Smells good.', 'Thanks. See you again soon.', 'Good night. Lock your doors.', 'That is just what I needed.', 'You are a life saver.', 'Keep the change.', 'Take care of yourself in there.'];
export const SHUT = ['Hey! Open up!', 'Hello? I am still here.', 'Please. I am so hungry.', 'That is not very nice.', 'Fine. I will wait.', 'Open the window.', 'I can hear you breathing in there.', 'Was it something I said?'];
export const LATE = ['I waited long enough.', 'Forget it.', 'You are too slow.', 'I will eat somewhere else.', 'Unbelievable.'];
/* one line that only this person says */
export const OWN = {
  Old: 'In my day, this place closed at ten.', Mara: 'Do not ask why I am crying. Just cook.', Truck: 'Sixteen hours on the road, kid. Sixteen.', Nurse: 'We lost three tonight. All of them smiled.', Teen: 'My mom thinks I am asleep. Be cool.', Granny: 'You are too thin, dear. Eat something yourself.', Cop: 'Seen anything strange tonight? No? Good.', Suit: 'I am late for a meeting. At three in the morning.', Biker: 'Do not touch the bike. There is no bike. Never mind.', Mom: 'Please hurry, the baby is finally asleep.',
  Punk: 'Nice hat. I hate it.', Priest: 'Bless this kitchen. It needs it.', Clown: 'Do not laugh. The party went badly.', Farmer: 'Something has been standing in my corn. It waves.', Goth: 'I love what the dark did to this place.', Miner: 'We dug too deep. I am not going back down.', Amira: 'My car keeps driving me here. Strange, right?', Jogger: 'I was jogging. Something else was jogging too.', Fisher: 'I caught something that knew my name.', Cowboy: 'My horse would not walk past your parking lot.', Student: 'Exam in five hours. I know nothing.', Red: 'I followed the lights. Were those your lights?', Boxer: 'You should see the other guy. Nobody has.', Rocker: 'We played a graveyard. Great crowd. Very still.', Doctor: 'Wash your hands. Trust me.', Tourist: 'Is this the famous haunted one? Smile!',
};
/* everybody says their own part of these lists, so people sound different */
export const mine = (list, i, n) => { const o = []; for (let k = 0; k < Math.min(n, list.length); k++) { let j = (i * 3 + k * (list.length > 4 ? 3 : 1)) % list.length; while (o.includes(j)) j = (j + 1) % list.length; o.push(j); } return o.map(j => list[j]); };
export const SHARE = { HELLO: 3, CREEPY: 2, HUMAN: 1, FAKE: 1, BYE: 2, SHUT: 2, LATE: 1 };
export const orderParts = kinds => kinds.map((k, i) => (i && i === kinds.length - 1 ? 'and ' + SPOKEN[k] + '.' : SPOKEN[k] + (kinds.length === 1 ? '.' : ',')));

export const CHAT = [
  'You are listening to Night Talk. It is raining on the whole county, and the road is empty. Mostly empty.', 'Caller asks, why does the burger statue at the bus stop keep moving. Sir, please do not call this number again.', 'If you just tuned in, keep your doors locked and your radio on. I like the company.', 'Somebody keeps calling the studio and breathing. I know it is you. You are not on the list tonight.',
  'A listener says her mother came home tonight. Her mother is still in the kitchen. So now there are two.', 'Quick tip for the night shift. If the footsteps stop when you stop, do not turn around right away. Give it time to leave.', 'I am looking out of the studio window. There is a man on the road, and he is walking backwards toward your restaurant.', 'Someone asked me why I never go home. Friend, I have not seen a door in this studio for nine years.', 'Tonight is the longest night of the year. It was also the longest night yesterday.', 'If your phone rings and it is your own number, let it ring.',
];
export const NEWS = [
  'County news. Dana Reyes, a night clerk, is still missing after four weeks. Her car was found running in the drive thru.', 'Police say a man was seen standing in the pine trees. Witnesses say he was as tall as the trees.', 'The bridge is closed. The old bridge is also closed. Officials could not explain where the cars are coming from.', 'Weather. Rain tonight, rain tomorrow. Fog near Midnight Burger. If you hear your name in the fog, do not answer.', 'Marcus Bell went to fix the street lights three nights ago. The lights are fixed. Marcus is not back.',
  'The hospital reports one patient missing. He has no skin, so he should be easy to find.', 'A wedding dress was stolen from the cemetery last night. The coffin was locked from the inside.', 'Food inspectors warn, do not open a delivery box that is warm.',
];
export const NUMBERS = ['Seven. Seven. Four. One. Behind you. Seven. Four.', 'He counts the bones. One. Two. Three. You have more than he needs.', 'Do not turn around. Do not turn around. Do not turn around.', 'Clerk one, gone. Clerk two, gone. Clerk three, gone. Clerk four. Hello, clerk four.'];

/* the phone on the kitchen wall. who: which voice is on the line */
export const CALLS = [
  { who: 'dana', lines: ['Hello? Is somebody there? It is Dana.', 'I am still inside the restaurant. I can see your feet.', 'Do not say my name. It learns names.'] },
  { who: 'boss', lines: ['This is the manager. You are doing a wonderful job.', 'I am in the parking lot. I am in the storage room.', 'I am in the kitchen.'] },
  { who: 'child', lines: ['One, two, three, four.', 'I am counting how long you can stay quiet.', 'You breathe too loud. I found you.'] },
  { who: 'you', lines: ['Midnight Burger, how can I help you?', 'No. That is what I was going to say.', 'I am the one working tonight. So who are you?'] },
  { who: 'police', lines: ['This is the sheriff. We got a call from your restaurant.', 'They said a clerk was screaming. It came from this phone.', 'It says here that the call is made in two minutes from now.'] },
  { who: 'order', lines: ['I want to order. One clerk, please.', 'No onions.', 'I will come and pick it up myself.'] },
  { who: 'old', lines: ['Please, listen. There is no back door in that building.', 'I built it. There was never a back door.', 'So what have you been opening?'] },
];
/* what each monster says right before it takes you */
export const MONSTER = {
  Manager: ['You are fired.', 'We need to talk about your performance.'], Crawler: ['I can smell the grease on you.', 'I came out of the vent for you.'], Watcher: ['I have watched you from the trees.', 'So small.'], Face: ['Hello. It is me. It is you.', 'Let me in.'], Hanger: ['Look up.', 'I was above you all night.'], Cook: ['Order up.', 'You are the special tonight.'],
  Lady: ['Have you seen my husband? You have his eyes.', 'Till death.'], Regular: ['The usual, please.', 'I come here every night. Every night.'], Stranger: ['Smile for the camera.', 'I liked watching you.'], Driver: ['Sign here.'], Bob: ['Now I will take a bite of you.', 'Are you hungry? I am hungry.'], Folded: ['Thank you for opening.', 'It was so tight in there.'], Skinless: ['You look warm. Can I borrow it?', 'Give it back. Give me my skin.'], Dana: ['I worked here too.', 'He is going to be so happy with us.'],
};
/* very quiet voices close to your ear */
export const WHISPERS = ['Behind you.', 'Do not turn around.', 'We like this one.', 'It is almost your turn.', 'Turn off the light.', 'You left the back door open.', 'Look up.', 'I am in the box.', 'Stay with us.', 'Help me.'];
/* the clerk (you), thinking out loud */
export const THINK = { dark: 'Oh no. The lights.', steps: 'Somebody is walking behind me.', gone: 'There is nobody there. There was somebody there.', phone: 'Who calls a burger place at three in the morning?', window: 'What was that at the window?', box: 'That box is breathing.', vent: 'Something is in the ceiling.', safe: 'Okay. Okay. Breathe.', door: 'Something wants to come in.', tall: 'He is in the kitchen.' };
export const CARD = { Shift1: 'Serve people. Shut out the rest.', Shift: 'Listen to the radio for the rule of tonight.', Failed: 'It got in.', GameOver: 'Game over. The next clerk starts at night one.', Survived: 'Six A M. You made it. A supply truck is on its way.', Won: 'You made it. Five nights. Somebody else has the job now.', Title: 'Welcome to Midnight Burger. You run the drive thru alone tonight.' };
export const NIGHT = ['Night one.', 'Night two.', 'Night three.', 'Night four.', 'Night five.'];
export const HOLD = { RawPatty: 'Raw patty.', SpatulaPatty: 'Cooked patty.', BurntPatty: 'Burnt patty.', Spatula: 'Spatula.', RawFries: 'Raw fries.', Fries: 'Fries.', BurntFries: 'Burnt fries.', Classic: 'Burger.', Cheese: 'Cheeseburger.', Deluxe: 'Deluxe burger.', Cola: 'Cola.', Orange: 'Orange soda.', Shake: 'Milkshake.', BoxBun: 'Box of buns.', BoxPatty: 'Box of meat.', BoxCheese: 'Box of cheese.', BoxLettuce: 'Box of lettuce.', BoxFries: 'Box of fries.', BoxCola: 'Box of cola.', BoxOrange: 'Box of oranges.', BoxShake: 'Box of milkshake mix.' };
export const TELLS = ['Empty. The boxes are out back.', 'No power.', 'That was not food.', 'The tray is full.', 'There is already one on the board.', 'They stopped answering.', 'This box does not go here.', 'This is still full.', 'Use the trash can.', 'You need the spatula.', 'Your hands are full.', 'They hung up.', 'Nobody is on the line.'];
export const HINTS = ["Add a bun from the middle table.", "Add cheese.", "Add lettuce.", "Carry it to the matching place in the kitchen.", "Drop them in the fryer.", "Find the breaker in the storage room.", "Flip it with the spatula from the wall.", "He kept your food. The boxes out back are breathing.", "Hold the back door shut.", "It burned. Scrape it off.", "Lift it with the spatula.", "Lift the basket when it smokes a lot.", "Listen to the radio. Punch in at the time clock right of the window when you are ready.", "Look at him.", "Pour the drink on the right side.", "Punch in at the time clock when you are ready. Upgrades are in the storage room.", "Put it on the grill.", "Put it on the tray at the window.", "Put it on the wooden board.", "Ring the bell to hand it over. If the customer looks wrong, close the shutter.", "Take a raw patty from the fridge.", "Take raw fries from the chest freezer.", "Take the burger off the board.", "The supply truck is here. Do not look at the driver's face.", "Wait for the smoke.", "Watch the road.", "Answer the phone, or let it ring.", "Do not move until it passes."];
