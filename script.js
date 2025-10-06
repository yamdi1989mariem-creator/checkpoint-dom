// Sélectionner tous les produits
const products = document.querySelectorAll(".card-body");

// Sélectionner le total global
const totalElement = document.querySelector(".total");

// Fonction pour mettre à jour le total du panier
function updateTotal() {
  let total = 0;

  products.forEach((product) => {
    const unitPrice = parseFloat(product.querySelector(".unit-price").textContent);
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  totalElement.textContent = total + " $";
}

// Parcourir chaque produit pour y attacher les événements
products.forEach((product) => {
  // Sélectionner les éléments de chaque carte
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const quantitySpan = product.querySelector(".quantity");
  const deleteBtn = product.querySelector(".fa-trash-alt");
  const likeBtn = product.querySelector(".fa-heart");

  // --- Bouton Plus ---
  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    updateTotal();
  });

  // --- Bouton Moins ---
  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
      updateTotal();
    }
  });

  // --- Bouton Supprimer ---
  deleteBtn.addEventListener("click", () => {
    product.remove();
    updateTotal();
  });

  // --- Bouton Like (coeur) ---
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
    // Optionnel : change la couleur du cœur
    if (likeBtn.classList.contains("liked")) {
      likeBtn.style.color = "red";
    } else {
      likeBtn.style.color = "black";
    }
  });
});
