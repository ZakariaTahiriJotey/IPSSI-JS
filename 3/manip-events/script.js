/**** Premier événement : le clic ****/

// 1 - Sélectionne le bouton avec son ID.
// 2 - Ajoute un écouteur d’événement click dessus.
// 3 - Affiche "Bouton cliqué !" dans la console.

let bouton = document.querySelector("#btn");
btn.addEventListener("click", (event) => {
    console.log("Bouton cliqué !"); 
    console.log(event);
    console.log(event.target);
    console.log(event.type);   
})

/**** Utiliser event.target et event.type ****/

// 1 - Dans la fonction de ton écouteur, récupère l’objet event.
// 2 - Affiche dans la console :
    // - la cible (event.target)
    // - et le type d’événement (event.type)

/**** Annuler un comportement par défaut ****/

// 1 - Sélectionne le lien avec son ID.
// 2 - Crée un écouteur click dessus.
// 3 - Utilise event.preventDefault() pour bloquer la navigation.
// 4 - Affiche "Navigation annulée" dans la console.

let lien1 = document.querySelector("#lien");
lien.addEventListener("click", (event) => {
    event.preventDefault()
    console.log("Navigation annulée");
})

/**** Récupérer le texte d’un champ ****/

// 1 - Sélectionne le champ de texte #champ.
// 2 - Ajoute un écouteur keyup (chaque fois qu’on relâche une touche).
// 3 - Récupère la valeur tapée (event.target.value).
// 4 - Affiche-la dans le paragraphe #message.

let champ1 = document.querySelector("#champ");
let msg = document.querySelector("#message");
champ.addEventListener("keyup", (event) => {
    msg.textContent = event.target.value;
})

/**** Stopper la propagation ****/

// 1 - Sélectionne la div avec l’id zone.
// 2 - Ajoute-lui un écouteur click qui affiche "Clic sur la zone".
// 3 - Dans le bouton, ajoute un autre écouteur click qui :
    // - affiche "Clic sur le bouton"
    // - puis utilise event.stopPropagation()
// Quand tu cliques sur le bouton, seul le message du bouton apparaît. Sans stopPropagation(), les deux s’afficheraient.

let division = document.querySelector("#zone");
zone.addEventListener("click", (event) => {
    console.log("Clic sur la zone");
})
btn.addEventListener("click", (event) => {
    console.log("Clic sur le bouton");
    event.stopPropagation()
})

/**** Petit défi bonus ****/

// 1 - Au clic sur le bouton :
    // - change le texte du paragraphe #message en "Tu as cliqué sur le bouton !"
    // - et change la couleur du texte (par exemple en rouge)

btn.addEventListener("click", (event) => {
    msg.textContent = ("Tu as cliqué sur le bouton !")
    msg.style.color = "red"
    
})