/* Where everything is. x goes right (east), z goes down (south), and the truck is at 0, 0. Nothing is more than a few seconds away from it. */
export const ROAD = -12.6, PUMPS = [0, -30], SHOP = [0, -46], PARK = [-33, -36], TOWER = [36, -42], PIER = [-29, -45, 24], LAKE = [-58, 26, 27, 27], STEEPLE = [-62, 37], GRAVES = [-7, 49], CABIN = [30, 45], FIRE = [-17, 20];
export const SPOTS = [[0, 10, 29], [0, -38, 18], [...PARK, 13], [...GRAVES, 12.5], [30, 38, 11], [-19, -24, 7]];
export const TRAILS = [[[-22, 22], [-29, 24], [-45, 24]], [[0, 34], [-8, 38], [-7, 49]], [[18, 26], [30, 34]], [[0, -26], [0, -18]], [[-12, -36], [-22, -36], [-33, -36]], [[-33, -32], [-33, -18]], [[3, 46], [12, 43], [22, 36]]];
/* gas cans */
export const GAS = [['By the generator', 25.6, 3.4], ['Pine Stop', 5.5, -48.5], ['The playground', -25, -28], ['The pier', -43, 25.2], ['The graves', -14, 52], ['The cabin', 24.4, 46]];
/* the ways people walk to your window */
export const WALKS = { lake: [[-25, 33], [-22, 24], [-21, 4], [-20, -7], [-10, -7.5], [0.3, -7.5]], cabin: [[28, 30], [25, 20], [27, 8], [27, -7], [16, -9], [11, -7.5], [0.5, -7.5]], station: [[0, -38], [0, -20], [-13, -15], [-15, -8], [-10, -7.5], [0.3, -7.5]], road: [[46, -13], [30, -13], [12, -8], [0.5, -7.5]] };
/* the man across the road: every time you forget him, he is one place closer */
export const MAN = [[6.5, -41.5, 0], [-2.2, -35, 0], [2.4, -24, 0], [-3.4, -17, 0], [-3, -7.5, 0]];
