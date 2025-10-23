//Brief Fin SAS : Gestion d’une Bibliothèque :

const prompt = require("prompt-sync")();

let livres = [
  {
    id_livre: 1,
    titre: "L'Alchimiste",
    auteur: "Paulo Coelho",
    annee: 1988,
    disponible: true,
  },
  {
    id_livre: 2,
    titre: "La Peste",
    auteur: "Albert Camus",
    annee: 1947,
    disponible: true,
  },
  {
    id_livre: 3,
    titre: "Harry Potter à l'école des sorciers",
    auteur: "J.K. Rowling",
    annee: 1997,
    disponible: false,
  },
  {
    id_livre: 4,
    titre: "Le Comte de Monte-Cristo",
    auteur: "Alexandre Dumas",
    annee: 1844,
    disponible: true,
  },
  {
    id_livre: 5,
    titre: "Le Seigneur des Anneaux",
    auteur: "J.R.R. Tolkien",
    annee: 1954,
    disponible: true,
  },
];

let abonnes = [
  { id: 1, nom: "Bennani", prenom: "Sami", email: "sami.bennani@mail.com" },
  { id: 2, nom: "Lemrani", prenom: "Aya", email: "aya.lemrani@mail.com" },
  {
    id: 3,
    nom: "El Fassi",
    prenom: "Rachid",
    email: "rachid.elfassi@mail.com",
  },
];

let emprunts = [{ abonneId: 2, id_livre: 3, dateEmprunt: "2025-10-15" }];

// gestion liveres :

function afficherlivers(livresD) {
  if (livresD.length >= 1) {
    console.log(`=================< Listes Des Livres :>=================`);

    livresD.map((livre) => {
      console.log(`---------------------------------------------------
     | ID : ${livre.id_livre}.
     | Titre : ${livre.titre}.
     | Auteur : ${livre.auteur}.
     | Annee : ${livre.annee}.                                        
     | Disponibilité : ${livre.disponible == true ? "oui" : "Non"}.
     ---------------------------------------------------------------------`);
    });
  } else {
    console.log(
      `=================< La liste des livres est vide !!! :>=================`
    );
  }
}

function ajouterlivre() {
  let titre = prompt("Entrez le titre du livre : ");
  let auteur = prompt("Entrez le nom de l’auteur : ");
  let annee = prompt("Entrez l’année de publication : ");

  let newLivre = {
    id_livre: livres.length + 1,
    titre: titre,
    auteur: auteur,
    annee: annee,
    disponible: true,
  };

  livres.push(newLivre);
  console.log("Livre ajouté avec succès !");
}

function ajouterLivresPlusieurs() {
  let c = true;

  while (c) {
    ajouterlivre();

    let message = prompt(
      "Voulez-vous ajouter un autre livre ? (1 = Oui / 2 = Non) : "
    );
    if (message == 2) {
      c = false;
    }
  }
}

function trierPartitre() {
  let ordre = prompt("Entrez l’ordre (1 = Croissant / 2 = Décroissant) : ");
  if (ordre == 1) {
    livres.sort((a, b) => a.titre.localeCompare(b.titre));
  } else if (ordre == 2) {
    livres.sort((a, b) => b.titre.localeCompare(a.titre));
  }
  afficherlivers(livres);
}

function trierParAnne() {
  let ordre = prompt("Entrez l’ordre (1 = Croissant / 2 = Décroissant) : ");
  if (ordre == 1) {
    livres.sort((a, b) => a.annee - b.annee);
  } else if (ordre == 2) {
    livres.sort((a, b) => b.annee - a.annee);
  }

  afficherlivers(livres);
}

function livresDisponibles() {
  const livresDispo = livres.filter((l) => l.disponible === true);

  if (livresDispo.length > 0) {
    console.log(`=================< Livres Disponibles : >=================`);
    livresDispo.map((livre) => {
      console.log(`---------------------------------------------------
 | ID : ${livre.id_livre}.
 | Titre : ${livre.titre}.
 | Auteur : ${livre.auteur}.
 | Année : ${livre.annee}.
 ---------------------------------------------------`);
    });
  } else {
    console.log("Aucun livre disponible pour le moment !");
  }
}

function rechercherLivre() {
  let Id = Number(prompt("Entrez l’ID du livre à rechercher : "));
  const res = livres.filter((l) => l.id_livre == Id);
  if (res.length > 0) {
    afficherlivers(res);
  } else console.log(" Aucun livre trouvé avec cet ID.");
}

// gestion d'abonnes :

