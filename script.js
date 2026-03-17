const firstPage = document.querySelector(".first-page");
const thanksPage = document.querySelector(".thanks");
const thanksScoreP = document.querySelector(".thanks-score");
const formEL = document.querySelector(".score-container");

formEL.addEventListener("submit", (e) => {
  const value = document.querySelector('input[name="score"]:checked').value;

  e.preventDefault();
  firstPage.classList.toggle("hidden");
  thanksScoreP.textContent = `You selected ${value} out of 5`;
  thanksPage.classList.toggle("hidden");
});
