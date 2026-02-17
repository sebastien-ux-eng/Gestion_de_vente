// ===============================
// INITIALISATION DES DONNÉES
// ===============================

let produits = JSON.parse(localStorage.getItem("produits")) || {
    1: { nom: "Pain", prix: 500, stock: 20 },
    2: { nom: "Lait", prix: 1500, stock: 15 },
    3: { nom: "Sucre", prix: 800, stock: 30 },
    4: { nom: "Savon", prix: 1200, stock: 10 }
};

let ventes = JSON.parse(localStorage.getItem("ventes")) || [];

// ===============================
// SAUVEGARDE LOCALSTORAGE
// ===============================

function sauvegarder() {
    localStorage.setItem("produits", JSON.stringify(produits));
    localStorage.setItem("ventes", JSON.stringify(ventes));
}

// ===============================
// AFFICHER PRODUITS
// ===============================

function afficherProduits() {
    let table = document.querySelector("#produitsTable tbody");
    table.innerHTML = "";

    for (let id in produits) {
        table.innerHTML += `
            <tr>
                <td>${id}</td>
                <td>${produits[id].nom}</td>
                <td>${produits[id].prix}</td>
                <td>${produits[id].stock}</td>
            </tr>
        `;
    }
}

// ===============================
// FAIRE UNE VENTE
// ===============================

function vendre() {
    let id = document.getElementById("produitId").value;
    let quantite = parseInt(document.getElementById("quantite").value);
    let message = document.getElementById("message");

    if (!produits[id]) {
        message.innerHTML = "❌ Produit inexistant.";
        return;
    }

    if (quantite <= 0 || isNaN(quantite)) {
        message.innerHTML = "❌ Quantité invalide.";
        return;
    }

    if (quantite > produits[id].stock) {
        message.innerHTML = "❌ Stock insuffisant.";
        return;
    }

    let total = quantite * produits[id].prix;
    produits[id].stock -= quantite;

    let vente = {
        produit: produits[id].nom,
        quantite: quantite,
        total: total,
        date: new Date().toLocaleString()
    };

    ventes.push(vente);

    sauvegarder();
    afficherProduits();
    afficherVentes();
    afficherChiffreAffaire();

    message.innerHTML = `✔ Vente réussie ! Total: ${total} FC`;

    genererRecu(vente);
}

// ===============================
// AFFICHER HISTORIQUE
// ===============================

function afficherVentes() {
    let liste = document.getElementById("ventesList");
    liste.innerHTML = "";

    ventes.forEach((vente, index) => {
        liste.innerHTML += `
            <li>
                ${index + 1}. ${vente.produit} x${vente.quantite}
                = ${vente.total} FC
                (${vente.date})
            </li>
        `;
    });
}

// ===============================
// CALCUL CHIFFRE D'AFFAIRES
// ===============================

function afficherChiffreAffaire() {
    let totalCA = ventes.reduce((acc, vente) => acc + vente.total, 0);
    document.getElementById("chiffreAffaire").innerHTML =
        "💵 Chiffre d'affaires total : " + totalCA + " FC";
}

// ===============================
// GENERER RECU
// ===============================

function genererRecu(vente) {

    let contenu = `
        <html>
        <head>
            <title>Reçu</title>
            <style>
                body { font-family: Arial; padding: 20px; }
                h2 { text-align: center; }
            </style>
        </head>
        <body>
            <h2>🧾 REÇU DE VENTE</h2>
            <p><strong>Date :</strong> ${vente.date}</p>
            <p><strong>Produit :</strong> ${vente.produit}</p>
            <p><strong>Quantité :</strong> ${vente.quantite}</p>
            <p><strong>Total :</strong> ${vente.total} FC</p>
            <hr>
            <p>Merci pour votre achat 🙏</p>
        </body>
        </html>
    `;

    let fenetre = window.open("", "", "width=400,height=600");
    fenetre.document.write(contenu);
    fenetre.document.close();
    fenetre.print();
}

// ===============================
// INITIALISATION
// ===============================

afficherProduits();
afficherVentes();
afficherChiffreAffaire();
// ===============================
// AUTHENTIFICATION ADMIN
// ===============================

let adminUser = "admin";
let adminPass = "1234";

function ouvrirLogin() {
    document.getElementById("loginBox").style.display = "block";
}

function connexion() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let message = document.getElementById("loginMessage");

    if (user === adminUser && pass === adminPass) {
        localStorage.setItem("adminConnecte", "true");

        document.getElementById("adminPanel").style.display = "block";
        document.getElementById("logoutBtn").style.display = "inline";
        document.getElementById("loginBox").style.display = "none";

        message.innerHTML = "";
        alert("Connexion réussie ✅");
    } else {
        message.innerHTML = "❌ Identifiants incorrects";
    }
}

function verifierConnexion() {
    if (localStorage.getItem("adminConnecte") === "true") {
        document.getElementById("adminPanel").style.display = "block";
        document.getElementById("logoutBtn").style.display = "inline";
    }
}

function deconnexion() {
    localStorage.removeItem("adminConnecte");
    document.getElementById("adminPanel").style.display = "none";
    document.getElementById("logoutBtn").style.display = "none";
    alert("Déconnecté 🚪");
}
// ===============================
// AJOUTER PRODUIT
// ===============================

function ajouterProduit() {

    if (localStorage.getItem("adminConnecte") !== "true") {
        alert("Accès refusé ❌");
        return;
    }

    let nom = document.getElementById("newNom").value;
    let prix = parseInt(document.getElementById("newPrix").value);
    let stock = parseInt(document.getElementById("newStock").value);

    if (!nom || prix <= 0 || stock < 0) {
        alert("Données invalides ❌");
        return;
    }

    let nouvelId = Object.keys(produits).length + 1;

    produits[nouvelId] = {
        nom: nom,
        prix: prix,
        stock: stock
    };

    sauvegarder();
    afficherProduits();

    alert("Produit ajouté avec succès ✅");

    document.getElementById("newNom").value = "";
    document.getElementById("newPrix").value = "";
    document.getElementById("newStock").value = "";
}
verifierConnexion();