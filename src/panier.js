// Prix à payer après une remise en pourcentage.
export function prixFinal(prix, remise) {
  return prix - (prix * remise) / 100;
}
