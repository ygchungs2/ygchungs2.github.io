/* ==========================================
   YUNIVERSE
   Day & Night Theme Engine
   ========================================== */

(function () {

  let currentTheme = "day";

  try {
    const savedTheme = localStorage.getItem("yuniverseTheme");

    if (savedTheme === "day" || savedTheme === "night") {
      currentTheme = savedTheme;
    }
  } catch (e) {}

const themeLink = document.createElement("link");

themeLink.rel = "stylesheet";
themeLink.id = "yuniverse-active-theme";

themeLink.href = currentTheme === "day"
  ? "styles-retro.css"
  : "styles.css";

document.head.appendChild(themeLink);

  document.documentElement.dataset.theme = currentTheme;
function updateFavicon() {
  let favicon = document.querySelector('link[rel="icon"]');

  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    document.head.appendChild(favicon);
  }

  favicon.type = "image/png";

  favicon.href = currentTheme === "day"
    ? "favicon4.png"
    : "favicon5.png";
}

document.addEventListener("DOMContentLoaded", updateFavicon);
  window.getYuniverseTheme = function () {
    return currentTheme;
  };

  function updateThemeButton() {
    const button = document.getElementById("theme-toggle");

    if (!button) return;

    button.innerHTML = `
      <span class="theme-sun">☀</span>
      <span class="theme-moon">☾</span>
    `;

    button.setAttribute(
      "aria-label",
      currentTheme === "night"
        ? "Switch to Day Mode"
        : "Switch to Night Mode"
    );

    button.title = currentTheme === "night"
      ? "Switch to Day Mode"
      : "Switch to Night Mode";
  }

  window.setYuniverseTheme = function (theme) {

    if (theme !== "day" && theme !== "night") return;

    currentTheme = theme;

    themeLink.href = theme === "day"
  ? "styles-retro.css"
  : "styles.css";

    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("yuniverseTheme", theme);
    } catch (e) {}

    updateThemeButton();
    updateFavicon();

    window.dispatchEvent(
      new CustomEvent("yuniverse-theme-change", {
        detail: { theme: theme }
      })
    );
  };

  document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(
      ".navbar-nav.ms-auto"
    ) || document.querySelector(".navbar .navbar-nav:last-child");

    if (navbar) {

      const item = document.createElement("li");

      item.className = "nav-item theme-toggle-item";

      const button = document.createElement("button");

      button.id = "theme-toggle";
      button.className = "theme-toggle";
      button.type = "button";

      button.addEventListener("click", function () {

        window.setYuniverseTheme(
          currentTheme === "night" ? "day" : "night"
        );

      });

      item.appendChild(button);
      navbar.prepend(item);

      updateThemeButton();
    }

    const style = document.createElement("style");

    style.textContent = `
      .theme-toggle-item {
        display: flex;
        align-items: center;
        margin-right: 14px;
      }

      .theme-toggle {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px;
        border: 1px solid #8075B1;
        border-radius: 30px;
        background: #191D39;
        color: #D6C7EE;
        cursor: pointer;
      }

      .theme-toggle span {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 29px;
        height: 29px;
        border-radius: 50%;
        font-size: 19px;
        line-height: 1;
        transition: background 0.2s ease;
      }

      html[data-theme="night"] .theme-moon {
        background: #7562AC;
        color: #FFFFFF;
      }

      html[data-theme="night"] .theme-sun {
        color: #F6DFA5;
      }

      html[data-theme="day"] .theme-toggle {
        background: #FFF6CD;
        border-color: #801E26;
        color: #801E26;
      }

      html[data-theme="day"] .theme-sun {
        background: #801E26;
        color: #FFF6CD;
      }

      html[data-theme="day"] .theme-moon {
        color: #801E26;
      }

      .theme-toggle:hover {
        box-shadow: 0 0 8px rgba(150,130,200,0.3);
      }

      .theme-toggle:focus-visible {
        outline: 2px dashed currentColor;
        outline-offset: 4px;
      }


      @media (prefers-reduced-motion: reduce) {
        .theme-toggle span {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);

  });

})();
/* ==========================================
   YUNIVERSE VISITOR ANALYTICS
   ========================================== */

(function () {
  if (document.getElementById("goatcounter-script")) return;

  const analytics = document.createElement("script");

  analytics.id = "goatcounter-script";
  analytics.setAttribute(
    "data-goatcounter",
    "https://yuniverse.goatcounter.com/count"
  );

  analytics.async = true;
  analytics.src = "https://gc.zgo.at/count.js";

  document.head.appendChild(analytics);
})();

/* Footer Visitor Counter */

document.addEventListener("DOMContentLoaded", async function () {
  const footer = document.querySelector(".nav-footer-center");

  if (!footer) return;

  footer.textContent = "VISITS: ";

  const counter = document.createElement("span");
  counter.id = "visitor-count";
  counter.textContent = "------";

  footer.appendChild(counter);

  try {
    const response = await fetch(
      "https://yuniverse.goatcounter.com/counter/TOTAL.json"
    );

    if (!response.ok) throw new Error("Counter unavailable");

    const data = await response.json();

    counter.textContent = String(data.count)
      .replace(/\D/g, "")
      .padStart(6, "0");

  } catch (error) {
    console.error("Visitor counter:", error);
  }
});