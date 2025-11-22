import { Produit } from './Produit';

export class Cargaison {
    private produits: Produit[] = [];
    private readonly poidsMaximum: number;

    constructor(poidsMaximum: number = 1000) {
        this.poidsMaximum = poidsMaximum;
    }

    ajouterProduit(produit: Produit): boolean {
        const poidsActuel = this.calculerPoidsTotal();
        
        if (poidsActuel + produit.getPoids() <= this.poidsMaximum) {
            this.produits.push(produit);
            console.log(`✓ Produit ajouté: ${produit.getNom()}`);
            return true;
        } else {
            console.log(`✗ Impossible d'ajouter ${produit.getNom()}: dépassement de poids`);
            return false;
        }
    }

    calculerPrixTotal(): number {
        return this.produits.reduce((total, produit) => total + produit.getPrix(), 0);
    }

    calculerPoidsTotal(): number {
        return this.produits.reduce((total, produit) => total + produit.getPoids(), 0);
    }

    compterParType(): { [type: string]: number } {
        const compteur: { [type: string]: number } = {
            "Alimentaire": 0,
                  "Matériel": 0
        };

        this.produits.forEach(produit => {
            compteur[produit.getType()]++;
        });

        return compteur;
    }

    getNombreProduits(): number {
        return this.produits.length;
    }

    afficherInfos(): void {
        console.log("\n" + "=".repeat(50));
        console.log("           INFORMATIONS CARGAISON");
        console.log("=".repeat(50));
        
        console.log(`Nombre total de produits: ${this.getNombreProduits()}`);
        console.log(`Poids total: ${this.calculerPoidsTotal()}kg / ${this.poidsMaximum}kg`);
        console.log(`Prix total: ${this.calculerPrixTotal()}€`);
        
        const compteur = this.compterParType();
        console.log("\nRépartition par type:");
        Object.entries(compteur).forEach(([type, nombre]) => {
            console.log(`  - ${type}: ${nombre} produit(s)`);
        });
        
        console.log("\nListe des produits:");
        this.produits.forEach((produit, index) => {
            console.log(`  ${index + 1}. ${produit.afficherInfos()}`);
        });
        console.log("=".repeat(50));
    }
}
