const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatContent = document.querySelector("#chat-content");
const photoInput = document.querySelector("#photo-input");
const photoButton = document.querySelector("#photo-button");
const uploadPreview = document.querySelector("#upload-preview");
let attachedImage = null;

const dateElement = document.querySelector("#today-date");
dateElement.textContent = new Intl.DateTimeFormat("pl-PL", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date());

function scrollChatToBottom() {
  chatContent.scrollTop = chatContent.scrollHeight;
}

function addMessage(text, sender = "molek", imageUrl = null) {
  const row = document.createElement("div");
  row.className = `message-row ${sender === "user" ? "user-row" : ""}`;
  const avatar = document.createElement("div");
  avatar.className = "chat-avatar";
  avatar.textContent = sender === "user" ? "Z" : "m";

  const stack = document.createElement("div");
  stack.className = "message-stack";
  const bubble = document.createElement("div");
  bubble.className = "chat-message";
  bubble.textContent = text;
  if (imageUrl) {
    const image = document.createElement("img");
    image.src = imageUrl;
    image.alt = "Załączone zdjęcie zadania";
    image.style.cssText = "display:block;max-width:180px;max-height:120px;object-fit:cover;border-radius:6px;margin-top:7px";
    bubble.append(image);
  }
  const time = document.createElement("span");
  time.className = "message-time";
  time.textContent = new Intl.DateTimeFormat("pl-PL", { hour: "2-digit", minute: "2-digit" }).format(new Date());
  stack.append(bubble, time);
  row.append(avatar, stack);
  chatContent.append(row);
  scrollChatToBottom();
}

function makeAnswer(question, hasImage) {
  const normalized = question.toLocaleLowerCase("pl");
  if (hasImage && !question.trim()) {
    return "Widzę zdjęcie zadania! W tej wersji demonstracyjnej nie odczytuję jeszcze treści z obrazu. Przepisz proszę polecenie, a pokażę Ci rozwiązanie krok po kroku. 🧪";
  }
  if (/\bph\b|kwas|hcl/.test(normalized)) {
    return "Jasne, rozgryźmy pH krok po kroku 🧪\n\n1. HCl to mocny kwas — w wodzie rozpada się całkowicie: HCl → H⁺ + Cl⁻.\n2. Dlatego [H⁺] = 0,01 mol/dm³ = 10⁻² mol/dm³.\n3. Korzystamy ze wzoru pH = −log[H⁺].\n4. pH = −log(10⁻²) = 2.\n\nOdpowiedź: pH = 2. Im mniejsze pH, tym bardziej kwaśny roztwór. Chcesz spróbować podobnego przykładu?";
  }
  if (/stechiometr|mol|masa mol|reakcj/.test(normalized)) {
    return "Dobra, przejdźmy przez to spokojnie! ⚗️\n\n1. Zapisz równanie reakcji.\n2. Uzgodnij współczynniki — one mówią, w jakim stosunku reagują substancje.\n3. Przelicz dane na mole (n = m/M).\n4. Użyj stosunku molowego z równania i oblicz szukaną wielkość.\n\nTo nasz uniwersalny plan na stechiometrię. Podeślij konkretne dane z zadania, a rozwiążemy je razem.";
  }
  if (/redoks|utleni|redukc|stopień utlenienia/.test(normalized)) {
    return "Redoks brzmi groźnie, ale to tylko wymiana elektronów! ⚡\n\n1. Ustal stopnie utlenienia pierwiastków przed i po reakcji.\n2. Wzrost stopnia utlenienia oznacza utlenianie — atom oddaje elektrony.\n3. Spadek stopnia utlenienia oznacza redukcję — atom przyjmuje elektrony.\n4. Dopasuj liczbę oddanych i przyjętych elektronów.\n\nUtleniacz przyjmuje elektrony, a reduktor je oddaje. Masz równanie, na którym możemy to przećwiczyć?";
  }
  if (/stęż|roztwor|mol\/dm/.test(normalized)) {
    return "Zacznijmy od wzoru na stężenie molowe: c = n/V 🧪\n\n• c — stężenie w mol/dm³\n• n — liczba moli substancji\n• V — objętość roztworu w dm³\n\nJeśli znasz masę, najpierw oblicz n = m/M. Pamiętaj też zamienić cm³ na dm³ (podziel przez 1000). Podaj liczby z zadania, a policzymy razem!";
  }
  if (/zadani|ćwiczen|spróbować/.test(normalized)) {
    return "Twoje zadanie na rozgrzewkę 🧠\n\nIle moli znajduje się w 18 g wody (H₂O)? Przyjmij masę molową H₂O = 18 g/mol.\n\nPodpowiedź: użyj wzoru n = m/M. Napisz swój wynik — sprawdzimy go razem!";
  }
  return "Chętnie pomogę Ci to rozgryźć! 😊 Napisz, co już wiesz albo wklej treść zadania. Ułożymy rozwiązanie w krótkie kroki i wyjaśnimy, skąd bierze się każdy z nich.";
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "message-row";
  row.id = "typing-indicator";
  const avatar = document.createElement("div");
  avatar.className = "chat-avatar";
  avatar.textContent = "m";
  const bubble = document.createElement("div");
  bubble.className = "chat-message typing";
  bubble.setAttribute("aria-label", "Molek pisze");
  bubble.innerHTML = "<i></i><i></i><i></i>";
  row.append(avatar, bubble);
  chatContent.append(row);
  scrollChatToBottom();
}

function sendMessage(text) {
  const image = attachedImage;
  if (!text.trim() && !image) return;
  const question = text.trim();
  addMessage(question || "Pomóż mi z zadaniem ze zdjęcia.", "user", image);
  chatInput.value = "";
  chatInput.style.height = "auto";
  attachedImage = null;
  uploadPreview.hidden = true;
  uploadPreview.replaceChildren();
  showTyping();
  window.setTimeout(() => {
    document.querySelector("#typing-indicator")?.remove();
    addMessage(makeAnswer(question, Boolean(image)));
  }, 850);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(chatInput.value);
});

chatInput.addEventListener("input", () => {
  chatInput.style.height = "auto";
  chatInput.style.height = `${Math.min(chatInput.scrollHeight, 90)}px`;
});

chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage(chatInput.value);
  }
});

document.querySelectorAll("[data-prompt]").forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.dataset.prompt;
    chatInput.focus();
    document.querySelector("#tutor").scrollIntoView({ behavior: "smooth", block: "center" });
    chatInput.style.height = "auto";
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, 90)}px`;
  });
});

photoButton.addEventListener("click", () => photoInput.click());
photoInput.addEventListener("change", () => {
  const file = photoInput.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    photoInput.value = "";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    alert("To zdjęcie jest za duże. Wybierz plik o rozmiarze do 8 MB.");
    photoInput.value = "";
    return;
  }
  attachedImage = URL.createObjectURL(file);
  const thumbnail = document.createElement("img");
  thumbnail.src = attachedImage;
  thumbnail.alt = "";
  const name = document.createElement("span");
  name.textContent = file.name;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Usuń";
  remove.addEventListener("click", () => {
    URL.revokeObjectURL(attachedImage);
    attachedImage = null;
    photoInput.value = "";
    uploadPreview.hidden = true;
    uploadPreview.replaceChildren();
  });
  uploadPreview.replaceChildren(thumbnail, name, remove);
  uploadPreview.hidden = false;
});
