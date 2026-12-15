const search = document.querySelector("#search");
const query = document.querySelector("#query");
const searchNote = document.querySelector("#search-note");
const filters = document.querySelector("#filters");
const sources = document.querySelector("#sources");
const sourceButton = sources.querySelector("summary");
const previews = [...document.querySelectorAll(".preview")];
const emptyState = document.querySelector("#empty-state");

function updatePreviews() {
  const kind = filters.querySelector('input[name="kind"]:checked').value;
  const source = filters.querySelector('input[name="source"]:checked').value;

  for (const preview of previews) {
    const matchesKind = kind === "all" || preview.dataset.kind === kind;
    const matchesSource = source === "all" || preview.dataset.source === source;
    preview.hidden = !matchesKind || !matchesSource;
  }

  emptyState.hidden = previews.some((preview) => !preview.hidden);
}

search.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = query.value.trim();
  if (!term) {
    query.value = "";
    query.reportValidity();
    return;
  }

  searchNote.textContent = `Search preview for “${term}”`;
});

query.addEventListener("input", () => {
  searchNote.textContent = "";
});

filters.addEventListener("change", updatePreviews);
updatePreviews();

document.addEventListener("click", (event) => {
  if (sources.open && !sources.contains(event.target)) {
    sources.open = false;
  }
});

sources.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sources.open) {
    sources.open = false;
    sourceButton.focus();
  }
});
