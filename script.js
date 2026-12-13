// MathJax: config first, then load the library
window.MathJax = { tex: { inlineMath: [["$", "$"]] } };
const mj = document.createElement("script");
mj.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
mj.async = true;
document.head.appendChild(mj);

// Inline SVG diagrams so they inherit currentColor
document.querySelectorAll(".diagram").forEach(async (el) => {
  const res = await fetch(el.dataset.src);
  el.innerHTML = await res.text();
});
