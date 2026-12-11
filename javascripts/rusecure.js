// Ctrl/Cmd+K opens search (Mintlify-style); close the product switcher on outside click.
document.addEventListener("keydown", function (e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    var toggle = document.getElementById("__search");
    if (toggle) { toggle.checked = true; toggle.dispatchEvent(new Event("change")); }
    var input = document.querySelector(".md-search__input");
    if (input) input.focus();
  }
});
document.addEventListener("click", function (e) {
  document.querySelectorAll("details.rs-switcher[open]").forEach(function (d) {
    if (!d.contains(e.target)) d.removeAttribute("open");
  });
});
