let indexPanel;
let indexed = new Set();

function createPanel() {
  if (document.getElementById("gpt-index-panel")) return;

  indexPanel = document.createElement("div");
  indexPanel.id = "gpt-index-panel";
  indexPanel.innerHTML = "<b>  Chat Index</b><hr />";
  document.body.appendChild(indexPanel);
}

function getUserMessages() {
  return document.querySelectorAll(
    "div[data-message-author-role='user']"
  );
}

function buildIndex() {
  const userMessages = getUserMessages();

  userMessages.forEach((msg, i) => {
    if (indexed.has(msg)) return;

    indexed.add(msg);

    const text = msg.innerText.trim();
    if (!text) return;

    const item = document.createElement("div");
    item.className = "gpt-index-item";
    item.innerText = text.length > 80 ? text.slice(0, 80) + "..." : text;

    item.onclick = () => {
      msg.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    };

    indexPanel.appendChild(item);
  });
}

const observer = new MutationObserver(() => {
  createPanel();
  buildIndex();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});
