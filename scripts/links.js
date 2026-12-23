const profilePhoto = document.querySelector(".profile-photo");
profilePhoto.addEventListener("contextmenu", event => event.preventDefault());
profilePhoto.addEventListener("dragstart", event => event.preventDefault());

const linkUrls = {
  linkedin: "https://www.linkedin.com/in/yusuf-mete-alo%C4%9Flu-097868444/",
  instagram: "https://www.instagram.com/yusuf.mt_/?hl=en",
  cal: "https://cal.com/yusuf-mete-aloglu-wzncqm/30-dakika?overlayCalendar=true",
};

for (const [id, url] of Object.entries(linkUrls)) {
  if (!URL.canParse(url) || new URL(url).protocol !== "https:") continue;

  const button = document.getElementById(id);
  const address = new URL(url);
  const link = document.createElement("a");
  link.className = button.className;
  link.append(...button.children);
  const path = address.pathname.replace(/^\/|\/$/g, "");
  let label = decodeURI(path) || address.hostname;
  if (id === "linkedin") label = label.replace(/-\d+$/, "");
  if (id === "instagram" && path) label = `@${label}`;
  if (id !== "cal") link.querySelector(".link-detail").textContent = label;
  link.href = address.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  button.replaceWith(link);
}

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
  const lastCard = cards.at(-1);
  lastCard.addEventListener("animationend", event => {
    if (event.animationName === "bubble-drop") list.classList.remove("reveal-on-load");
  });
  list.addEventListener("focusin", () => list.classList.remove("reveal-on-load"), { once: true });
  list.classList.add("reveal-on-load");
}
