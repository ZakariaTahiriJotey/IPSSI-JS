// == Variables scènes ==

let texteForet = 'Le héros poursuit un ogre monstrueux qui a enlevé la fille du forgeron. Il l\'a suivi jusque dans une forêt dense et inquiétante. Les arbres étouffent la lumière et chaque craquement de branche lui rappelle la présence de l\'ogre et le danger pour la jeune fille. Vous avancez à pas silencieux dans la forêt, vos yeux scrutant chaque ombre. L\'ogre est proche et, quelque part dans cette obscurité, la fille du forgeron est prisonnière. Devant vous, le chemin se divise : à gauche, une caverne sombre et étroite, d\'où s\'échappent des échos inquiétants. À droite, une construction en pierre ancienne, peut-être un fort ou une tour, qui semble encore habitée.';

let texteTour = 'Après avoir choisi le chemin à droite dans la forêt, le héros arrive devant une tour en pierre ancienne. Malgré son apparence abîmée par le temps, la tour semble habitée : de la fumée s\'échappe d\'une cheminée branlante, et on entend des craquements venant de l\'intérieur. L\'air est lourd et chargé de tension. L\'ogre pourrait s\'y trouver, et la fille du forgeron être retenue à l\'intérieur ou à proximité. Vous vous tenez devant la tour. Ses murs sont couverts de lierre, et certaines pierres semblent prêtes à tomber. Pourtant, des signes de vie sont présents : une lumière vacille à travers une fenêtre fissurée et de petits bruits proviennent de l\'intérieur. Devant vous, le chemin se divise à nouveau.';

let texteTourFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux de retourner en arrière ou d\'avancer vers la clairière.';

let textePrairie = 'Après avoir quitté la tour, le héros s\'avance dans une clairière lugubre. Au bout, un lac noir reflète à peine les arbres environnants. Plus il s\'approche, plus l\'obscurité devient oppressante. Vous avancez dans la clairière. Un lac noir se dessine devant vous, et l\'air devient glacial. Soudain, le noir total vous engloutit. Une force invisible vous attire vers le lac…';

let textePrairieLumiere = 'Une épée scintillante surgit du lac, et une femme fantomatique apparaît, vous poussant doucement vers l\'arme. Votre cœur bat à tout rompre, et vous sentez la présence menaçante derrière vous. Au dernier moment, vous réussissez à vous écarter de la femme fantomatique, utilisant un mouvement rapide et précis. La femme s\'empale sur l\'épée à votre place, disparaissant dans un cri silencieux. Vous récupérez l\'épée et l\'ajoutez à votre inventaire, tremblant mais vivant. Sur la droite, vous apercevez une vieille bâtisse en bois !';

let textePrairieFinie = 'Je n\'ai plus rien à faire ici. Je ferais mieux d\'aller voir la bâtisse ou de retourner en arrière !';

let textePrairieMort = 'Le noir total l\'engloutit. Le héros meurt mystérieusement, sans jamais savoir ce qui l\'a frappé.';

let texteBat = 'Après avoir traversé le lac et récupéré l\'épée, le héros arrive devant une vieille bâtisse en bois, délabrée par le temps. Les planches grincent sous le vent, et la structure semble prête à s\'effondrer. En s\'approchant, le héros remarque sur la façade une étrange gravure sur la cheminée, qui semble être une énigme. La bâtisse semble abandonnée depuis des décennies. Cependant, en observant de plus près, vous découvrez une énigme gravée sur la pierre de la cheminée : <br /> "Je suis levé pour protéger, <br /> Je repousse ce qui menace. <br /> Sans moi, le courage ne suffit pas. <br /> Qui suis-je ?"';

let texteBatBouclier = 'La cheminée en pierre s\'ouvre lentement, révélant une cachette secrète. À l\'intérieur se trouve un bouclier en acier, que le héros ajoute à son inventaire. Le héros est désormais mieux protégé pour le combat final contre l\'ogre.';

let texteBatFini = 'Je n\'ai plus rien à faire ici. Il va être temps d\'aller voir ce qu\'il se passe dans la grotte !';

