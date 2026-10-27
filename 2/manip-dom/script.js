const bouton = document.querySelector("#action"); // Ici récupére l'élément bouton

bouton.addEventListener('click', () => {
  // Ici, tes différentes manipulations DOM

  // 1 - Modifie le texte du titre principal par "DOM modifié avec JavaScript"
const titre = document.querySelector("#titre");
titre.textContent = "DOM modifié avec JS";
  // 2 - Modifie la couleur (en bleu) et la taille (18px) du premier paragraphe
const p = document.querySelector("p");
p.style.color = "#305CDE"
p.style.fontSize = "18px";
  // 3 - Ajoute la classe "highlight" à tout les paragraphes qui ont la classe ".texte"
const highlight = document.querySelectorAll(".texte");
highlight.forEach(texte => texte.classList.add("highlight"));
  // 4 - Cache le deuxième paragraphe (ou fait le réappaître)
  /* highlight[1].style.display = "none" */
highlight[1].classList.toggle("hidden");
  // 5 - Ajoute un nouvel élément à la liste existante avec comme texte "Élément ajouté dynamiquement"
const liste = document.querySelector("#liste");
let nouvelElement = document.createElement("li");
liste.appendChild(nouvelElement);
nouvelElement.textContent = "Elément ajouté dynamiquement";
  // Bonus 1 - Fais changer la couleur du titre à chaque clic avec une couleur aléatoire
let r = Math.floor(Math.random()*256);
let g = Math.floor(Math.random()*256);
let b = Math.floor(Math.random()*256);
const couleur = `rgb(${r}, ${g}, ${b})`;
titre.style.color = couleur;
  // bonus 2 - Alterne entre deux images à chaque clic (pense à commenter ton code pour l'exo 6)
const image = document.querySelector("#image")
if (image.src.includes("img/wit-js.jpg")) {
        image.src = "img/dom.jpg";
        image.alt = "Première image"
    } else if (image.src.includes = "img/dom.jpg") {
        image.src = "img/wit-js.jpg"
        image.alt = "Deuxieme image"
    }
});