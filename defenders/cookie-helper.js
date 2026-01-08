document.addEventListener("DOMContentLoaded", () => {
  const helper = document.createElement("div");
  helper.className = "cookie-helper";

  helper.innerHTML = `
    <img src="assets/bone.png" alt="Cookie Helper" />
    <span>COOKIE HELPER</span>
  `;

  helper.onclick = () => {
    alert(
      "Hint:\n\nReal defenders document everything.\nGitHub is your defensive memory."
    );
  };

  document.body.appendChild(helper);
});
