// Avec tout ce que l'on a vu, il est maintenant temps de se lancer sur le développement d'un petit programme rigolo mais plus complexe

// Petit rappel ! La feuille bat la pierre, les ciseaux battent la feuille, la pierre bat les ciseaux. Bonne chance 😄

// Optionnel 1 : permettre de rejouer

// Optionnel 2 : compter les points
let prompt  = require('prompt-sync')();
const board = ["pierre", "feuille", "ciseau"]
let rejouer = true
let pointsHum = 0
let pointsBot = 0


while (rejouer) {
    let choixBot = Math.floor(Math.random()*board.length)
    console.log(choixBot);
    let choixHum = prompt("A vous de jouer : ")
    let error = board.includes(choixHum) == false;
    let choixNumHum = board.indexOf(choixHum);
        // Vérifie l'erreur et redemande au joueur de choisir entre pierre, feuille et ciseaux
    while (error) {
        choixHum =  prompt('Tu dois choisir entre pierre, feuille et ciseaux : ');
        if (board.includes(choixHum) == true) {
            error = false;
        }
    }
    if (choixBot == choixNumHum) {
    console.log("Egalité");
    } else if (choixBot == 0 && choixNumHum == 2 || choixBot == 1 && choixNumHum == 0 || choixBot == 2 && choixNumHum == 1) {
        console.log("Victoire du bot");
        pointsBot += 1
    } else {
        console.log("Vous avez gagné");
        pointsHum += 1
    }

console.log("Bot : " + pointsBot + "/" + "Vous : " + pointsHum);
let retry = prompt("Voulez-vous rejouer ? [Y/N] : ")

if (retry == "N") {
    rejouer = false;
}
}