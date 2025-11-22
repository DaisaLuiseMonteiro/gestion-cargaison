import { Cargaison } from './models/Cargaison';
import { ProduitAlimentaire } from './models/ProduitAlimentaire';
import { ProduitChimique } from './models/ProduitChimique';
import { ProduitMateriel } from './models/ProduitMateriel';

function main(): void {
    console.log("📦 SYSTÈME DE GESTION DE CARGAISON");
    console.log("===================================");

    // Création d'une nouvelle cargaison
    const cargaison = new Cargaison(500);

    // Création de produits
    const pommes = new ProduitAlimentaire("Pommes", 50, 25, new Date("2024-12-31"));
    const lait = new ProduitAlimentaire("Lait", 30, 15, new Date("2024-09-15"));
    const acide = new ProduitChimique("Acide sulfurique", 40, 80, true);
    const savon = new ProduitChimique("Savon industriel", 25, 35, false);
    const ordinateur = new ProduitMateriel("Ordinateur portable", 3, 800, true);
    const cable = new ProduitMateriel("Câbles électriques", 20, 50, false);

    // Ajout des produits
    console.log("\n📥 AJOUT DES PRODUITS:");
    cargaison.ajouterProduit(pommes);
    cargaison.ajouterProduit(lait);
    cargaison.ajouterProduit(acide);
    cargaison.ajouterProduit(savon);
    cargaison.ajouterProduit(ordinateur);
    cargaison.ajouterProduit(cable);

    // Test d'un produit trop lourd
    const produitLourd = new ProduitMateriel("Machine industrielle", 400, 5000, false);
    cargaison.ajouterProduit(produitLourd);

    // Affichage final
    cargaison.afficherInfos();
}

// Lancement du programme
main();
