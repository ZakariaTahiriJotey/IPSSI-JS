/**** Exercice 1 ****/ 

// 1 - Crée un tableau nommé fruits contenant les éléments suivants : 'pomme', 'banane', 'orange'.

// 2 - Affiche le premier et le dernier élément du tableau dans la console.

// 3 - Remplace 'banane' par 'kiwi'.

// 4 - Ajoute 'fraise' à la fin du tableau.

// 5 - Affiche le tableau complet.

const fruits = ["pomme", "banane", "orange"]
console.log(fruits[0], fruits[fruits.length -1]);
fruits.splice(1, 1, "kiwi")
fruits.push("fraise")
console.log(fruits);


/**** Exercice 2 ****/ 

// 1 - Crée un tableau vide nommé nombres.

// 2 - À l’aide d’une boucle for, ajoute les nombres de 1 à 5 dans ce tableau.

// 3 - Avec une boucle while, affiche ensuite chaque valeur du tableau dans la console.

const nb = [];
for (i=1; i<=5; i++) {
    nb.push(i)
}

i = i - 6

while (i < 5) {
    console.log(nb[i]);
    i += 1
}

/**** Exercice 3 ****/ 

// À partir du tableau suivant :

const animaux = ['chat', 'chien', 'lapin'];

// Utilise la méthode forEach() pour afficher chaque animal dans la console précédé du texte : "Animal : ".

animaux.forEach(animaux => {
  console.log("Animal : " + animaux);
});


/**** Exercice 4 ****/ 

// 1 - Crée un tableau nombres = [1, 2, 3, 4, 5].

// 2 - Utilise la méthode map() pour créer un nouveau tableau contenant le double de chaque nombre.

// 3 - Affiche le tableau original et le nouveau tableau.

const nb2 = [1,2,3,4,5]
const double = nb2.map(n => n*2)
console.log(nb2);
console.log(double);


/**** Exercice 5 ****/ 

// À partir du tableau suivant :

const nombres = [5, 12, 8, 130, 44];

// 1 - Crée un nouveau tableau contenant uniquement les valeurs supérieures ou égales à 10 à l’aide de filter().

// 2 - Affiche le résultat.

const diff = nombres.filter((nombres => nombres >= 10));
console.log(diff);

/**** Exercice 6 ****/ 

// À partir du tableau :

const nombres2 = [10, 20, 30, 40];

// 1 - Utilise reduce() pour calculer la somme totale des valeurs du tableau.

// 2 - Affiche le résultat.

const sum = nombres2.reduce((total, value) => total + value, 0)
console.log(sum);

/**** Exercice 7 - Bonus ****/ 

// À partir du tableau suivant :

const notes = [12, 8, 15, 17, 10];

// 1 - Utilise map() pour ajouter 1 point à chaque note (sans modifier le tableau d’origine).

// 2 - Utilise filter() pour garder uniquement les notes supérieures ou égales à 10.

// 3 - Utilise reduce() pour calculer la moyenne des notes obtenues.

// 4 - Affiche les résultats à chaque étape.

const notesPlus1 = notes.map(n => n+1)
console.log(notesPlus1);
const notes2 = notesPlus1.filter((notesPlus1 => notesPlus1 >= 10));
console.log(notes2);
const notes3 = notes2.reduce((accumulateur, valeurCourante) => accumulateur + valeurCourante, 0) / notes2.length;
console.log(notes3);
