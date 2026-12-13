window.MathJax = {
  tex: {
    inlineMath: [["$", "$"]],
    displayMath: [["$$", "$$"]],
  },
  options: {
    linebreaks: { automatic: true },
  },
};
const mj = document.createElement("script");
mj.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
mj.async = true;
document.head.appendChild(mj);

// Inline SVG diagrams so they inherit currentColor
document.querySelectorAll(".diagram").forEach(async (el) => {
  const res = await fetch(el.dataset.src);
  el.innerHTML = await res.text();
});

document.querySelectorAll("details.collapsible").forEach((d) => {
  let done = false;
  d.addEventListener("toggle", () => {
    if (d.open && !done && window.MathJax?.typesetPromise) {
      MathJax.typesetPromise([d]).then(() => {
        done = true;
      });
    }
  });
});
