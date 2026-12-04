(() => {
  const root = document.documentElement;
  const main = document.getElementById("main");
  const switcher = main.querySelector(".language-switch");
  const languageLinks = [...switcher.querySelectorAll("a[hreflang]")];
  const languageOnly = document.querySelectorAll("[data-only]");
  const translationAttributes = [
    ["data-en", null],
    ["data-en-content", "content"],
    ["data-en-label", "aria-label"],
    ["data-en-alt", "alt"],
  ];

  const translations = [];
  for (const [source, attribute] of translationAttributes) {
    for (const element of document.querySelectorAll(`[${source}]`)) {
      translations.push({
        element,
        attribute,
        es: attribute ? element.getAttribute(attribute) : element.textContent,
        en: element.getAttribute(source),
      });
    }
  }

  function showLanguage() {
    const language = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "es";
    if (root.lang === language) return;

    const restoreFocus = main.contains(document.activeElement);
    root.lang = language;

    for (const translation of translations) {
      const { element, attribute } = translation;
      const value = translation[language];
      if (attribute) {
        element.setAttribute(attribute, value);
      } else {
        element.textContent = value;
      }
    }

    for (const element of languageOnly) {
      element.hidden = element.dataset.only !== language;
    }

    for (const link of languageLinks) {
      if (link.hreflang === language) {
        link.setAttribute("aria-current", "page");
        if (restoreFocus) link.focus({ preventScroll: true });
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  switcher.addEventListener("click", (event) => {
    const link = event.target.closest("a[hreflang]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (link.hreflang === root.lang) return;

    const url = new URL(location.href);
    url.searchParams.set("lang", link.hreflang);
    try {
      history.pushState(null, "", url);
    } catch {
      location.assign(url);
      return;
    }
    showLanguage();
  });

  window.addEventListener("popstate", showLanguage);
  showLanguage();
})();
