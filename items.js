// Everything a hero can wear. Each land gives its three keepsakes in order, one per day. The rest are bought with sparks.
export const PRICE = { hint: 20 }, PAY = { first: 10, later: 5, full: 50 };
const of = (slot, rows) => rows.map(([id, name, from, colors]) => ({ id, slot, name, colors, ...(typeof from === 'number' ? { price: from } : { land: from }) }));
export const ITEMS = [
  ...of('cape', [['ember', 'Ember cape', 'mole', ['#e2702c']], ['storm', 'Storm cape', 'joule', ['#3f78dc']], ['noon', 'Sunlit cape', 'peer', ['#e6b23c']], ['moss', 'Moss cape', 'gene', ['#79a53c']], ['night', 'Night cape', 'star', ['#4a3cab']], ['rose', 'Rose cape', 200, ['#dc648f']], ['snow', 'Snow cape', 200, ['#e6ebf4']]]),
  ...of('trail', [['cinders', 'Cinders', 'mole', ['#ff8a3a', '#ffd27a']], ['static', 'Static', 'joule', ['#8fc6ff', '#ffffff']], ['fireflies', 'Fireflies', 'peer', ['#ffe37a', '#fff6c8']], ['petals', 'Petals', 'gene', ['#ff9fbc', '#ffdbe5']], ['stardust', 'Stardust', 'star', ['#b9a8ff', '#ffffff']], ['bubbles', 'Bubbles', 350, ['#7fdcf5', '#e2fbff']], ['flurry', 'Flurry', 350, ['#ffffff', '#cfe4ff']]]),
  ...of('pet', [['mole', 'Avogadro the mole', 'mole'], ['cloud', 'Volt the cloud', 'joule'], ['owl', 'Hoot the owl', 'peer'], ['axolotl', 'Helix the axolotl', 'gene'], ['star', 'Nova the star', 'star'], ['fox', 'Rusty the fox', 600], ['dragon', 'Cinder the dragon', 600]]),
];
export const SLOTS = ['cape', 'trail', 'pet'], item = id => ITEMS.find(i => i.id === id), finds = land => ITEMS.filter(i => i.land === land);
