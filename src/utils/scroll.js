// Cards are position: sticky and overlap visually, but in the document flow they
// sit one after another, so a card starts at the sum of the heights before it.
export function scrollToCard(id) {
  const cards = Array.from(document.querySelectorAll(".index-card"));
  const index = cards.findIndex((c) => c.id === id);
  if (index === -1) return;

  let top = 0;
  for (let i = 0; i < index; i++) top += cards[i].offsetHeight;
  window.scrollTo({ top, behavior: "smooth" });
}
