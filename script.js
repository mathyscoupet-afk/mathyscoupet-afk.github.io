// On récupère le bouton et la zone de message grâce à leur id
const boutonContact = document.getElementById("contact");
const message = document.getElementById("message");

// État : le contact est-il affiché ?
let contactVisible = false;

// Au clic, on affiche ou on masque le message de contact
boutonContact.addEventListener("click", () => {
  contactVisible = !contactVisible;

  if (contactVisible) {
    message.textContent = "Contactez-moi via mon adresse e-mail étudiante ou sur LinkedIn (à compléter).";
    boutonContact.textContent = "Masquer le contact";
  } else {
    message.textContent = "";
    boutonContact.textContent = "Afficher le contact";
  }
});
