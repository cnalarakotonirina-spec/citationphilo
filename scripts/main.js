// main.js
const citationContainer = document.getElementById("citation-container");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const option = document.getElementById("choix-liste");
const subCategories = document.getElementById("choix-subCat");

let citationsData;
let categoryValue = 0; // catégorie sélectionnée par défaut
let citationIndex = 0; // index de la citation actuelle


// Fonction principale pour charger les citations depuis le JSON
async function loadCitations() {
  try {
    const response = await fetch("./asset/citations.json");
    citationsData = await response.json();

    // Génération de la liste des catégories
    generateCategoryList();

    // Affiche la première catégorie par défaut
    afficheSubCategories(categoryValue);

    // Écouteur sur le changement de catégorie
    option.addEventListener("change", () => {
      categoryValue = option.value;
      afficheSubCategories(categoryValue);
    });

    // Écouteur sur le changement de sous-catégorie
    subCategories.addEventListener("change", () => {
      const subCategoryValue = subCategories.value;
      afficheCitation(categoryValue, subCategoryValue);
    });
  } catch (error) {
    console.error("Il y a une erreur :", error);
  }
}

// Génère les options de la liste des catégories
function generateCategoryList() {
  option.innerHTML = ""; // vide la liste avant de remplir
  citationsData.categories.forEach((cat, index) => {
    const opt = document.createElement("option");
    opt.value = index;
    opt.textContent = cat.title;
    option.appendChild(opt);
  });
}

// Affiche les sous-catégories pour une catégorie donnée
function afficheSubCategories(catIndex) {
  const subCats = citationsData.categories[catIndex].subCategories;

  subCategories.innerHTML = ""; // vide avant d’ajouter
  subCats.forEach((subCat, index) => {
    const opt = document.createElement("option");
    opt.value = index;
    opt.textContent = subCat.title;
    subCategories.appendChild(opt);
  });

  // Affiche la première citation de la sous-catégorie par défaut
  afficheCitation(catIndex, 0);
}

// Affiche la citation correspondant à la catégorie et sous-catégorie
function afficheCitation(catIndex, subCatIndex, citationIndex = 0) {
  const UNECITATION =
    citationsData.categories[catIndex].subCategories[subCatIndex];
  const texte = UNECITATION.citations[citationIndex].french;
  const texteMG = UNECITATION.citations[citationIndex].malagasy;
  const author = UNECITATION.citations[citationIndex].author;
  // Nettoie le container avant d’ajouter la nouvelle citation
  citationContainer.innerHTML = "";

  const tcitation = document.createElement("blockquote");
  tcitation.setAttribute("id", "citation");
  tcitation.textContent = texte;
  citationContainer.appendChild(tcitation);

  const tcitationMG = document.createElement("blockquote");
  tcitationMG.setAttribute("id", "citation");
  tcitationMG.textContent = texteMG;
  citationContainer.appendChild(tcitationMG);

  const tauthor = document.createElement("p");
  tauthor.setAttribute("id", "auteur");
  tauthor.textContent = author;
  citationContainer.appendChild(tauthor);
}

// Lancement du chargement des citations
loadCitations();
// Écouteur pour le bouton de nouvelle citation
prev.addEventListener("click", () => {
  if (citationIndex <= 0) {
    prev.disabled = true;
    return;
  } else {
    citationIndex--;
    next.disabled = false;
  }
  
  afficheCitation(categoryValue, subCategories.value, citationIndex);
});
next.addEventListener("click", () => {
  let maxIndex = citationsData.categories[categoryValue].subCategories[subCategories.value].citations.length - 1;
  if (citationIndex >= maxIndex) {
    next.disabled = true;
    return;
  } else {
  citationIndex++;
  prev.disabled = false;
  }
  afficheCitation(categoryValue, subCategories.value, citationIndex);
});
