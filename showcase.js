const modes = [
  [
    "Spider",
    "Choose one to four suits. Build eight runs from King to Ace, each in a single suit, to clear the table.",
  ],
  [
    "Klondike",
    "Turn over cards from the stock. Build down in alternating colors and send each suit home, starting with the Ace.",
  ],
  [
    "FreeCell",
    "Every card is visible. Use four spare cells to free the cards you need and build each suit from Ace to King.",
  ],
  [
    "Addiction",
    "Four missing Aces leave four gaps. Slide cards into those spaces to line up each suit from Two to King.",
  ],
];
const spiders = [
  ["Sticker", "Mark a card so any card or run can land on it."],
  [
    "Smuggler",
    "Take one hidden card from a column or the deck and put it on any pile.",
  ],
  [
    "Churner",
    "Shuffle a column and turn every card face up. Watch out for runs you’ve already built.",
  ],
  [
    "Freecell",
    "Hold one card in a reusable slot while you work on the rest of the table.",
  ],
  [
    "Columnist",
    "Add an empty column. New rows skip it once you’ve put a card there.",
  ],
  [
    "Chameleon",
    "Turn one whole suit into another, even the cards still face down.",
  ],
];
function choose(selector, items, select) {
  const buttons = document.querySelectorAll(selector + " button");
  buttons.forEach((button, index) =>
    button.addEventListener("click", () => {
      buttons.forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
      select(...items[index]);
    }),
  );
}
choose(".tabs", modes, (name, description) => {
  const board = document.querySelector(".board");
  const image = board.querySelector("img");
  board.href = image.src = name.toLowerCase() + ".jpg";
  board.setAttribute("aria-label", "Open " + name + " screenshot at full size");
  image.alt = name + " on the Widow’s Hand table";
  document.querySelector(".game-choice p").textContent = description;
});
choose(".portraits", spiders, (name, description) => {
  const power = document.querySelector(".power");
  power.querySelector("strong").textContent = name;
  power.lastChild.textContent = " " + description;
});

const trailerLink = document.querySelector(".trailer-link");
const trailer = document.querySelector(".trailer");
const video = trailer.querySelector("video");
if (trailer.showModal && video.canPlayType("video/mp4")) {
  // WebKit can skip a media-qualified source while the dialog is hidden.
  // Add 4K on large screens and keep the H.264 source as a native fallback.
  const largeDisplay = matchMedia(
    "(min-width: 1920px), (min-width: 1280px) and (min-resolution: 2dppx)",
  );
  const hevc = 'video/mp4; codecs="hvc1.2.4.L153.B0, mp4a.40.2"';
  const uhd = document.createElement("source");
  uhd.type = hevc;
  uhd.src = video.dataset.uhd;
  trailerLink.setAttribute("aria-haspopup", "dialog");
  trailerLink.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trailer.showModal();
    if (largeDisplay.matches && video.canPlayType(hevc) && !uhd.isConnected) {
      video.prepend(uhd);
      video.load();
    }
    video.play().catch(() => {
      // Native controls remain available if the device requires another tap.
    });
  });
  trailer.querySelector("button").addEventListener("click", () => trailer.close());
  trailer.addEventListener("click", (event) => {
    if (event.target === trailer) trailer.close();
  });
  trailer.addEventListener("close", () => {
    video.pause();
    video.currentTime = 0;
  });
  window.addEventListener("pagehide", () => video.pause());
}
