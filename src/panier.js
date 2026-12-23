// Prix à payer après une remise en pourcentage, plus les frais de livraison.
export function prixFinal(prix, remise, livraison = 0) {
  return prix - (prix * remise) / 100 + livraison;
}
