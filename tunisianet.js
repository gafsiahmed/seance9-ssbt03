let contentContainer = document.getElementsByClassName("content")[0];

let products = [
  {
    productName:
      "PC Portable Gamer Lenovo LOQ 15IAX9E / i5-12450HX / RTX 2050 4G / 16 Go DDR5 / 512 Go SSD / Gris Avec Antivirus Bitdefender Internet Security / 1 Poste / 1 an",
    prouctDesc: `
        Écran 15.6" Full HD (1920 x 1080), IPS antireflet, 144 Hz - Processeur Intel Core i5-12450HX 12e génération, (jusqu'à 4.4 GHz, 12 Mo de mémoire cache) - Mémoire 16 Go DDR5 - Disque SSD NVMe 512 Go - Carte graphique NVIDIA GeForce RTX 2050, 4 Go de mémoire GDDR6 dédiée - Lecteur de cartes 3 en 1 - 2x Haut-parleurs stéréo 2W, optimisés avec Nahimic Audio - Caméra HD 720p avec obturateur de confidentialité - Ethernet (RJ-45) - Wi-Fi 6 - Bluetooth 5.2 - 2x USB-A 3.2 - 1x USB-C 3.2 - 1x HDMI 2.1 - 1x prise combinée casque/microphone (3,5 mm) - Couleur Gris Luna - FreeDos - Garantie 2 ans
        Avec Souris RVB Lenovo LOQ M100 Avec Antivirus Bitdefender Internet Security (191117) / 1 Poste / 1 an
        `,
    productPrice: "2 049,000 DT",
  },
  {
    productName:
      "Pc Portable Asus VivoBook 15 X1502VA / i7 13è Gén / 12 Go / Win11 / Silver",
    prouctDesc: `
        Ecran 15.6" LED Full HD - Processeur Intel Core i7-13700H Up to 5 GHz, 24 Mo de mémoire cache - Mémoire 12 Go - Disque SSD 512 Go M.2 NVMe - Carte graphique Intel Iris Xe -  WiFi - Bluetooth - HDMI - 1x USB 3.2 Type C - USB 3.2 - 1x HDMI - 1x Prise Jack 3.5 mm - Windows 11 - Couleur Silver - Garantie 1 an
        `,
    productPrice: "2 079,000 DT",
  },
  {
    productName: `
Pc Portable Gamer MSI Thin 15 B13U / i5-13420H / RTX 2050 4G / 8 Go / 512 Go SSD / Windows 11 Pro / Gris Cosmos Sac à dos MSI Offert Avec Antivirus Bitdefender Internet Security / 1 Poste / 1 an`,
    prouctDesc: `
        [B13UCX-2607XFR-W11P]
Écran 15.6" Full HD (1920 x 1080), IPS, 144 Hz - Processeur Intel Core i5-13420H 13e génération, (jusqu’à 4.6 GHz, 12 Mo de mémoire cache) - Mémoire 8 Go DDR4 - Disque SSD NVMe M.2 512 Go - Carte graphique NVIDIA GeForce RTX 2050, 4 Go de mémoire GDDR6 dédiée - Clavier rétroéclairé simple - Webcam HD 720p - 2x haut-parleurs audio 2 W compatibles Hi-Res Audio, traitement audio DTS - 1x entrée micro, 1x sortie casque - 3x USB 3.2 - 1x USB-C 3.2 - 1x HDMI - Gigabit Ethernet - Wi-Fi 6E - Bluetooth 5.3 - Windows 11 Pro - Couleur Gris Cosmos - Garantie 1 an + Sac à dos MSI G34 Offert Avec Antivirus Bitdefender Internet Security (191117) / 1 Poste / 1 an
        `,
    productPrice: "2 249,000 DT",
  },
    {
    productName: `
Pc Portable Gamer MSI Thin 15 B13U / i5-13420H / RTX 2050 4G / 8 Go / 512 Go SSD / Windows 11 Pro / Gris Cosmos Sac à dos MSI Offert Avec Antivirus Bitdefender Internet Security / 1 Poste / 1 an`,
    prouctDesc: `
        [B13UCX-2607XFR-W11P]
Écran 15.6" Full HD (1920 x 1080), IPS, 144 Hz - Processeur Intel Core i5-13420H 13e génération, (jusqu’à 4.6 GHz, 12 Mo de mémoire cache) - Mémoire 8 Go DDR4 - Disque SSD NVMe M.2 512 Go - Carte graphique NVIDIA GeForce RTX 2050, 4 Go de mémoire GDDR6 dédiée - Clavier rétroéclairé simple - Webcam HD 720p - 2x haut-parleurs audio 2 W compatibles Hi-Res Audio, traitement audio DTS - 1x entrée micro, 1x sortie casque - 3x USB 3.2 - 1x USB-C 3.2 - 1x HDMI - Gigabit Ethernet - Wi-Fi 6E - Bluetooth 5.3 - Windows 11 Pro - Couleur Gris Cosmos - Garantie 1 an + Sac à dos MSI G34 Offert Avec Antivirus Bitdefender Internet Security (191117) / 1 Poste / 1 an
        `,
    productPrice: "2 249,000 DT",
  },

    {
    productName: `
Pc Portable Gamer MSI Thin 15 B13U / i5-13420H / RTX 2050 4G / 8 Go / 512 Go SSD / Windows 11 Pro / Gris Cosmos Sac à dos MSI Offert Avec Antivirus Bitdefender Internet Security / 1 Poste / 1 an`,
    prouctDesc: `
        [B13UCX-2607XFR-W11P]
Écran 15.6" Full HD (1920 x 1080), IPS, 144 Hz - Processeur Intel Core i5-13420H 13e génération, (jusqu’à 4.6 GHz, 12 Mo de mémoire cache) - Mémoire 8 Go DDR4 - Disque SSD NVMe M.2 512 Go - Carte graphique NVIDIA GeForce RTX 2050, 4 Go de mémoire GDDR6 dédiée - Clavier rétroéclairé simple - Webcam HD 720p - 2x haut-parleurs audio 2 W compatibles Hi-Res Audio, traitement audio DTS - 1x entrée micro, 1x sortie casque - 3x USB 3.2 - 1x USB-C 3.2 - 1x HDMI - Gigabit Ethernet - Wi-Fi 6E - Bluetooth 5.3 - Windows 11 Pro - Couleur Gris Cosmos - Garantie 1 an + Sac à dos MSI G34 Offert Avec Antivirus Bitdefender Internet Security (191117) / 1 Poste / 1 an
        `,
    productPrice: "2 249,000 DT",
  },
  {
    productName : "Pc jdid b 10mlyen",
    prouctDesc : "A9wa pc mawjoud fel gaming",
    productPrice: "10 000,000 DT"
  }
];




for (let i = 0; i < products.length; i++) {

  let productCard = document.createElement("div");
  let productName = document.createElement("h3");
  let productDescription = document.createElement("p");
  let productPrice = document.createElement("p");

  productName.textContent = products[i].productName;
  productDescription.textContent = products[i].prouctDesc;
  productPrice.textContent = products[i].productPrice;

  productCard.appendChild(productName);
  productCard.appendChild(productDescription);
  productCard.appendChild(productPrice);

  productCard.classList.add("product");

  contentContainer.appendChild(productCard);
}
