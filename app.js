(() => {
  const STORAGE_KEY = "mhp_state_v1";
  const defaultState = { lang: "en", tab: "home", completedDays: [] };

  const fallbackChallenge = {
    en: [
      "Day 1: Listen without interrupting.",
      "Day 2: Express specific gratitude.",
      "Day 3: Own a mistake without excuses.",
      "Day 4: Help someone without being asked.",
      "Day 5: Pause before reacting.",
      "Day 6: Ask an open question.",
      "Day 7: Reflect and share one takeaway."
    ],
    bn: [
      "দিন ১: কথা না কেটে শুনুন।",
      "দিন ২: নির্দিষ্ট কৃতজ্ঞতা জানান।",
      "দিন ৩: অজুহাত ছাড়া ভুল স্বীকার করুন।",
      "দিন ৪: না চাইতেই সাহায্য করুন।",
      "দিন ৫: প্রতিক্রিয়ার আগে থামুন।",
      "দিন ৬: অন্যের মত বুঝতে প্রশ্ন করুন।",
      "দিন ৭: সপ্তাহের অভিজ্ঞতা লিখুন।"
    ]
  };

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        ...defaultState,
        ...parsed,
        completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  const viewContainer = document.getElementById("view-container");
  const langToggle = document.getElementById("lang-toggle");

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function getCopy() {
    const dict = window.APP_DATA || {};
    const base = dict[state.lang] || dict.en || {};
    return {
      title: base.title || "Manus Hou Prothome",
      subtitle: base.subtitle || "Values, Manners & Empathy",
      heroTitle: base.heroTitle || "Build character through daily action",
      heroBody: base.heroBody || "Daily character companion.",
      cta: base.cta || "Start Today's Lesson",
      modules: Array.isArray(base.modules) ? base.modules : [],
      challenge: Array.isArray(base.challenge) && base.challenge.length
        ? base.challenge
        : (fallbackChallenge[state.lang] || fallbackChallenge.en),
      policyTitle: base.policyTitle || "Privacy & Support",
      policyBody: base.policyBody || "Progress is stored locally."
    };
  }

  function render() {
    if (!viewContainer) return;
    const copy = getCopy();

    const titleEl = document.getElementById("app-title");
    const subEl = document.getElementById("app-subtitle");
    if (titleEl) titleEl.textContent = copy.title;
    if (subEl) subEl.textContent = copy.subtitle;
    if (langToggle) langToggle.textContent = state.lang === "en" ? "বাংলা" : "English";

    document.querySelectorAll(".nav-item").forEach((btn) => {
      const tabName = (btn.dataset.tab || "").toLowerCase();
      btn.classList.toggle("active", tabName === state.tab);
    });

    if (state.tab === "challenge") {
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
          saveState();
          render();
        });
      });
    } else if (state.tab === "modules") {
      viewContainer.innerHTML = copy.modules.map((m) =>
        `<article class="card"><h2>${m.title}</h2><p>${m.desc}</p></article>`
      ).join("") || `<section class="card"><h2>Modules</h2><p>No modules found.</p></section>`;
    } else if (state.tab === "policy") {
      viewContainer.innerHTML = `<section class="card"><h2>${copy.policyTitle}</h2><p>${copy.policyBody}</p></section>`;
    } else {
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
        state.tab = "modules";
        saveState();
        render();
      });
    }
  }

  langToggle?.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "bn" : "en";
    saveState();
    render();
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTab = (btn.dataset.tab || "home").toLowerCase();
      state.tab = nextTab === "7-day" ? "challenge" : nextTab;
      saveState();
      render();
    });
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch(() => {});
    });
  }

  render();
})();
