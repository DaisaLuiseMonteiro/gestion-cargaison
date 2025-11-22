import { Cargaison } from '../src/models/Cargaison';
import { ProduitAlimentaire } from '../src/models/ProduitAlimentaire';
import { ProduitChimique } from '../src/models/ProduitChimique';
import { ProduitMateriel } from '../src/models/ProduitMateriel';

function runTests(): void {
    console.log("🧪 DÉBUT DES TESTS UNITAIRES");
    console.log("============================");

    // Test 1: Création de produits
    console.log("\n✅ Test 1: Création de produits");
    const pomme = new ProduitAlimentaire("Pomme", 1, 2, new Date("2024-12-31"));
    const acide = new ProduitChimique("Acide", 5, 20, true);
    const ordinateur = new ProduitMateriel("PC", 3, 500, true);

    console.log(pomme.afficherInfos());
    console.log(acide.afficherInfos());
    console.log(ordinateur.afficherInfos());

    // Test 2: Cargaison
    console.log("\n✅ Test 2: Gestion de cargaison");
    const cargaison = new Cargaison(100);
    
    console.log(`Ajout pomme: ${cargaison.ajouterProduit(pomme)}`);
    console.log(`Ajout acide: ${cargaison.ajouterProduit(acide)}`);
    console.log(`Ajout ordinateur: ${cargaison.ajouterProduit(ordinateur)}`);

    // Test 3: Calculs
    console.log("\n✅ Test 3: Calculs");
    console.log(`Poids total: ${cargaison.calculerPoidsTotal()}kg`);
    console.log(`Prix total: ${cargaison.calculerPrixTotal()}€`);
    console.log(`Nombre de produits: ${cargaison.getNombreProduits()}`);

    // Test 4: Comptage par type
    console.log("\n✅ Test 4: Comptage par type");
    const compteur = cargaison.compterParType();
    console.log(compteur);

    console.log("\n🎉 TOUS LES TESTS TERMINÉS");
}

// Lancement des tests
runTests();
