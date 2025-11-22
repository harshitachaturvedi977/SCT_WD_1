
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.getAttribute("data-target");

    sections.forEach(section => section.classList.remove("active"));
    document.getElementById(target).classList.add("active");

    navLinks.classList.remove("active"); 
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


function downloadAdmitCard() {
  alert(" Your Admit Card is being downloaded!");
}
