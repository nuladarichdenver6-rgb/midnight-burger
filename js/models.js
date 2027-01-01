import { THREE, V, rand, choose, mesh, clamp, glowSprite, shadowBlob, E } from './engine.js';
const G = () => new THREE.Group();
export function piece(parent, key, x = 0, y = 0, z = 0, k = 1) { const m = mesh(key, k); m.position.set(x, y, z); parent.add(m); return m; }
export function joint(parent, x, y, z) { const g = G(); g.position.set(x, y, z); g.userData.home = g.position.clone(); parent.add(g); return g; }
const SINGLE = { RawPatty: 'PattyRaw', HalfPatty: 'PattyHalf', DonePatty: 'PattyDone', CharPatty: 'PattyBurnt', FryRaw: 'FriesRaw', FryDone: 'FriesDone', FryBurnt: 'FriesBurnt', RawFries: 'FriesRaw', BurntFries: 'FriesBurnt', Fries: 'FriesBox', Cola: 'CupCola', Orange: 'CupOrange', Shake: 'CupShake', Spatula: 'Spatula' };
export function item(kind) {
  const m = G();
  if (SINGLE[kind]) piece(m, SINGLE[kind]);
  else if (kind === 'SpatulaPatty' || kind === 'BurntPatty') { piece(m, 'Spatula'); piece(m, kind === 'BurntPatty' ? 'PattyBurnt' : 'PattyDone', 0, -0.15, -1.45, 0.85); }
  else if (kind.startsWith('Box')) piece(m, kind);
  else stack(['Bun', 'Patty', ...(kind !== 'Classic' ? ['Cheese'] : []), ...(kind === 'Deluxe' ? ['Lettuce'] : [])], true, m);
  return m;
}
export function stack(layers, closed, m = G()) {
  let y = 0;
  if (layers.includes('Bun')) { piece(m, 'BunBottom'); y = 0.2; }
  if (layers.includes('Patty')) { piece(m, 'PattyDone', 0, y, 0); y += 0.21; }
  if (layers.includes('Cheese')) { piece(m, 'Cheese', 0, y, 0).rotation.y = 0.5; y += 0.04; }
  if (layers.includes('Lettuce')) { piece(m, 'Lettuce', 0, y, 0); y += 0.09; }
  if (closed) piece(m, 'BunTop', 0, y, 0);
  return m;
}
export const KINDS = ['Bun', 'Patty', 'Cheese', 'Lettuce', 'Fries', 'Cola', 'Orange', 'Shake'];
export const FOOT = { Bun: 0.75, Patty: 0.67, Cheese: 0.6, Lettuce: 0.8, Fries: 0.82, Cola: 0.75, Orange: 0.8, Shake: 0.72 };
const STEP = { Bun: 1.42, Patty: 1.24, Cheese: 1.13, Lettuce: 1.42, Fries: 1.5, Cola: 1.43, Orange: 1.42, Shake: 1.33 };
export function stacked(kind, spot, index) { return { p: V(spot.x, spot.y + FOOT[kind] - 0.87 + (index - 1) * STEP[kind], spot.z), yaw: ((index * 37 + kind.length * 11) % 17 - 8) * Math.PI / 180 }; }
const fl = Math.floor;
const SHELF = {
  Bun: ['StockBun', [0, -0.38, 0], i => i < 7 ? [(i - 1) % 3 * 0.72 - 0.72, -0.16, i > 3 ? 0.45 : -0.45] : [(i - 8) * 0.72, 0.24, 0]],
  Cheese: ['StockCheese', [0, -0.38, 0], i => [(i - 1) % 2 * 1.1 - 0.55, -0.16 + fl((i - 1) / 2) * 0.09, fl((i - 1) / 2) % 2 * 0.28 - 0.14]],
  Lettuce: ['StockLeaf', [0, -0.38, 0], i => [(i - 1) % 3 * 0.74 - 0.74, 0.02 + i % 2 * 0.06, fl((i - 1) / 3) * 0.56 - 0.56]],
  Patty: ['StockPatty', [0, -3.9, 1.35], i => [(i - 1) % 3 * 1.05 - 1.05, i < 4 ? 4.15 : i < 7 ? 5.56 : 2.65, -0.4]],
  Fries: ['StockBag', [0, -2.9, 1], i => i < 7 ? [(i - 1) % 3 * 1.1 - 1.1, 1.72, i > 3 ? -0.55 : 0.55] : [(i - 8) * 1.1, 2.2, 0]],
  Cola: ['StockCup', [1.3, -4.1, 0], i => i < 6 ? [-0.5, 6.48, (i - 3) * 0.61] : [-0.5, 7.29, (i - 7.5) * 0.61]],
  Orange: ['StockOrange', [1.3, -3.8, 0], i => i < 6 ? [0.1, 5.9, (i - 3) * 0.5] : [0.1, 6.32, (i - 7.5) * 0.5]],
  Shake: ['StockCarton', [1.3, -4.1, 0], i => [-0.9, 2.95 + fl((i - 1) / 2) * 0.465, 0.93 + (i - 1) % 2 * 0.58]],
};
export function supply(kind, spot, i) { const [key, a, f] = SHELF[kind], b = f(i), m = G(); piece(m, key); m.position.set(spot.x + a[0] + b[0], spot.y + a[1] + b[1], spot.z + a[2] + b[2]); m.rotation.y = ['Bun', 'Lettuce', 'Orange', 'Patty'].includes(kind) ? i * 1.9 : (i * 53 % 9 - 4) * Math.PI / 180; return m; }