function ajouterAbonnes() {
  let abnom = prompt("Entrez le nom : ");
  let abprenom = prompt("Entrez le prénom :");
  let abemail = prompt("Entrez l’email  :");

  let newAbonne = {
    id: abonnes.length + 1,
    nom: abnom,
    prenom: abprenom,
    email: abemail,
  };

  abonnes.push(newAbonne);

  console.log("Abonné ajouté avec succès !");
}

function afficherAbonnes(abonnesD) {
  if (abonnesD.length > 0) {
    console.log(`=================< Listes Des Abonnes :>=================`);
    abonnesD.map((a) => {
      console.log(`---------------------------------------------------
     | ID : ${a.id}.
     | Nom : ${a.nom}.
     | Prenom : ${a.prenom}.
     | Email : ${a.email}.
     ---------------------------------------------------------------------`);
    });
  } else {
    console.log(" Aucun abonné trouvé !");
  }
}

function emprunter() {
  let nomA = prompt("Entrez votre nom :");
  let livreTitre = prompt("Entrez le titre du livre à emprunter : ");

  let abonneTrouve = abonnes.find((a) => a.nom == nomA);

  let livreTrouve = livres
    .filter((l) => l.disponible == true)
    .find((l) => l.titre.toLowerCase().includes(livreTitre.toLowerCase()));

  if (!livreTrouve) {
    console.log("Livre non trouvé !");
    return;
  } else if (!abonneTrouve) {
    console.log("Abonné non trouvé !");
    return;
  }
  livreTrouve.disponible = false;
  let newEmprunt = {
    abonneId: abonneTrouve.id,
    id_livre: livreTrouve.id_livre,
    dateEmprunt: new Date().toISOString().split("T")[0],
  };

  emprunts.push(newEmprunt);
  console.log(
    `le livre ${livreTrouve.titre} est emprunter par ${abonneTrouve.nom}`
  );
}

function retourner() {
  let nom = prompt("Entrez votre nom :");
  let titre = prompt("Entez le titre de livre a retourner:");

  let abonne = abonnes.find((a) => a.nom == nom);

  let emprunt = emprunts.find((e) => e.abonneId == abonne.id);

  if (!emprunt) {
    console.log("vous n'avez aucun emprunt en cours ! ");
    return;
  }
  livres.find((l) => l.titre == titre).disponible = true;
  emprunts.splice(emprunt, 1);
  console.log("le livre :" + titre + " a été retourné avec succès.");
}

function livresParAbonne() {
  let nom = prompt("Entrez le nom de l’abonné  :");
  let abonneId = null;

  for (let i = 0; i < abonnes.length; i++) {
    if (abonnes[i].nom.toLowerCase() == nom.toLowerCase()) {
      abonneId = abonnes[i].id;
      break;
    }
  }

  if (abonneId === null) {
    console.log("Abonné introuvable !");
    return;
  }

  for (let i = 0; i < livres.length; i++) {
    for (let k = 0; k < emprunts.length; k++) {
      if (
        emprunts[k].abonneId === abonneId &&
        emprunts[k].id_livre === livres[i].id_livre
      ) {
        console.log(`=> ${livres[i].titre}`);
      }
    }
  }
}

function Menu() {
  let actif = true;
  while (actif) {
    console.log(`
===== MENU De L'utilisation : =====
1. Ajouter un livre
2. Ajouter plusieurs livres
3. Afficher tous les livres
4. Trier les livres par titre
5. Trier les livres par année
6. Afficher les livres disponibles
7. Rechercher un livre par ID
8. Ajouter un abonné
9. Afficher les abonnés
10. Enregistrer un emprunt
11. Enregistrer un retour
12. Afficher les livres empruntés par abonné
0. Quitter
===========================`);

    let choix = prompt("Choisissez une option : ");

    switch (choix) {
      case "1":
        ajouterlivre();
        break;
      case "2":
        ajouterLivresPlusieurs();
        break;
      case "3":
        afficherlivers(livres);
        break;
      case "4":
        trierPartitre();
        break;
      case "5":
        trierParAnne();
        break;
      case "6":
        livresDisponibles();
        break;
      case "7":
        rechercherLivre();
        break;
      case "8":
        ajouterAbonnes();
        break;
      case "9":
        afficherAbonnes(abonnes);
        break;
      case "10":
        emprunter();
        break;
      case "11":
        retourner();
        break;
      case "12":
        livresParAbonne();
        break;
      case "0":
        console.log(
          " Merci d’avoir utilisé le système de gestion de bibliothèque !"
        );
        actif = false;
        break;
      default:
        console.log(" Option invalide, veuillez réessayer !");
    }
  }
}
Menu();
