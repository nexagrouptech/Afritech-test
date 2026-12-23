// Prix à payer après une remise, plus les frais de livraison.
export function prixFinal(prix, remise, livraison = 0) {
  return prix - remise + livraison;
}