const CARS = [['SedanRed', 'SedanTrim', 'Red', 2.3, 2.5], ['SedanGreen', 'SedanTrim', 'Green', 2.3, 2.5], ['SedanBlue', 'SedanTrim', 'Blue', 2.3, 2.5], ['PickupBlue', 'PickupTrim', 'Blue', 2.4, 2.35], ['PickupCream', 'PickupTrim', 'White', 2.4, 2.35], ['TaxiBody', 'SedanTrim', 'Yellow', 2.3, 2.5, 'TaxiSign'], ['PoliceBody', 'SedanTrim', 'White', 2.3, 2.5, 'PoliceBar'], ['WagonBody', 'SedanTrim', 'Brown', 2.3, 2.5, 'WagonTail'], ['HearseBody', 'SedanTrim', 'Black', 2.3, 2.5, 'HearseTail'], ['IceBody', 'VanTrim', 'Pink', 2.45, 2.4, 'IceCone'], ['VanGrey', 'VanTrim', 'Grey', 2.45, 2.4], ['VanRed', 'VanTrim', 'Red', 2.45, 2.4],
  ['BugMint', 'BugTrim', 'Green', 2.55, 2.45, 0, 6.35], ['BugOrange', 'BugTrim', 'Orange', 2.55, 2.45, 0, 6.35], ['MuscleBlack', 'MuscleTrim', 'Black', 2.15, 2.35], ['MusclePurple', 'MuscleTrim', 'Purple', 2.15, 2.35], ['SuvArmy', 'SuvTrim', 'Green', 2.9, 2.1, 0, 7.05], ['SuvWhite', 'SuvTrim', 'White', 2.9, 2.1, 0, 7.05], ['AmbulanceBody', 'VanTrim', 'White', 2.45, 2.4, 'AmbulanceBar'], ['NewsBody', 'VanTrim', 'White', 2.45, 2.4, 'NewsDish'], ['BusBody', 'BusTrim', 'Yellow', 2.8, 1.9, 0, 8.1, 9.6], ['TowBody', 'PickupTrim', 'Yellow', 2.4, 2.35, 'TowCrane'], ['PizzaBody', 'SedanTrim', 'Red', 2.3, 2.5, 'PizzaSign'], ['CamperBody', 'VanTrim', 'Blue', 2.45, 2.4, 'CamperTop'], ['WeddingBody', 'SedanTrim', 'White', 2.3, 2.5, 'WeddingDeco']];
