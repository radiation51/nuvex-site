import * as React from "react";

/**
 * Black Friday : −20 % sur les sites web et les logiciels (pas sur le suivi annuel),
 * jusqu'au mardi 1er décembre 2026 au soir, heure d'Algérie.
 * Après cette date, le bandeau et les prix barrés disparaissent tout seuls.
 */
export const PROMO = {
  percent: 20,
  end: Date.parse("2026-12-01T23:59:59+01:00"),
  /** Onglets des offres concernés (ids des groupes de PricingModule). */
  groups: ["sites", "logiciels"],
};

/** Prix réduit, arrondi à la centaine (ex. 25 000 → 20 000). */
export function promoPrice(price: number) {
  return Math.round((price * (100 - PROMO.percent)) / 10000) * 100;
}

/** Vrai tant que la promo est en cours (vérifié dans le navigateur, le site étant pré-généré). */
export function usePromoActive() {
  const [active, setActive] = React.useState(true);
  React.useEffect(() => {
    const left = PROMO.end - Date.now();
    // Déjà finie : retirée tout de suite. Page laissée ouverte au moment de la fin : retirée aussi.
    if (left > 2 ** 31 - 1) return;
    const timer = setTimeout(() => setActive(false), Math.max(0, left));
    return () => clearTimeout(timer);
  }, []);
  return active;
}
