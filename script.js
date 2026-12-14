const cautare = document.getElementById("cautare");
const butoane = document.querySelectorAll(".filtru");
let categorieAleasa = "toate";

function filtreaza() {
  const text = cautare.value.trim().toLowerCase();
  let gasite = 0;

  document.querySelectorAll(".categorie").forEach(function (categorie) {
    const potrivita = categorieAleasa === "toate" || categorie.dataset.categorie === categorieAleasa;
    let vizibile = 0;

    categorie.querySelectorAll(".produs").forEach(function (produs) {
      const nume = produs.querySelector(".card-title").textContent.toLowerCase();
      const arata = potrivita && nume.includes(text);
      produs.classList.toggle("d-none", !arata);
      if (arata) vizibile++;
    });

    // ascunde și titlul categoriei dacă nu are produse
    categorie.classList.toggle("d-none", vizibile === 0);
    gasite += vizibile;
  });

  document.getElementById("nimic").classList.toggle("d-none", gasite > 0);
}

function alegeCategorie(nume) {
  categorieAleasa = nume;
  butoane.forEach(function (buton) {
    const activ = buton.dataset.categorie === nume;
    buton.classList.toggle("btn-cafea", activ);
    buton.classList.toggle("active", activ);
    buton.classList.toggle("btn-outline-secondary", !activ);
  });
  filtreaza();
}

cautare.addEventListener("input", filtreaza);

butoane.forEach(function (buton) {
  buton.addEventListener("click", function () {
    alegeCategorie(buton.dataset.categorie);
  });
});

document.getElementById("sterge").addEventListener("click", function () {
  cautare.value = "";
  alegeCategorie("toate");
});