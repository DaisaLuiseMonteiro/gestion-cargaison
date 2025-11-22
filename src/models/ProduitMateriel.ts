import { Produit } from './Produit';

export class ProduitMateriel extends Produit {
    private fragile: boolean;

    constructor(nom: string, poids: number, prix: number, fragile: boolean = false) {
        super(nom, poids, prix);
        this.fragile = fragile;
    }

    getType(): string {
        return "Matériel";
    }

    isFragile(): boolean {
        return this.fragile;
    }

    afficherInfos(): string {
        const frag = this.fragile ? " (FRAGILE)" : "";
        return `${this.getType()} - ${this.nom} (${this.poids}kg, ${this.prix}€)${frag}`;
    }
}
