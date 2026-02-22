// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Auto close menu after clicking link (mobile)
document.querySelectorAll("#navLinks a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("show"));
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form (assignment-friendly: no backend required)
function handleSubmit(e){
  e.preventDefault();

  const formMsg = document.getElementById("formMsg");

  formMsg.style.color = "#7c5cff";
  formMsg.textContent = "Message submitted successfully! (Demo Mode)";

  e.target.reset();

  return false;
}