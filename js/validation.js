function verifier(champ, messsage) {
    document.querySelector(`#err-${champ.id}`).textContent = messsage;
    champ.setAttribute("aria-invalid", messsage ? "true" : "false");
    return messsage === "";
}
function emailValide(email) {
    const expression = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expression.test(email);
}
function motDePasseValide(password) {
    const contientChiffre = /\d/.test(password);

    return password.length >= 8 && contientChiffre;
}
const formulaireConnexion = document.querySelector("#connexion");
if (formulaireConnexion) {
    formulaireConnexion.addEventListener("submit", function(e) {
        e.preventDefault();
        const email = document.querySelector("#email");
        const password = document.querySelector("#password");
        let formulaireValide = true;
        let messageEmail = "";
        if (!emailValide(email.value.trim())) {
            messageEmail = "Adresse e-mail invalide";
        }

        if (!verifier(email, messageEmail)) {
            formulaireValide = false;
        }

        let messagePassword = "";

        if (!motDePasseValide(password.value)) {
            messagePassword = "8 caractères minimum, dont un chiffre";
        }

        if (!verifier(password, messagePassword)) {
            formulaireValide = false;
        }

        if (formulaireValide) {
            window.location.href = "dashboard.html";
        }

    });
}

const formulaireInscription = document.querySelector("#inscription");
if (formulaireInscription) {
    formulaireInscription.addEventListener("submit", function(e) {
        e.preventDefault();
        const nom = document.querySelector("#name");
        const email = document.querySelector("#email");
        const password = document.querySelector("#password");
        const confirmation = document.querySelector("#confirmation");
        let formulaireValide = true;
        let messageNom = "";
        if (nom.value.trim().length < 2) {
            messageNom = "Le nom doit contenir au moins 2 caractères";
        }

        if (!verifier(nom, messageNom)) {
            formulaireValide = false;
        }

        let messageEmail = "";

        if (!emailValide(email.value.trim())) {
            messageEmail = "Adresse e-mail invalide";
        }

        if (!verifier(email, messageEmail)) {
            formulaireValide = false;
        }

        let messagePassword = "";

        if (!motDePasseValide(password.value)) {
            messagePassword = "8 caractères minimum, dont un chiffre";
        }

        if (!verifier(password, messagePassword)) {
            formulaireValide = false;
        }

        let messageConfirmation = "";

        if (confirmation.value !== password.value) {
            messageConfirmation = "Les mots de passe ne correspondent pas";
        }

        if (!verifier(confirmation, messageConfirmation)) {
            formulaireValide = false;
        }

        if (formulaireValide) {
            window.location.href = "dashboard.html";
        }

    });
}
