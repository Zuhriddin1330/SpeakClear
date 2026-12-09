const words = [
  { word: "think", ipa: "/θɪŋk/", hint: "Til uchini yuqori tishlar orasiga yengil qo‘ying va havoni chiqaring." },
  { word: "this", ipa: "/ðɪs/", hint: "Ovoz bilan ayting: til uchini tishlar orasiga yengil tekkizing." },
  { word: "three", ipa: "/θriː/", hint: "Birinchi tovush /θ/: til tishlar orasida, havo erkin chiqadi." },
  { word: "ship", ipa: "/ʃɪp/", hint: " /ʃ/ tovushini yumshoq shovqin bilan talaffuz qiling." },
  { word: "very", ipa: "/ˈveri/", hint: "Pastki labni yuqori tishlarga yengil tekkizing: /v/." },
  { word: "world", ipa: "/wɜːrld/", hint: "So‘zni sekin ayting, /w/ bilan boshlang." }
];

const state = { index: 0, completed: Number(localStorage.getItem("speakclear-completed") || 0), lang: "uz" };
const appRoot = document.querySelector("#app");

function render() {
  const item = words[state.index];
  appRoot.innerHTML = `
    <header class="topbar"><a class="brand" href="#" aria-label="SpeakClear bosh sahifa"><span class="brand-mark">S</span> SpeakClear</a><div class="top-actions"><span class="progress-label">Bajarilgan: <b>${state.completed}</b></span><select id="language" aria-label="Til"><option value="uz">O‘zbekcha</option><option value="en">English</option><option value="ru">Русский</option></select></div></header>
    <main class="main">
      <section class="intro"><p class="eyebrow">INGLIZ TILI TALAFFUZ MASHQLARI</p><h1>So‘zlarni aniqroq <span>talaffuz qiling.</span></h1><p class="sub">Tinglang, takrorlang va kundalik mashqlar orqali talaffuzingizni rivojlantiring.</p></section>
      <section class="practice-card" aria-live="polite">
        <div class="card-top"><span class="tag">MASHQ ${state.index + 1} / ${words.length}</span><span class="tag muted">A1–B1</span></div>
        <div class="word-area"><p class="word">${item.word}</p><p class="ipa">${item.ipa}</p></div>
        <p class="hint">${item.hint}</p>
        <div class="actions"><button class="btn secondary" id="listen" type="button">▶ Tinglash</button><button class="btn primary" id="done" type="button">Mashqni bajardim ✓</button></div>
        <div class="navigation"><button id="prev" class="nav-btn" type="button" ${state.index === 0 ? "disabled" : ""}>← Oldingi</button><span>${state.index + 1} / ${words.length}</span><button id="next" class="nav-btn" type="button" ${state.index === words.length - 1 ? "disabled" : ""}>Keyingi →</button></div>
      </section>
      <section class="note"><strong>Maslahat</strong><p>Mikrofon orqali talaffuzni tekshirish brauzer va qurilmangizdagi nutqni aniqlash imkoniyatiga bog‘liq. Bu versiyada avtomatik fonema baholash mavjud emas.</p></section>
    </main><footer>SpeakClear · Ingliz tili talaffuzini mashq qiling</footer>`;
  document.querySelector("#language").value = state.lang;
  document.querySelector("#language").addEventListener("change", e => { state.lang = e.target.value; });
  document.querySelector("#listen").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return alert("Brauzeringiz ovoz chiqarishni qo‘llab-quvvatlamaydi.");
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(item.word);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    speechSynthesis.speak(utterance);
  });
  document.querySelector("#done").addEventListener("click", () => {
    state.completed += 1;
    localStorage.setItem("speakclear-completed", String(state.completed));
    state.index = (state.index + 1) % words.length;
    render();
  });
  document.querySelector("#prev").addEventListener("click", () => { state.index = Math.max(0, state.index - 1); render(); });
  document.querySelector("#next").addEventListener("click", () => { state.index = Math.min(words.length - 1, state.index + 1); render(); });
}
render();
