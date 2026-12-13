// Configuration de l'application (projet Firebase "boutique-niger").
// adminPhone : le numéro qui ouvre l'espace administrateur.
window.BQ_CONFIG = {
  appName: "Boutiques du Quartier",
  adminPhone: "+22796789388",
  // Premium : limites, numéro Amana pour recevoir les paiements, durées et prix en F CFA.
  premium: {
    freeLimit: 12,
    maxLimit: 50,
    payPhone: "+22796789388",
    plans: [
      { label: "1 mois", days: 30, price: 3000 },
      { label: "3 mois", days: 90, price: 8000 },
      { label: "12 mois", days: 365, price: 30000 }
    ]
  },
  firebase: {
    apiKey: "AIzaSyCITWhqLRpG6-eGQz8IsNxkkvaL7UFH7b0",
    authDomain: "boutique-niger.firebaseapp.com",
    projectId: "boutique-niger",
    storageBucket: "boutique-niger.firebasestorage.app",
    messagingSenderId: "708181383955",
    appId: "1:708181383955:web:9e28144fae47e03cac58e6"
  }
};
