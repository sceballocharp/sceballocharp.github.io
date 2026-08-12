const copyButton = document.querySelector("#copy-repo-name");

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const repoName = "sceballocharp.github.io";

    try {
      await navigator.clipboard.writeText(repoName);
      copyButton.textContent = "Copied";
    } catch {
      copyButton.textContent = repoName;
    }

    window.setTimeout(() => {
      copyButton.textContent = "Copy repo name";
    }, 1800);
  });
}
