import { Produit } from './Produit';

export class ProduitAlimentaire extends Produit {
    private dateExpiration: Date;

    constructor(nom: string, poids: number, prix: number, dateExpiration: Date) {
        super(nom, poids, prix);
        this.dateExpiration = dateExpiration;
    }

    getType(): string {
        return "Alimentaire";
    }

    getDateExpiration(): Date {
        return this.dateExpiration;
    }

    afficherInfos(): string {
        return `${this.getType()} - ${this.nom} (${this.poids}kg, ${this.prix}€, Exp: ${this.dateExpiration.toLocaleDateString()})`;
    }
}
