// ------- FONCTIONS

function onClickItem(event)
{
    /*
     * event.currentTarget représente la balise qui a déclenché l'évènement
     * sur lequel on a installé le gestionnaire d'évènement de clic.
     */

    // 1- Récupération du fichier (le <li>) qui a déclenché l'évènement.
    const listItem = event.currentTarget;
    // 2- Activation ou désactivation de la classe CSS de sélection.
    listItem.classList.toggle("file-list")
    // 3- Recherche de tous les éléments sélectionnés.
    const elements = document.querySelectorAll(".file-list")
    // 4- Mise à jour du message indiquant le nombre de fichiers sélectionnés.
    let nb = elements.length;
    let messageElement = document.getElementsByClassName("file-list")

    if (messageElement) {
        messageElement.textContent = `${count} fichier(s) sélectionné(s)`;
    }
    
}


// ------- CODE PRINCIPAL -------

// 1- Recherche de tous les <li> de la liste de fichiers.
onClickItem();
// 2- Recherche du paragraphe <p> affichant le nombre d'éléments sélectionnés.

// 3- Boucle sur la liste de fichiers pour installer un gestionnaire d'évènement de clic (fonction onClickItem).