let texteBatMort = 'Une force mystérieuse surgit de la bâtisse, et le héros est instantanément désintégré, disparu dans un éclair de lumière noire.';

let texteMagicien = 'Le héros monte tout en haut de la tour. Au sommet, il découvre un magicien étrange, apparemment fou mais bienveillant. Vous atteignez le sommet de la tour. Devant vous se tient un magicien à l\'allure dégingandée, ses vêtements flottant comme animés par un souffle invisible. Il vous sourit et vous invite à vous asseoir. "Ah, enfin un visiteur !", dit-il d\'une voix chantante. "Prenez donc une collation et une boisson chaude, vous en aurez besoin pour la suite." Après quelques instants, le magicien vous conduit vers le balcon. De là, vous apercevez la caverne sombre de la forêt. "Là-bas vit l\'ogre qui a enlevé la fille du forgeron. Il est féroce et la caverne est truffée de pièges. Aucune lumière ne pénètre dans son antre. Si vous voulez survivre et espérer secourir la jeune fille, vous aurez besoin d\'un objet utile… Mais pour l\'obtenir, vous devez répondre à mon énigme :" <br/> "Je ne peux pas être vue, <br/> mais je guide tous les pas. <br/> Sans moi, le voyageur se perd. <br/> Qui suis-je ?"';

let texteMagicienLumiere = 'Le magicien sourit et vous tend un objet magique lumineux (orbe de lumière), ajouté à votre inventaire. Il explique que cet objet permettra d\'éclairer la caverne et d\'éviter les pièges. Le héros redescend en bas de la tour.';

let texteMagicienMort = 'Le visage du magicien se tord, son rire devient hystérique. Il pousse soudain le héros du balcon. Le héros meurt de la chute, fin dramatique immédiate.';

let texteGrotte = 'Le héros se tient devant l\'entrée de la caverne qu\'il avait repérée depuis la tour. L\'air à l\'intérieur est glacial, et une obscurité totale règne à l\'intérieur. Les murs sont humides et le sol irrégulier, et chaque bruit résonne de façon inquiétante. Vous pénétrez dans la caverne. L\'obscurité est totale, et l\'air est lourd. Le moindre pas est dangereux et les échos de vos mouvements vous font frissonner. Vous savez que l\'ogre vit quelque part plus loin.';

let texteGrotteLumiere = 'La caverne s\'illumine grâce à l\'objet lumineux. Vous pouvez voir clairement le chemin, éviter les pièges et avancer sans encombre. La progression vers le cœur de la caverne et l\'ogre devient possible.';

let texteGrotteMort = 'L\'obscurité totale vous empêche de voir quoi que ce soit. Vous avancez, mais votre pied heurte un trou rempli de pics en bois que vous ne pouviez pas voir. Vous tombez et êtes mortellement blessé, vous êtes mort !';

let texteOgre = 'Le héros arrive dans une grande salle humide et sombre, éclairée par le feu de la marmite bouillante. La fille du forgeron est enfermée dans une cage en bois au fond de la salle. L\'ogre, énorme et menaçant, s\'active autour de sa marmite, certainement pour y préparer un repas macabre. Alors que vous entrez dans la pièce, l\'ogre vous voit. Il se redresse, massue à la main, et pousse un grondement guttural. "Ah… un invité imprévu ! Vous allez rejoindre votre amie ici !" Il s\'avance vers vous, sa massue prête à frapper. La tension est à son comble…';

let texteOgreVaincu = 'Le héros attaque avec son épée. L\'ogre tente de l\'éviter et lui assène un coup de massue. Grâce au bouclier, le héros bloque le coup puissant. Profitant de l\'ouverture, il contre-attaque et transperce le cœur de l\'ogre avec son épée. L\'ogre s\'effondre, vaincu. Le héros libère la fille du forgeron de sa cage. Elle est saine et sauve, et l\'aventure se termine triomphalement.';

let texteOgreSansArme = 'Le héros tente de se défendre, mais il est complètement désarmé. L\'ogre l\'attrape sans effort, le ligote et le place dans la marmite avec la fille du forgeron.';

let texteOgreSansBouclier = 'Le héros frappe de toutes ses forces avec son épée. L\'ogre esquive habilement et riposte d\'un violent coup de massue, tuant instantanément le héros !';

