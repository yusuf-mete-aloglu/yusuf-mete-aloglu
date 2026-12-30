const profilePhoto = document.querySelector(".profile-photo");
profilePhoto.addEventListener("contextmenu", event => event.preventDefault());
profilePhoto.addEventListener("dragstart", event => event.preventDefault());

const list = document.querySelector(".link-list");
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  list.classList.add("reveal-pending");
  Promise.race([
    document.fonts.ready,
    new Promise(resolve => setTimeout(resolve, 180)),
  ]).then(revealLinkBubbles);
}

function revealLinkBubbles() {
  list.classList.remove("reveal-pending");
  if (list.matches(":focus-within")) return;

  const cards = Array.from(list.children);
  const photo = document.querySelector(".profile-photo").getBoundingClientRect();
  const originX = photo.left + photo.width / 2;
  const originY = photo.top + photo.height / 2;
  const icons = cards.map(card => card.querySelector(".link-icon").getBoundingClientRect());
  cards.forEach((card, index) => {
    const icon = icons[index];
    card.style.setProperty("--bubble-start-x", `${originX - icon.left - icon.width / 2}px`);
    card.style.setProperty("--bubble-start-y", `${originY - icon.top - icon.height / 2}px`);
    card.style.setProperty("--bubble-delay", `${index * 48}ms`);
  });
  const lastCard = cards[cards.length - 1];
  lastCard.addEventListener("animationend", event => {
    if (event.animationName === "bubble-drop") list.classList.remove("reveal-on-load");
  });
  list.addEventListener("focusin", () => list.classList.remove("reveal-on-load"), { once: true });
  list.classList.add("reveal-on-load");
}
