let scoreJoueur = 0;
let scoreOrdinateur = 0;
let numeroManche = 0;

const choix = ["pierre", "feuille", "ciseaux"];

function jouer(choixJoueur) {
    const indice = Math.floor(Math.random() * 3);
    const choixOrdinateur = choix[indice];
    let resultat;

    if (choixJoueur === choixOrdinateur) {
        resultat = "Égalité !";
    } else if (
        (choixJoueur === "pierre" && choixOrdinateur === "ciseaux") ||
        (choixJoueur === "feuille" && choixOrdinateur === "pierre") ||
        (choixJoueur === "ciseaux" && choixOrdinateur === "feuille")
    ) {
        resultat = "Vous avez gagné !";
        scoreJoueur++;
    } else {
        resultat = "Vous avez perdu !";
        scoreOrdinateur++;
    }

    document.getElementById("playerChoice").textContent = choixJoueur;
    document.getElementById("computerChoice").textContent = choixOrdinateur;
    document.getElementById("gameResult").textContent = resultat;
    document.getElementById("playerScore").textContent = scoreJoueur;
    document.getElementById("computerScore").textContent = scoreOrdinateur;

    numeroManche++;

    if (numeroManche === 1) {
        document.getElementById("history").textContent = "";
    }

    document.getElementById("history").innerHTML +=
        "Manche " + numeroManche + " : " + choixJoueur +
        " contre " + choixOrdinateur + " — " + resultat + "\n";

    if (scoreJoueur === 5 || scoreOrdinateur === 5) {
        if (scoreJoueur === 5) {
            document.getElementById("messageFinal").textContent =
                "Vous avez gagné la partie !";
        } else {
            document.getElementById("messageFinal").textContent =
                "L’ordinateur a gagné la partie !";
        }

        document.getElementById("rockButton").disabled = true;
        document.getElementById("paperButton").disabled = true;
        document.getElementById("scissorsButton").disabled = true;
    }
}

function reinitialiser() {
    scoreJoueur = 0;
    scoreOrdinateur = 0;
    numeroManche = 0;

    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("playerChoice").textContent = "—";
    document.getElementById("computerChoice").textContent = "—";
    document.getElementById("gameResult").textContent = "À vous de jouer !";
    document.getElementById("messageFinal").textContent = "";
    document.getElementById("history").textContent = "Aucune manche jouée.";

    document.getElementById("rockButton").disabled = false;
    document.getElementById("paperButton").disabled = false;
    document.getElementById("scissorsButton").disabled = false;
}