export const PEOPLE = [['Old', 'Blue', 0.8, 0.85], ['Mara', 'Brown', 1.15, 1, 'f'], ['Truck', 'Blue', 0.65, 0.9, 'm', 'hat'], ['Nurse', 'Brown', 1.1, 1, 'f'], ['Teen', 'Green', 1.2, 1.1], ['Granny', 'Blue', 1.1, 0.8, 'f', 'glasses'], ['Cop', 'Brown', 0.75, 0.95, 'm', 'hat'], ['Suit', 'Green', 0.95, 1], ['Biker', 'Brown', 0.55, 0.9, 'm', 'vague'], ['Mom', 'Green', 1.2, 1.05, 'f'],
  ['Punk', 'Green', 1.1, 1.05, 'f'], ['Priest', 'Blue', 0.7, 0.9, 'm', 'glasses'], ['Clown', 'Blue', 1.1, 1.05], ['Farmer', 'Brown', 0.7, 0.9, 'm', 'hat'], ['Goth', 'Blue', 1, 0.95, 'f'], ['Miner', 'Brown', 0.7, 0.95, 'm', 'hat'], ['Amira', 'Brown', 1.1, 1, 'f', 'vague'], ['Jogger', 'Brown', 1.2, 1.05, 'f'], ['Fisher', 'Blue', 0.6, 0.9, 'm', 'vague'], ['Cowboy', 'Blue', 0.7, 0.9, 'm', 'hat'], ['Student', 'Brown', 1, 1.05, 'm', 'glasses'], ['Red', 'Green', 1.2, 1, 'f'], ['Boxer', 'Brown', 0.7, 1], ['Rocker', 'Brown', 0.9, 1, 'm', 'glasses'], ['Doctor', 'Blue', 1.05, 1, 'f', 'glasses'], ['Tourist', 'Brown', 0.9, 1, 'm', 'vague']];
