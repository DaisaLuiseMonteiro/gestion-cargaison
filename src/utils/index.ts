// Fonctions utilitaires pour le projet

export function formaterPoids(poids: number): string {
    return `${poids}kg`;
}

export function formaterPrix(prix: number): string {
    return `${prix}€`;
}

export function formaterDate(date: Date): string {
    return date.toLocaleDateString('fr-FR');
}

export function creerSeparateur(longueur: number = 50): string {
    return "=".repeat(longueur);
}
