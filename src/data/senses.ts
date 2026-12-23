// Words that have another meaning in a document than on their card: « poste 102 » is an extension, not a job;
// « d'accord » is not an agreement. In that document they are not offered as new words and have no help on tap.
// By document id, then the card's word without its article. Checked by hand for every document: when you add a
// document, read its words in context (see the test « every sense listed »).
export const OTHER_SENSE: Record<string, readonly string[]> = {
  l006: ['écoute'],
  l007: ['place'],
  l012: ['critique', 'apprendre'],
  l013: ['place'],
  l014: ['commande', 'accord'],
  l023: ['de plus'],
  l024: ['reçu'],
  l027: ['arrivée'],
  l028: ['accord'],
  l029: ['place'],
  l031: ['accord'],
  l036: ['apprendre', 'demande', 'produit'],
  l038: ['produit'],
  l041: ['prêt'],
  r001: ['poste'],
  r004: ['courriel'],
  r005: ['lieu'],
  r007: ['recherche'],
  r016: ['lieu', 'opération'],
  r017: ['place'],
  r019: ['lieu'],
  r021: ['de plus', 'demande'],
  r022: ['reçu', 'demande'],
  r024: ['paie'],
  r025: ['historique'],
  r026: ['lieu'],
  r028: ['arrivée'],
  r032: ['traitement', 'faute'],
  r036: ['de plus', 'ainsi'],
};
// Too common and too many uses for a card to explain it in passing.
export const NEVER_IN_CONTEXT: readonly string[] = ['pour'];
