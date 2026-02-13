const yesButton = document.querySelector(".yes");
const noButton = document.querySelector(".no");

yesButton.addEventListener("click", () => {

  window.location.href = "dalsza_strona.html";
});


noButton.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
  const y = Math.random() * (window.innerHeight - noButton.offsetHeight);
  noButton.style.position = "absolute";
  noButton.style.left = x + "px";
  noButton.style.top = y + "px";
});

const haslo = prompt("Podaj hasło:");

if (haslo !== "walentynka") {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      font-family:Arial;
      background:#ffe6f0;
    ">
      <h1>Strona nieaktywna 💔</h1>
    </div>
  `;
  throw new Error("Zablokowano dostęp");
}