// Yer tutucuları kendi tam HTTPS adreslerinle değiştir.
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
  if (id === "cal") label = "Randevu al";
  link.querySelector(".link-detail").textContent = label;
  link.href = address.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  button.replaceWith(link);
}

const list = document.querySelector(".link-list");
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const cards = Array.from(list.children);
  const top = cards[0].offsetTop;
  const offsets = cards.map((card, index) => top - card.offsetTop + index * 4);
  cards.forEach((card, index) => {
    card.style.setProperty("--stack-offset", `${offsets[index]}px`);
    card.style.setProperty("--spread-delay", `${(cards.length - index - 1) * 22}ms`);
  });
  list.classList.add("spread-on-load");
}
