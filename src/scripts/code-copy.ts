const COPIED_LABEL = "コピーしました";
const DEFAULT_LABEL = "コピー";
const RESET_DELAY_MS = 1_800;

function setupCodeBlock(block: HTMLElement) {
  if (block.dataset.codeCopyBound === "true") return;

  const button = block.querySelector<HTMLButtonElement>("[data-code-copy]");
  const label = block.querySelector<HTMLElement>("[data-code-copy-label]");
  const status = block.querySelector<HTMLElement>("[data-code-copy-status]");
  const pre = block.querySelector("pre");
  if (!button || !label || !pre) return;

  block.dataset.codeCopyBound = "true";
  let resetTimer = 0;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent ?? "");
    } catch {
      return;
    }

    block.dataset.copied = "true";
    label.textContent = COPIED_LABEL;
    if (status) status.textContent = COPIED_LABEL;

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      delete block.dataset.copied;
      label.textContent = DEFAULT_LABEL;
      if (status) status.textContent = "";
    }, RESET_DELAY_MS);
  });
}

function setupAllCodeBlocks() {
  for (const block of document.querySelectorAll<HTMLElement>(".code-block")) {
    setupCodeBlock(block);
  }
}

document.addEventListener("astro:page-load", setupAllCodeBlocks);
setupAllCodeBlocks();
