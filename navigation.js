const categories = document.querySelector(".categories");
const homeLink = document.querySelector(".home-link");
const pageLinks = [homeLink, ...categories.querySelectorAll("a")];
const panels = Array.from(document.querySelectorAll(".panel"));

function showPage(moveFocus) {
  const page = location.hash.slice(1);
  const panel = panels.find((section) => section.id === page);
  const previousPanel = panels.find((section) => !section.hidden);

  for (const section of panels) {
    section.hidden = section !== panel;
  }

  const currentHash = panel ? `#${panel.id}` : "#home";
  for (const link of pageLinks) {
    if (link.hash === currentHash) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  if (moveFocus) {
    const restoredLink = previousPanel && categories.querySelector(`[href="#${previousPanel.id}"]`);
    (panel || restoredLink || homeLink).focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => showPage(true));
showPage(false);
