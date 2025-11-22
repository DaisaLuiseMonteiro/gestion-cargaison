import { Produit } from './Produit';

export class ProduitChimique extends Produit {
    private dangereux: boolean;

    constructor(nom: string, poids: number, prix: number, dangereux: boolean = false) {
        super(nom, poids, prix);
        this.dangereux = dangereux;
    }

    getType(): string {
        return "Chimique";
    }

    isDangereux(): boolean {
        return this.dangereux;
    }

    afficherInfos(): string {
        const danger = this.dangereux ? " (DANGEREUX)" : "";
        return `${this.getType()} - ${this.nom} (${this.poids}kg, ${this.prix}€)${danger}`;
    }
}
