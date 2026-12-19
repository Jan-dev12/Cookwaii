export const ICONES = [
  { id: '1', image: require('../assets/entree.png') },
  { id: '2', image: require('../assets/plat.png') },
  { id: '3', image: require('../assets/dessert.png') },
  { id: '4', image: require('../assets/cocktail.png') },
  { id: '5', image: require('../assets/boisson.png') },
];

export function imageIcone(id?: string) {
  return ICONES.find((i) => i.id === id)?.image ?? null;
}