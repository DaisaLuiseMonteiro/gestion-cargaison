export abstract class Produit {
    protected nom: string;
    protected poids: number;
    protected prix: number;

    constructor(nom: string, poids: number, prix: number) {
        this.nom = nom;
        this.poids = poids;
        this.prix = prix;
    }

    // Getters
    getNom(): string { return this.nom; }
    getPoids(): number { return this.poids; }
    getPrix(): number { return this.prix; }

    // Méthodes abstraites
    abstract getType(): string;
    abstract afficherInfos(): string;
}
