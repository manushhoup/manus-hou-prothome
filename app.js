(() => {
  const STORAGE_KEY = "mhp_state_v1";
  const defaultState = { lang: "en", tab: "home", completedDays: [] };

  function loadState() {
    try { return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; }
    catch { return { ...defaultState }; }
  }

  let state = loadState();
  const viewContainer = document.getElementById("view-container");
  const langToggle = document.getElementById("lang-toggle");

  function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

  function render() {
    const copy = window.APP_DATA[state.lang] || window.APP_DATA.en;
    document.getElementById("app-title").textContent = copy.title;
    document.getElementById("app-subtitle").textContent = copy.subtitle;
    langToggle.textContent = state.lang === "en" ? "বাংলা" : "English";

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.tab);
    });

    if (state.tab === "home") {
      viewContainer.innerHTML = `
        <section class="card">
          <h2>${copy.heroTitle}</h2>
          <p>${copy.heroBody}</p>
          <button class="primary-btn" id="start-btn" type="button">${copy.cta}</button>
        </section>
        <section class="card">
          <h2>Progress</h2>
          <p>${state.completedDays.length} / ${copy.challenge.length} challenge days completed.</p>
        </section>
      `;
      document.getElementById("start-btn")?.addEventListener("click", () => {
        state.tab = "modules"; saveState(); render();
      });
    } else if (state.tab === "modules") {
      viewContainer.innerHTML = copy.modules.map((m) => `
        <article class="card"><h2>${m.title}</h2><p>${m.desc}</p></article>
      `).join("");
    } else if (state.tab === "challenge") {
      viewContainer.innerHTML = `
        <section class="card">
          <h2>7-Day Challenge</h2>
          ${copy.challenge.map((label, idx) => {
            const checked = state.completedDays.includes(idx) ? "checked" : "";
            return `<label class="checklist-item"><input type="checkbox" data-day="${idx}" ${checked} /><span>${label}</span></label>`;
          }).join("")}
        </section>
      `;
      viewContainer.querySelectorAll("input[data-day]").forEach((input) => {
        input.addEventListener("change", (e) => {
          const day = Number(e.target.dataset.day);
          if (e.target.checked && !state.completedDays.includes(day)) state.completedDays.push(day);
          else if (!e.target.checked) state.completedDays = state.completedDays.filter((d) => d !== day);
          saveState(); render();
        });
      });
    } else {
      viewContainer.innerHTML = `<section class="card"><h2>${copy.policyTitle}</h2><p>${copy.policyBody}</p></section>`;
    }
  }

  langToggle.addEventListener("click", () => { state.lang = state.lang === "en" ? "bn" : "en"; saveState(); render(); });
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => { state.tab = btn.dataset.tab; saveState(); render(); });
  });

  const cap = window.Capacitor;
  if (cap && cap.isNativePlatform && cap.isNativePlatform()) {
    cap.Plugins?.SplashScreen?.hide?.().catch(() => {});
    cap.Plugins?.StatusBar?.setStyle?.({ style: "DARK" }).catch(() => {});
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
  }
  render();
})();