// == Variables globales ==

let inventory = [];
let timer;

// == Fonctions globales ==

// Fonction qui recommence le jeu depuis le début
function nouvellePartie() {

    // Annule le setTimeout en cours (sinon il s'exécute dans la nouvelle partie)
    clearTimeout(timer);
    // Vide l'inventaire (tableau + images)
    inventory = [];
    inventoryDiv.innerHTML = "";
    // Retour à la forêt
    sceneForet();
}

// Fonction qui affiche la scène de la mort
function mort(texte) {

    // Met à jour l'image
    sceneImage.src = "img/died.jpg";
    sceneImage.alt = "Vous êtes mort";
    // Met à jour le texte
    storyText.innerHTML = texte;
    // Vide les anciens choix
    choicesDiv.innerHTML = "";
    // Ajoute un retry (bonus)
    const choixRetry = document.createElement("p");
    choixRetry.textContent = "Réessayer";
    choixRetry.addEventListener("click", () => {
        nouvellePartie();
    });
    choicesDiv.appendChild(choixRetry);
}

// Fonction de gestion des images dans l'inventaire

function inventoryImg(item) {

    // Pour ne pas avoir deux fois le même objet
    if (inventory.includes(item)) {
        return;
    }

    // On ajoute l'objet au tableau
    inventory.push(item);

    // On ajoute l'image dans la zone
    const img = document.createElement("img");
    img.src = `img/${item}.png`;
    img.alt = item;
    inventoryDiv.appendChild(img);
}

// == Fonctions scènes ==

// Fonction qui affiche la scène de la forêt
function sceneForet() {

    // 1. On change l'image pour celle de la forêt
    sceneImage.src = "img/foret.jpg";
    sceneImage.alt = "Image de la forêt";

    // 2. On met à jour le texte principal
    storyText.innerHTML = texteForet;

    // 3. On vide les anciens choix (pour éviter l’accumulation)
    choicesDiv.innerHTML = "";

    // 4. On crée les nouveaux choix
    const choix1 = document.createElement("p");
    choix1.textContent = "Aller à gauche vers la caverne obscure";
    choix1.addEventListener("click", () => {
        // On appelle la sceneGrotte
        sceneGrotte();
    });

    const choix2 = document.createElement("p");
    choix2.textContent = "Aller à droite vers la construction en pierre";
    choix2.addEventListener("click", () => {
        // On appelle la sceneTour
        sceneTour();
    });

    // 5. On ajoute les choix à la page
    choicesDiv.appendChild(choix1);
    choicesDiv.appendChild(choix2);
}

// Fonction qui affiche la scène de la tour
function sceneTour() {

    // 1. On change l'image pour celle de la Tour
    sceneImage.src = "img/tour.jpg";
    sceneImage.alt = "Image de la Tour en ruine";

    // 2. On met à jour le texte principal
    storyText.innerHTML = texteTour;

    // 3. On vide les anciens choix
    choicesDiv.innerHTML = "";

    // 4. On crée les nouveaux choix
    const choix3 = document.createElement("p");
    choix3.textContent = "Aller à gauche pour rentrer dans la tour";
    choix3.addEventListener("click", () => {
        // On appelle la sceneMagicien
        sceneMagicien();
    });

    const choix4 = document.createElement("p");
    choix4.textContent = "Aller à droite vers la clairière";
    choix4.addEventListener("click", () => {
        // On appelle la scenePrairie
        scenePrairie();
    });

    const choix5 = document.createElement("p");
    choix5.textContent = "Retourner vers la forêt";
    choix5.addEventListener("click", () => {
        // On appelle la sceneForet
        sceneForet();
    });

    // 5. Ajouter les choix à la page
    choicesDiv.appendChild(choix3);
    choicesDiv.appendChild(choix4);
    choicesDiv.appendChild(choix5);

}