const FLAG = PEOPLE.map(p => p[5]); FLAG[5] = 'glasses'; export const COUNT = { cars: CARS.length, people: PEOPLE.length };
export const TELLS = { BlackEyes: 1, Maw: 1, Twitch: 1, Turn: 1, Blink: 1, Fingers: 1, Tilt: 2, Empty: 2, Speech: 2, DeadEyes: 2, Arms: 2, Grow: 2, Skin: 2, Flip: 2, Shake: 2, Backwards: 2, Voice: 3, Blank: 3, Frozen: 3, Bones: 3, Stretch: 3, Stutter: 3, Twin: 3, Smile: 4 };
let lastPerson = -1, lastCar = -1, usedCars = [], usedPeople = []; const fresh = (list, used, keep) => { let l = list.filter(i => !used.includes(i)); if (!l.length) l = list; const i = choose(l); used.push(i); if (used.length > keep) used.shift(); return i; };
/* first choose who is coming, so the game can load them while the road is still empty */
const MIXED = { CamperBody: 'Blue', NewsBody: 'Blue', PoliceBody: 'Black', MuscleBlack: 'Red', AmbulanceBody: 'Red' }; /* two-colour cars stay home when the rule would be unfair */
export function pick(tell, look = {}) {
  const ok = p => { const f = FLAG[p]; for (const k of ['hat', 'glasses']) if (look[k] !== undefined && (f === 'vague' || (f === k) !== look[k])) return false; return true; }, paint = c => (!look.color || CARS[c][2] === look.color) && CARS[c][2] !== look.notColor && MIXED[CARS[c][0]] !== (look.color || look.notColor || 0);
  const twin = tell === 'Twin' && lastCar >= 0 && paint(lastCar) && ok(lastPerson); if (!twin) { if (tell === 'Twin') tell = 'BlackEyes'; lastCar = fresh(CARS.map((c, i) => i).filter(paint), usedCars, 12); lastPerson = fresh(PEOPLE.map((c, i) => i).filter(ok), usedPeople, 13); }
  if (look.car !== undefined) lastCar = look.car; if (look.who !== undefined) lastPerson = look.who; return { tell, car: lastCar, who: lastPerson, name: PEOPLE[lastPerson][0] };
}
export const needs = p => [E.models[CARS[p.car][0]].g, E.models[CARS[p.car][1]].g, 'p_' + p.name];
export function customer(choice, faceless) {
  const root = G(), u = root.userData, tell = choice.tell, car = CARS[choice.car], who = PEOPLE[choice.who];
  u.voice = { pitch: tell === 'Voice' ? 0.1 : who[2], rate: who[3], female: who[4] === 'f' }; u.tell = tell; u.who = choice.who; u.name = who[0];
  piece(root, car[0]); piece(root, car[1]); if (car[5]) piece(root, car[5]);
  for (const z of [-car[4], car[4]]) { const a = glowSprite(0xffe6b0, 3.2, 0.85); a.position.set(-(car[6] || 7.55), car[3], z); root.add(a); const b = glowSprite(0xd01a16, 1.5, 0.8); b.position.set(car[7] || (car[6] ? car[6] + 0.2 : 7.8), car[3], z); root.add(b); }
  root.add(shadowBlob(21, 9.5, 0.85));
  if (tell === 'Empty') { u.empty = true; return root; }
  const k = 0.92, seat = joint(root, 0.4, 0.1, 1.5); u.seat = seat;
  piece(seat, 'Body' + who[0], 0, 0, 0, k); if (tell === 'Arms') piece(seat, 'ExtraArms', 0, 0, 0, k); if (tell === 'Fingers') piece(seat, 'ExtraFingers', 0, 0, 0, k);
  const bones = piece(seat, tell && tell !== 'Rule' ? 'SkeletonWrong' : 'Skeleton', 0, 0, 0, k); bones.visible = false; u.bones = bones; bones.userData.bones = true;
  const head = joint(seat, 0, 6.1 * k, 0); u.head = head;
  if (tell === 'Stretch') { u.neck = joint(seat, 0, 5.1 * k, 0); u.tube = piece(u.neck, 'NeckLong', 0, 0, 0, k); }
  if (tell === 'Blank' || faceless) piece(head, 'HeadBlank', 0, 0, 0, k);
  else if (tell === 'Flip') { const over = joint(head, 0, -0.3, 0); over.rotation.z = Math.PI; piece(over, 'Head' + who[0], 0, 0, 0, k); piece(over, 'Eyes' + who[1], 0, 0, 0, k); }
  else {
    piece(head, tell === 'Skin' ? 'HeadSkin' : 'Head' + who[0], 0, 0, 0, k); piece(head, tell === 'BlackEyes' ? 'EyesBlack' : tell === 'DeadEyes' ? 'EyesDead' : 'Eyes' + who[1], 0, 0, 0, k);
    if (tell === 'Maw') piece(head, 'Maw', 0, 0.15, 0.09, k); if (tell === 'Smile') piece(head, 'Smile', 0, 0, 0.07, k);
    if (tell === 'Blink') { u.lids = piece(head, 'LidSide', 0, 0, 0, k); u.lids.visible = false; } if (tell === 'Grow') { u.grin = piece(head, 'Smile', 0, 0, 0.07, k); u.grin.visible = false; }
  }
  if (['Twitch', 'Turn', 'Tilt', 'Frozen', 'Blink', 'Grow', 'Shake', 'Backwards', 'Stretch', 'Stutter'].includes(tell)) u.move = tell;
  return root;
}
export function driver(m = G()) {
  piece(m, 'DriverTorso', 0, 3.3, 0); const u = m.userData; u.head = joint(m, 0, 6.8, 0.05); piece(u.head, 'DriverHead');
  for (const [s, x] of [['R', 1.1], ['L', -1.1]]) { u['arm' + s] = joint(m, x, 5.2, 0); piece(u['arm' + s], 'DriverArm' + s); u['leg' + s] = joint(m, x * 0.37, 3.4, 0); piece(u['leg' + s], 'DriverLeg' + s); }
  u.headY = 6.85; return m;
}
export function truck() {
  const t = G(); piece(t, 'TruckBody'); piece(t, 'TruckTrim'); const door = joint(t, 10.8, 6.2, 0); piece(door, 'TruckDoor'); t.userData.door = door; t.add(shadowBlob(32, 13, 0.9));
  for (const z of [-2.3, 2.3]) { const a = glowSprite(0xffe2aa, 3.6, 0.9); a.position.set(-12, 2.6, z); t.add(a); }
  const cart = G(); piece(cart, 'Dolly', 0, 0, 0, 1.35); cart.userData.load = KINDS.map((k, j) => { const i = j + 1; return piece(cart, 'Box' + k, i % 2 === 0 ? 0.95 : -0.95, 0.95 + fl((i - 1) / 2) * 1.12, 1.25, 0.68); });
  return { truck: t, cart, man: driver() };
}
export const NEEDS = { Bob: ['m_Bob'], Regular: ['m_Regular', 'p_Suit'], Face: ['p_Teen'], Driver: ['m_Driver'] }; for (const k of ['Manager', 'Crawler', 'Watcher', 'Stranger', 'Hanger', 'Cook', 'Lady', 'Folded', 'Skinless', 'Dana']) NEEDS[k] = ['m_' + k];
export const here = k => NEEDS[k].every(g => E.ready[g]);
export function monster(kind) {
  const m = G(), u = m.userData; u.kind = kind; u.a = []; u.b = [];
  const eyes = (p, x = 0, y = 0, z = 0, k = 1) => piece(p, 'EyesPin', x, y, z, k);
  const whole = (x, y, z) => { piece(m, kind + 'Body'); u.head = joint(m, x, y, z); piece(u.head, kind + 'Head'); };
  if (kind === 'Bob') { piece(m, 'BobBody'); u.head = joint(m, 0, 3.05, 0); piece(u.head, 'BobHead'); u.headY = 4.1; }
  else if (kind === 'Watcher') { piece(m, 'Watcher'); u.headY = 7.95; }
  else if (kind === 'Crawler') { u.a.push(piece(m, 'CrawlerA')); u.b.push(piece(m, 'CrawlerB')); u.head = joint(m, 0, 2.55, 1.8); piece(u.head, 'CrawlerHead'); u.headY = 2.72; u.headZ = 1.8; }
  else if (kind === 'Stranger') { whole(0, 6.3, 0.05); eyes(u.head); u.headY = 6.25; }
  else if (kind === 'Hanger') { whole(0, -3.6, 0.15); u.headY = -3.5; }
  else if (kind === 'Cook') { whole(0, 6.4, 0.08); eyes(u.head); u.headY = 6.35; }
  else if (kind === 'Lady') { whole(0, 5.8, 2.3); u.headY = 5.75; u.headZ = 2.3; }
  else if (kind === 'Folded') { whole(0, 4.9, 0.25); u.headY = 4.9; u.headZ = 0.25; }
  else if (kind === 'Skinless') { whole(0, 6.6, 0.1); u.headY = 6.55; }
  else if (kind === 'Dana') { whole(0, 6.35, 0.05); u.headY = 6.3; }
  else if (kind === 'Regular') { piece(m, 'BodySuit'); u.head = joint(m, 0, 6.1, 0); u.a.push(piece(u.head, 'HeadSuit'), piece(u.head, 'EyesGreen')); u.b.push(piece(u.head, 'LongFace'), eyes(u.head)); u.headY = 5.95; }
  else if (kind === 'Driver') driver(m);
  else if (kind === 'Face') { u.head = joint(m, 0, 0, 0); piece(u.head, 'HeadTeen'); piece(u.head, 'EyesDead'); piece(u.head, 'Smile', 0, 0, 0.07); u.headY = 0; }
  else { piece(m, 'ManagerBody'); u.a.push(piece(m, 'ManagerArms')); u.b.push(piece(m, 'ManagerReach')); u.head = joint(m, 0, 8.1, 0.35); piece(u.head, 'ManagerHead'); u.jaw = joint(u.head, 0, -0.35, 0.1); piece(u.jaw, 'ManagerJaw'); u.headY = 8.1; }
  pose(m, false); return m;
}
export function pose(m, open) { for (const p of m.userData.a || []) p.visible = !open; for (const p of m.userData.b || []) p.visible = open; }

