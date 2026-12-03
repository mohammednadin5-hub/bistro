// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
  { id: 1, name: "Attieke Signature", category: "Attieke", price: 100,
    hue: 24, featured: false, description: "Attieke, Tilapia, Veggies, Egg, Small Sauces", image: "images/attieke-signature.jpeg" },
  { id: 2, name: "Attieke Essential", category: "Attieke", price: 120,
    hue: 140, featured: false, description: "Attieke, Tilapia/Chicken, Veggies, Egg, Plantain, Sauce", image: "images/attieke-essential.jpeg" },
  { id: 3, name: "Attieke Supreme", category: "Attieke", price: 150,
    hue: 32, featured: true, description: "Attieke, Tilapia/Chicken/Goat/Cow, Veggies, Egg, Plantain, Avocado, Big Sauce, Mayonnaise, Sausage", image: "images/attieke-supreme.jpeg" },
  { id: 4, name: "Attieke Ultimate", category: "Attieke", price: 200,
    hue: 210, featured: true, description: "Attieke(2), Tilapia/Goat/Cow/Chicken, Veggies, Egg, Plantain, Avocado, Big Sauce, Mayonnaise, Sausages(2)", image: "images/attieke-ultimate.jpeg" },
  { id: 5, name: "Prime Platter", category: "Banku", price: 100,
    hue: 10, featured: false, description: "Banku(2), Tilapia, Veggies, Egg, Small Sauce", image: "images/prime-platter.jpg" },
  { id: 6, name: "Ultra Combo", category: "Banku", price: 120,
    hue: 45, featured: false, description: "Banku(2), Tilapia/Chicken, Veggies, Egg, Plantain, Sauce, Sausage", image: "images/ultra-combo.jpg" },
  { id: 7, name: "King's Choice", category: "Banku", price: 150,
    hue: 38, featured: true, description: "Banku(3), Tilapia/Goat/Cow/Chicken, Veggies, Egg, Plantain, Avocado, Big Sauce, Sausage", image: "images/king's-choice.jpeg" },
  { id: 8, name: "Ultimate", category: "Banku", price: 200,
    hue: 110, featured: false, description: "Banku(4), Tilapia/Goat/Cow/Chicken, Veggies, Egg, Plantain, Avocado, Big Sauce, Sausage(2)", image: "images/ultimate.jpeg" },
  { id: 9, name: "Attieke", category: "Extras", price: 30,
    hue: 330, featured: false, description: "Steamed attieke.", image: "images/attieke.jpg" },
  { id: 10, name: "Full Tilapia", category: "Extras", price: 70,
    hue: 190, featured: true, description: "Well seasoned and garnished tilapia.", image: "images/full-tilapia.jpeg" },
  { id: 11, name: "Drinks", category: "Extras", price: 15,
    hue: 260, featured: false, description: "Coca-Cola, Fanta or Sprite", image: "images/drinks.jpg" },
  { id: 12, name: "Water", category: "Extras", price: 8,
    hue: 90, featured: false, description: "Sparkling Water", image: "images/water.jpg" },
  { id: 13, name: "Sauces", category: "Extras", price: 30,
    hue: 16, featured: false, description: "Green, Red and Black Sauces", image: "images/sauce.jpg" },
  { id: 14, name: "Avocado", category: "Extras", price: 30,
    hue: 50, featured: false, description: "Sliced avocado", image: "images/avocado.jpg" },
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) {
  return "GHC" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" ariahidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
  return `
  <article class="card">
    <div class="card-media">${productMedia(p)}</div>
    <div class="card-body">
      <p class="card-cat">${p.category}</p>
      <h3 class="card-title">${p.name}</h3>
      <p class="card-desc">${p.description}</p>
      <div class="card-foot">
        <span class="price">${formatPrice(p.price)}</span>
        <button class="btn btn-small" data-add="${p.id}">Add to
        cart</button>
      </div>
    </div>
  </article>`;
}