// Fonction qui affiche la scène de la prairie
function scenePrairie() {

    // 1. On change l'image pour celle de la Prairie
    sceneImage.src = "img/prairie.jpg";
    sceneImage.alt = "Image de la prairie";

    // 2. On met à jour le texte principal
    storyText.innerHTML = textePrairie;

    // 3. On vide les anciens choix
    choicesDiv.innerHTML = "";

    // Empeche le joueur de refaire l'enigme
    if (inventory.includes("bouclier")) {
        storyText.innerHTML = textePrairieFinie;
        choicesDiv.innerHTML = "";

        const choixBat = document.createElement("p");
        choixBat.textContent = "Aller voir la bâtisse";
        choixBat.addEventListener("click", () => {
            sceneBat();
        });
        const choixRevenirTour = document.createElement("p");
        choixRevenirTour.textContent = "Revenir à la tour";
        choixRevenirTour.addEventListener("click", () => {
            sceneTour();
        });
        choicesDiv.appendChild(choixBat);
        choicesDiv.appendChild(choixRevenirTour);

        return;
    }

    // 4. On vérifie si le joueur à la lumière
    timer = setTimeout(() => {
        if (inventory.includes("lumiere")) {
            storyText.innerHTML = textePrairieLumiere;
            inventoryImg("epee");
            const choixBat = document.createElement("p");
            choixBat.textContent = "Aller voir le bâtiment";
            choixBat.addEventListener("click", () => {
                sceneBat();
            });
            const choixRevenirTour = document.createElement("p");
            choixRevenirTour.textContent = "Revenir en arrière";
            choixRevenirTour.addEventListener("click", () => {
                sceneTour();
            });
            choicesDiv.appendChild(choixBat);
            choicesDiv.appendChild(choixRevenirTour);
        } else {
            mort(textePrairieMort);
        }
    }, 7000);
}

// Fonction qui affiche la scène du bâtiment
function sceneBat() {

    // 1. On change l'image pour celle du batiment
    sceneImage.src = "img/batiment.jpg";
    sceneImage.alt = "Image du batiment";

    // 2. On met à jour le texte principal
    storyText.innerHTML = texteBat;

    // 3. On vide les anciens choix
    choicesDiv.innerHTML = "";

    // Empeche le joueur de refaire l'enigme
    if (inventory.includes("bouclier")) {
        storyText.innerHTML = texteBatFini;

        const choixRevenirPrairie = document.createElement("p");
        choixRevenirPrairie.textContent = "Retourner à la clairière";
        choixRevenirPrairie.addEventListener("click", () => {
            scenePrairie();
        });
        choicesDiv.appendChild(choixRevenirPrairie);

        return;
    }

    // 4. On crée les nouveaux choix
    const choix12 = document.createElement("p");
    choix12.textContent = "Le casque";
    choix12.addEventListener("click", () => {
        // On appelle la fonction mort()
        mort(texteBatMort);
    });

    const choix13 = document.createElement("p");
    choix13.textContent = "L'épée";
    choix13.addEventListener("click", () => {
        // On appelle la fonction mort()
        mort(texteBatMort);
    });

    const choix14 = document.createElement("p");
    choix14.textContent = "Le bouclier";
    choix14.addEventListener("click", () => {
        // On affiche le texte texteBatBouclier et on ajoute le bouclier
        storyText.innerHTML = texteBatBouclier;
        sceneImage.alt = "Vous obtenez le bouclier";
        inventoryImg("bouclier");
        choicesDiv.innerHTML = "";

        // Nouveau choix pour sortir
        const choix15 = document.createElement("p");
        choix15.textContent = "Sortir de la bâtisse";
        choix15.addEventListener("click", () => {
            // On appelle la scenePrairie
            scenePrairie();
        });
        choicesDiv.appendChild(choix15);

    });

    // 5. Ajouter les choix à la page
    choicesDiv.appendChild(choix12);
    choicesDiv.appendChild(choix13);
    choicesDiv.appendChild(choix14);
}

