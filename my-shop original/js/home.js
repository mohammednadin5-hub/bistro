document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0,
    4).map(productCard).join("");
  const cats = document.getElementById("category-grid");
  const categoryImages = {
    Attieke: "../images/attieke-supreme.jpeg",
    Banku: "../images/king's-choice.jpeg",
    Extras: "../images/full-tilapia.jpeg",
  };
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const imageStyle = categoryImages[cat]
      ? `; --category-image: url(&quot;${categoryImages[cat]}&quot;)`
      : "";
    return `
<a class="category" href="shop.html?
category=${encodeURIComponent(cat)}" style="--h:${sample.hue}${imageStyle}">
<span class="category-name">${cat}</span>
<span class="category-count">${count} items</span>
</a>`;
  }).join("");
});