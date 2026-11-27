// On récupère le bouton et la zone de message grâce à leur id
const boutonContact = document.getElementById("contact");
const message = document.getElementById("message");

// État : le contact est-il affiché ?
let contactVisible = false;

// ----- Mode sombre (TP3) -----
const boutonTheme = document.getElementById("theme");

// Applique le thème : ajoute ou retire la classe "sombre" sur <body>
function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  boutonTheme.textContent = sombre ? "☀️ Mode clair" : "🌙 Mode sombre";
  boutonTheme.setAttribute("aria-pressed", sombre);
}

// Au chargement : on reprend le choix enregistré (s'il existe)
let themeSombre = false;
try {
  themeSombre = localStorage.getItem("theme") === "sombre";
} catch (e) {
  // Stockage indisponible : on reste en mode clair
}
appliquerTheme(themeSombre);

// Au clic : on inverse le thème et on mémorise le choix
boutonTheme.addEventListener("click", () => {
  themeSombre = !themeSombre;
  appliquerTheme(themeSombre);
  try {
    localStorage.setItem("theme", themeSombre ? "sombre" : "clair");
  } catch (e) {
    // Pas grave si on ne peut pas mémoriser
  }
});

// ----- Contact -----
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