// Fonction qui affiche la scène du magicien
function sceneMagicien() {

    // Empeche le joueur de refaire l'enigme
    if (inventory.includes("lumiere")) {
        storyText.innerHTML = texteTourFinie;
        choicesDiv.innerHTML = "";

        const choixRetour = document.createElement("p");
        choixRetour.textContent = "Prendre un autre chemin";
        choixRetour.addEventListener("click", () => {
            sceneTour();
        });
        choicesDiv.appendChild(choixRetour);

        return;
    }

    // 1. On change l'image pour celle du Magicien
    sceneImage.src = "img/magicien.jpg";
    sceneImage.alt = "Image du magicien de la tour";

    // 2. On met à jour le texte principal
    storyText.innerHTML = texteMagicien;

    // 3. On vide les anciens choix
    choicesDiv.innerHTML = "";

    // 4. On crée les nouveaux choix
    const choix8 = document.createElement("p");
    choix8.textContent = "Le vent";
    choix8.addEventListener("click", () => {
        // On appelle l'image et le texte texteMagicienMort
        mort(texteMagicienMort);
    });

    const choix9 = document.createElement("p");
    choix9.textContent = "L'ombre";
    choix9.addEventListener("click", () => {
        // On appelle l'image et le texte texteMagicienMort
        mort(texteMagicienMort);
    });

    const choix10 = document.createElement("p");
    choix10.textContent = "La lumière";
    choix10.addEventListener("click", () => {
        // On affiche le texte texteMagicienLumiere et on ajoute la lumière
        storyText.innerHTML = texteMagicienLumiere;
        sceneImage.alt = "Vous obtenez la lumière";
        inventoryImg("lumiere");
        choicesDiv.innerHTML = "";

        // Nouveau choix pour redescendre
        const choix11 = document.createElement("p");
        choix11.textContent = "Redescendre de la tour";
        choix11.addEventListener("click", () => {
            // On appelle la sceneTour
            sceneTour();
        });
        choicesDiv.appendChild(choix11);

    });

    // 5. Ajouter les choix à la page
    choicesDiv.appendChild(choix8);
    choicesDiv.appendChild(choix9);
    choicesDiv.appendChild(choix10);
}

function sceneGrotte() {

    // 1. On change l'image pour celle de la grotte
    sceneImage.src = "img/grotte.jpg";
    sceneImage.alt = "Image de la grotte";

    // 2. On met à jour le texte principal
    storyText.innerHTML = texteGrotte;

    // 3. On vide les anciens choix
    choicesDiv.innerHTML = "";

    // 4. On vérifie si le joueur à la lumiere
    timer = setTimeout(() => {
        if (inventory.includes("lumiere")) {
            storyText.innerHTML = texteGrotteLumiere;
            // 5. On crée les nouveaux choix
            const choix16 = document.createElement("p");
            choix16.textContent = "Continuer plus loin";
            choix16.addEventListener("click", () => {
                // On appelle la sceneOgre
                sceneOgre();
            });
            choicesDiv.appendChild(choix16);
        } else {
            mort(texteGrotteMort);
        }
    }, 7000);

}

function sceneOgre() {

    // 1. On change l'image pour celle de l'ogre
    sceneImage.src = "img/ogre.jpg";
    sceneImage.alt = "Image de l'ogre";

    // 2. On met à jour le texte principal
    storyText.innerHTML = texteOgre;

    // 3. On vide les anciens choix
    choicesDiv.innerHTML = "";

    // 4. On vérifie l'état de l'inventaire
    timer = setTimeout(() => {
        if (!inventory.includes("epee")) {
            mort(texteOgreSansArme);
        } else if (!inventory.includes("bouclier")) {
            mort(texteOgreSansBouclier);
        } else {
            storyText.innerHTML = texteOgreVaincu;
            sceneImage.src = "img/victoire.jpg";
            sceneImage.alt = "Vous avez gagné !";

            // Bouton pour rejouer
            const choixRejouer = document.createElement("p");
            choixRejouer.textContent = "Rejouer";
            choixRejouer.addEventListener("click", () => {
                nouvellePartie();
            });
            choicesDiv.appendChild(choixRejouer);
        }
    }, 7000);
}

// == Éléments du dom réutilisable ==
const sceneImage = document.querySelector("#scene-image");
const storyText = document.querySelector("#story-text");
const choicesDiv = document.querySelector("#choices");
const inventoryDiv = document.querySelector("#inventory");


// == Code ==

// Lance la partie au clic sur l'image "Start Game" (une seule fois)
sceneImage.addEventListener("click", () => {
    nouvellePartie();
}, { once: true });