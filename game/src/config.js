export const WIDTH = 1200;
export const HEIGHT = 620;
export const CODE = 'N–E–L';

export const TARGETS = [
  { id: 'telescope', name: 'Brass Telescope', x: 510, y: 360, rx: 81, ry: 66, pin: [464, 323] },
  { id: 'chest', name: 'Locked Sea Chest', x: 811, y: 520, rx: 103, ry: 58, pin: [754, 481] },
  { id: 'lamp', name: 'Oil Lamp', x: 944, y: 320, rx: 34, ry: 59, pin: [970, 297] },
  { id: 'drawer', name: 'Desk Drawer', x: 964, y: 405, rx: 66, ry: 23, pin: [1006, 408] },
  { id: 'tomas', name: 'Old Tomas', x: 1063, y: 286, rx: 47, ry: 67, pin: [1102, 273] },
];

export const ITEMS = [
  { id: 'key', name: 'Brass Key' },
  { id: 'oil', name: 'Oil Flask' },
];

export const LINES = {
  opening: ['Mara', 'No light in the window. Someone drew a ship in the margin of my chart. Is it still out there?'],
  signal: ['Mara', 'A ship beyond the shoals. Three letters, over and over: ' + CODE + '.'],
  earlyTomas: ['Old Tomas', 'I can hear the rain again. Can you see what’s out there? My telescope is still by the window.'],
  request: ['Old Tomas', 'That signal was meant for me. My lamp died the night I wrote the letter. There’s oil and a striker in my desk drawer. Will you light it?'],
  remind: ['Old Tomas', 'The wick is dry. Use the oil from my drawer, then strike a light.'],
  litTomas: ['Old Tomas', 'Nell. She always did come back for me. Try the base of the lamp. I kept the key there.'],
  openTomas: ['Old Tomas', 'Would you read it to me? I never got to hear how it sounded.'],
  oil: ['Mara', 'An oil flask and a striker, tucked under a stack of tide tables.'],
  drawer: ['Mara', 'Nothing left in the drawer but tide tables, all marked in the same careful hand.'],
  dry: ['Mara', 'The wick is bone-dry. There must be oil somewhere close.'],
  strike: ['Old Tomas', 'There’s oil in the wick now. Use the striker to light it.'],
  fueled: ['Mara', 'The wick is soaked. One spark from the striker should do it.'],
  waitTomas: ['Mara', 'The wick is ready. I should ask the keeper about the lamp before I strike a light.'],
  lit: ['Mara', 'The lamp throws three letters onto the wall: ' + CODE + '. The same signal. Something glints in the base.'],
  key: ['Mara', 'A brass key, clipped under the lamp. The teeth look like they’d fit the sea chest.'],
  lampSteady: ['Mara', 'The light holds steady. ' + CODE + ', clear across the stone.'],
  chest: ['Mara', 'Three letter wheels and a keyhole. Both have to turn before this opens.'],
  chestDark: ['Mara', 'The key fits. I still need the letters for the wheels.'],
  chestOpen: ['Mara', 'I set the wheels to ' + CODE + ' and turn the key. There’s a letter inside, folded to the size of a palm.'],
  read: ['Mara', '“Nell, leave a light in the window. I’ll find my way home. All my love, Tomas.”'],
  emptyOil: ['Mara', 'The flask is empty. Its last drop is already in the lamp.'],
  wrongOil: ['Mara', 'I’d only make a mess. The oil belongs in a lamp.'],
  wrongKey: ['Mara', 'This key is cut for a lock. I should try the sea chest.'],
};

export const ENDING = 'The letter is delivered. The light is lit. Tomas smiles, and is gone.';
