import AsyncStorage from '@react-native-async-storage/async-storage';

export type Fiche = {
  id: string;
  nom: string;
  dossier: string;
  icone?: string;
  ingredients: string[];
  etapes: string[];
  astuces: string[];
};

const CLE = 'fiches';

export async function listerFiches(): Promise<Fiche[]> {
  const v = await AsyncStorage.getItem(CLE);
  return v ? JSON.parse(v) : [];
}

export async function sauvegarderFiche(fiche: Fiche) {
  const fiches = await listerFiches();
  const i = fiches.findIndex((f) => f.id === fiche.id);
  if (i >= 0) fiches[i] = fiche;   // modification
  else fiches.push(fiche);         // nouvelle fiche
  await AsyncStorage.setItem(CLE, JSON.stringify(fiches));
}

export async function supprimerFiche(id: string) {
  const fiches = await listerFiches();
  await AsyncStorage.setItem(CLE, JSON.stringify(fiches.filter((f) => f.id !== id)));
}