/* the delivery man's whole route, as a function of time */
const STOP = -4, ROAD = -18.5, EASY = 5.5, PUSH = 6.2;
const SIDE = [V(-11.9, 0, -13.5), V(9.3, 0, -13.5), V(11.5, 0, -18.5)], WAY = [V(11.5, 0, -18.5), V(15, 0, -17), V(21.5, 0, -12), V(22, 0, 29), V(6, 0, 31.2), V(-10, 0, 31.4)];
const long = p => { let t = 0; for (let i = 1; i < p.length; i++) t += p[i].distanceTo(p[i - 1]); return t; };
function along(points, d, back) { const total = long(points); if (back) d = total - d; d = clamp(d, 0, total); for (let i = 1; i < points.length; i++) { const s = points[i].clone().sub(points[i - 1]), n = s.length(); if (d <= n || i === points.length - 1) { s.normalize(); return [points[i - 1].clone().addScaledVector(s, Math.min(d, n)), back ? s.clone().negate() : s]; } d -= n; } }
const TIMES = [['Arrive', 5], ['Out', 1.2], ['WalkBack', long(SIDE) / EASY], ['Open', 2.2], ['Grab', 1.8], ['Push', long(WAY) / PUSH], ['Unload', 5.6], ['Return', long(WAY) / PUSH], ['Stow', 1.6], ['Close', 1.8], ['WalkFront', long(SIDE) / EASY], ['In', 1], ['Leave', 5]];
export function delivery(t) {
  let name = 'Done', u = 1, order = 14;
  for (let i = 0; i < TIMES.length; i++) { if (t < TIMES[i][1]) { name = TIMES[i][0]; u = Math.max(0, t / TIMES[i][1]); order = i + 1; break; } t -= TIMES[i][1]; }
  const s = { name, u, x: STOP, road: ROAD, door: 0, load: 8, cart: false, walk: false, at: null };
  if (name === 'Arrive') s.x = STOP + 150 * (1 - u) ** 2.2; if (name === 'Leave') s.x = STOP - 150 * u ** 2.2;
  if (order >= 4 && order <= 10) s.door = name === 'Open' ? u : name === 'Close' ? 1 - u : 1;
  if (order >= 3 && order <= 11) {
    if (name === 'WalkBack' || name === 'WalkFront') { [s.at, s.face] = along(SIDE, u * long(SIDE), name === 'WalkFront'); s.walk = true; }
    else if (name === 'Push' || name === 'Return') { [s.at, s.face] = along(WAY, u * long(WAY), name === 'Return'); s.walk = s.cart = true; }
    else if (name === 'Unload') { s.at = WAY[5].clone(); s.face = V(0, 0, 1); s.cart = true; }
    else { s.at = SIDE[2].clone(); s.face = V(-1, 0, 0); s.cart = name === 'Grab' ? u > 0.45 : name === 'Stow' && u < 0.55; }
  }
  if (name === 'Unload') s.load = 8 - Math.min(8, fl(u * 8.99)); else if (order > 7) s.load = 0;
  return s;
}
