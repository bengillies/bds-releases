export const destinations = [
  {
    id: 'quiet',
    name: 'The Sea of Quiet',
    coordinate: '04° N / 17° E',
    distance: 28,
    risk: 18,
    atmosphere: 'Still, with a chance of echoes.',
    description:
      'A sea that has never made a sound. Collect a sample of its silence before the tide remembers how to speak.',
    specimen: 'Bottled silence',
    x: 8,
    y: 17,
    events: [
      'The horizon folds neatly into the sample drawer.',
      'A shoal of unspoken words follows the vessel.',
      'The sea is quieter than the instruments can measure.',
    ],
  },
  {
    id: 'tuesday',
    name: 'Tuesday, Again',
    coordinate: '−01 days / +02 hours',
    distance: 42,
    risk: 36,
    atmosphere: 'Familiar. Suspiciously familiar.',
    description:
      'A small pocket of time where it is always Tuesday. Take notes carefully. You may have written them before.',
    specimen: 'A second first impression',
    x: 57,
    y: 13,
    events: [
      'The crew recognizes a cloud from tomorrow.',
      'The kettle boils before anyone turns it on.',
      'A previous version of the expedition waves politely.',
    ],
  },
  {
    id: 'orchard',
    name: 'The Glass Orchard',
    coordinate: '61° N / 03° W',
    distance: 19,
    risk: 24,
    atmosphere: 'Clear, fragile, slightly musical.',
    description:
      'An orchard of transparent trees. Its fruit contains the weather from places that no longer exist.',
    specimen: 'Preserved weather',
    x: 4,
    y: 57,
    events: [
      'The first transparent branch catches the morning light.',
      'A pear contains a particularly fine thunderstorm.',
      'The crew labels the rain samples with great care.',
    ],
  },
  {
    id: 'coast',
    name: 'The Unwritten Coast',
    coordinate: 'Beyond the final margin',
    distance: 55,
    risk: 44,
    atmosphere: 'Not yet decided.',
    description:
      'The edge of every map. The land appears only as you describe it, so choose your adjectives with care.',
    specimen: 'An original possibility',
    x: 58,
    y: 59,
    events: [
      'Someone says “mountain” and the route becomes steeper.',
      'The cartographer leaves a promising blank space.',
      'A new headland appears in the expedition notes.',
    ],
  },
  {
    id: 'fold',
    name: 'The Fold',
    coordinate: 'Between pages 28 & 29',
    distance: 34,
    risk: 29,
    atmosphere: 'Paper-dry, with a warm breeze.',
    description:
      'A hidden valley in the crease of an old atlas. Please avoid opening the book completely while the team is inside.',
    specimen: 'Cartographic moss',
    x: 32,
    y: 80,
    events: [
      'The ridge is made of a beautifully typeset contour line.',
      'A page number rises over the eastern hills.',
      'The valley smells faintly of a second-hand bookshop.',
    ],
  },
];
export function estimate(destination, crew, days) {
  return {
    food: crew * days * 6,
    energy: destination.distance * 4 + days * 12 + crew * 8,
    cost: destination.distance * 80 + crew * days * 120,
    risk: Math.min(95, destination.risk + Math.max(0, 5 - crew) * 3 + Math.max(0, days - 10) * 2),
  };
}
