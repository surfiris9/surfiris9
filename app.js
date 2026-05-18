/* ── surfiris9 — IDE interactivity ── */

const PROFILE_URL = "https://github.com/surfiris9";

/* ── helpers ── */

function pickAll(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function pickOne(selector) {
  return document.querySelector(selector);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch (_) {
    const el = document.createElement("textarea");
    el.value = value;
    el.readOnly = true;
    el.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    return ok;
  }
}

/* ── file tab switching ── */

const fileTabs = pickAll("[data-tab]");
const editorPages = pickAll("[data-editor]");

fileTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-tab");

    fileTabs.forEach((t) => t.classList.remove("file-tabs__item--active"));
    tab.classList.add("file-tabs__item--active");

    editorPages.forEach((page) => {
      const name = page.getAttribute("data-editor");
      page.classList.toggle("editor__page--visible", name === target);
    });
  });
});

/* ── terminal tab switching ── */

const termTabs = pickAll("[data-term]");
const termPages = pickAll("[data-term-content]");

termTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-term");

    termTabs.forEach((t) => t.classList.remove("terminal-tabs__item--active"));
    tab.classList.add("terminal-tabs__item--active");

    termPages.forEach((page) => {
      const name = page.getAttribute("data-term-content");
      page.classList.toggle("terminal-body__page--visible", name === target);
    });
  });
});

/* ── toolbar actions ── */

const toolbarBtns = pickAll("[data-action]");

toolbarBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.getAttribute("data-action");
    handleAction(action, btn);
  });
});

function handleAction(action, btn) {
  switch (action) {
    case "run":
      flashTerminal("Compiling program...\nBuild succeeded.\nsurfiris9 — Full-Stack Developer\nStack: React, Next.js, TypeScript, Node.js, Express, PostgreSQL\nPhilosophy: Ship early, iterate often, keep it simple.\nGitHub: https://github.com/surfiris9\nProcess exited with code 0");
      break;

    case "debug":
      flashTerminal("Debug session ready.\nBreakpoint hit at profile.js:8\ndeveloper.stack = { frontend: [...], backend: [...], data: [...], infra: [...] }\ndeveloper.links.github = \"https://github.com/surfiris9\"");
      break;

    case "stop":
      flashTerminal("Process terminated.");
      break;

    case "share":
      copyText(PROFILE_URL).then((ok) => {
        const orig = btn.innerHTML;
        btn.innerHTML = ok ? "&#10003; Copied!" : "&#10007; Failed";
        setTimeout(() => { btn.innerHTML = orig; }, 1600);
      });
      break;

    case "beautify":
      flashTerminal("Code beautified. No changes needed — already clean.");
      break;
  }
}

function flashTerminal(message) {
  const stdoutPage = pickOne('[data-term-content="stdout"]');
  if (!stdoutPage) return;

  const lines = message.split("\n");
  const fragment = document.createDocumentFragment();

  const existing = stdoutPage.querySelectorAll(".term-line--dynamic");
  existing.forEach((el) => el.remove());

  lines.forEach((line, idx) => {
    const div = document.createElement("div");
    div.className = "term-line term-line--dynamic";
    if (idx === 0) div.classList.add("term-line--info");
    else if (idx === 1) div.classList.add("term-line--success");
    else div.classList.add("term-line--output");
    div.textContent = line;
    fragment.appendChild(div);
  });

  const prompt = stdoutPage.querySelector(".term-line--prompt");
  if (prompt) {
    stdoutPage.insertBefore(fragment, prompt);
  } else {
    stdoutPage.appendChild(fragment);
  }

  stdoutPage.scrollTop = stdoutPage.scrollHeight;
}

/* ── keyboard shortcuts ── */

document.addEventListener("keydown", (evt) => {
  if (evt.key === "F9") {
    evt.preventDefault();
    handleAction("run", pickOne('[data-action="run"]'));
  }
  if (evt.key === "F8") {
    evt.preventDefault();
    handleAction("debug", pickOne('[data-action="debug"]'));
  }
});

/* ── cursor blink ── */

const cursors = pickAll("[data-cursor]");
setInterval(() => {
  cursors.forEach((c) => {
    c.style.opacity = c.style.opacity === "0" ? "1" : "0";
  });
}, 530);
