// 1. Sélectionner l'image
const image = document.querySelector("#imagePreparation");

// 2. Sélectionner le paragraphe
const information = document.querySelector("#informationPreparation");

// 3. Détecter le clic sur l'image
image.addEventListener("click", function() {

    // 4. Modifier la classe du paragraphe
   const fresh= information.classList.toggle("information-visible");
   information.classList.toggle("information-cachee",!fresh);


});

// Sélectionner le bouton
const bouton = document.querySelector("#boutonExplication");

// Sélectionner le texte
const explication = document.querySelector("#explicationVideo");

// Détecter le clic
bouton.addEventListener("click", function() {

    explication.classList.toggle("information-visible");

    // Changer le texte du bouton
    if (explication.classList.contains("information-visible")) {
        bouton.textContent = "Masquer les explications";
        explication.classList.remove("information-cachee");
    } else {
        bouton.textContent = "Voir les explications";
        explication.classList.add("information-cachee");
    }

});

const titre = document.querySelector(".titre-etape");
const message = document.querySelector("#messageBienvenue");

titre.addEventListener("click", function () {
    const visible = message.classList.toggle("information-visible");
    message.classList.toggle("information-cachee", !visible);
});

// Sélectionner toutes les images
const images = document.querySelectorAll(".image-pepiniere");

// Sélectionner les éléments de la fenêtre
const fenetre = document.querySelector("#fenetreEtape");
const titreFenetre = document.querySelector("#titreFenetre");
const texteFenetre = document.querySelector("#texteFenetre");
const fermer = document.querySelector("#fermerFenetre");

// Informations des différentes étapes
const informations = {

    preparation: {
        titre: "Préparation de la planche",
        texte: "Nettoyage du terrain, ameublissement du sol et formation de la planche."
    },

    semis: {
        titre: "Semis du piment",
        texte: "Mise en terre des graines de piment dans un substrat adapté."
    },

    germination: {
        titre: "Germination et levée",
        texte: "Les graines germent et donnent naissance aux premières plantules."
    },

    entretien: {
        titre: "Entretien des jeunes plants",
        texte: "Arrosage régulier, désherbage et surveillance de la croissance."
    },

    repiquage: {
        titre: "Endurcissement et repiquage",
        texte: "Préparation des jeunes plants et transplantation au champ."
    }

};

