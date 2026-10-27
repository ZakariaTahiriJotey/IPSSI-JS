/**** Déclaration et appel simple ****/

// 1 - Crée une fonction 'direBonjour()' qui affiche "Bonjour à tous !" dans la console.
// 2 - Appelle cette fonction plusieurs fois dans ton code.

function direBonjour() {
    console.log("Bonjour à tous !");
}

direBonjour();
direBonjour();
direBonjour();

/**** Fonction avec paramètres ****/

// 1 - Crée une fonction 'direBonjourPrenom(prenom)' qui affiche : "Bonjour, [prénom] !"
// 2 - Appelle la fonction plusieurs fois avec différents prénoms (ex. "Alice", "Lucas", "Samira").

function direBonjourPrenom(prenom) {
    console.log("Bonjour " + prenom + " !");
}

direBonjourPrenom("Alice");
direBonjourPrenom("Lucas");
direBonjourPrenom("Samira");


/**** Fonction avec plusieurs paramètres ****/

// 1 - Crée une fonction afficherNomComplet(prenom, nom) qui affiche le nom complet dans la console. Exemple : afficherNomComplet("Emma", "Dubois"); → affiche "Emma Dubois".
// 2 - Ajoute un troisième paramètre age et affiche : "Bonjour, je m'appelle Emma Dubois et j'ai 20 ans."

function afficherNomComplet(prenom, nom, age) {
    console.log("Bonjour, je m'appelle " + prenom + " " + nom + " et j'ai " + age + " ans.");
}

afficherNomComplet("Zakaria", "Tahiri", 18);

/**** Fonctions avec valeur de retour ****/

// 1 - Crée une fonction addition(a, b) qui retourne la somme de a et b.
// 2 - Stocke le résultat dans une variable resultat et affiche-le dans la console.
// 3 - Crée une fonction moyenne(a, b, c) qui retourne la moyenne de trois nombres.
// 4 - Affiche le résultat dans la console avec un message explicite.

function addition(a, b) {
    return a + b
}

let resultat = addition(2,2)
console.log(resultat);

function moyenne(a, b, c) {
    return (a + b + c)/3
}
let resultat2 = moyenne(10,11,12)
console.log("La moyenne des 3 nombres est de " + resultat2);


/**** Chaînage et réutilisation de fonctions ****/

// 1 - Réutilise ta fonction addition(a, b) pour créer une fonction additionTriple(a, b, c) qui retourne la somme des trois nombres.
    // Indice : tu peux appeler addition() à l’intérieur d’une autre fonction !
// 2 - Teste avec plusieurs valeurs et affiche le résultat.

function additionTriple(a, b, c) {
    return (addition(a, b) + c);
}

let result = additionTriple(2,2,3);
console.log(result);


/**** Petit défi bonus ****/

// 1 - Crée une fonction presentation(prenom, age) qui retourne une phrase complète :
// 2 - Appelle-la plusieurs fois et affiche le résultat dans la console.



/**** Encore du bonus ****/

// 1 - Crée une fonction estMajeur(age) qui retourne true si l’âge est ≥ 18, sinon false.
// 2 - Utilise cette fonction dans presentation() pour compléter la phrase : "Je suis majeur" ou "Je suis mineur".

function estMajeur(age18) {
    if (age18 >= 18) {
        return "je suis majeur"
    } else {
        return "je suis mineur"
    }
}

let majeur = estMajeur(19)

function presentation(prenom, age18) {
    return "Bonjour je m'appelle " + prenom + " et j'ai " + age18 + " ans, donc " + estMajeur(age18) + "."
}

let jsp = presentation("Zakaria", 18);
console.log(jsp);