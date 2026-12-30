const categories = document.querySelector(".categories");
const homeLink = document.querySelector(".home-link");
const panels = Array.from(document.querySelectorAll(".panel"));

function showPage(moveFocus) {
  const page = location.hash.slice(1);
  const panel = panels.find((section) => section.id === page);
  const previousPanel = panels.find((section) => !section.hidden);

  for (const section of panels) {
    section.hidden = section !== panel;
  }

  categories.hidden = Boolean(panel);
  if (panel) {
    homeLink.removeAttribute("aria-current");
  } else {
    homeLink.setAttribute("aria-current", "page");
  }

  if (moveFocus) {
    const restoredLink = previousPanel && categories.querySelector(`[href="#${previousPanel.id}"]`);
    (panel || restoredLink || homeLink).focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => showPage(true));
showPage(false);
