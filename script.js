const filter = document.getElementById("filter");
const cards = document.querySelectorAll(".card");

filter.addEventListener("change", () => {
  const value = filter.value;

  cards.forEach(card => {
    const category = card.dataset.category;

    if (value === "all" || value === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
