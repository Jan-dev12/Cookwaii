import { File, Directory, Paths } from 'expo-file-system';
import type { Fiche } from './types';
export type { Fiche };

const dossierFiches = new Directory(Paths.document, 'fiches');

function preparerDossier() {
  if (!dossierFiches.exists) dossierFiches.create();
}

export async function listerFiches(): Promise<Fiche[]> {
  preparerDossier();
  const fiches: Fiche[] = [];
  for (const item of dossierFiches.list()) {
    if (item instanceof File && item.name.endsWith('.json')) {
      try {
        fiches.push(JSON.parse(await item.text()));
      } catch {
        // fichier abîmé : on l'ignore
      }
    }
  }
  return fiches;
}

export async function sauvegarderFiche(fiche: Fiche) {
  preparerDossier();
  const fichier = new File(dossierFiches, `${fiche.id}.json`);
  if (!fichier.exists) fichier.create();
  fichier.write(JSON.stringify(fiche));
}

export async function supprimerFiche(id: string) {
  const fichier = new File(dossierFiches, `${id}.json`);
  if (fichier.exists) fichier.delete();
}