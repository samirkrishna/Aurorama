// script.js

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

  if(navLinks.style.display === "flex"){
    navLinks.style.display = "none";
  } else {
    navLinks.style.display = "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.position = "absolute";
    navLinks.style.top = "80px";
    navLinks.style.right = "8%";
    navLinks.style.background = "white";
    navLinks.style.padding = "20px";
    navLinks.style.borderRadius = "12px";
    navLinks.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
  }

});

document.querySelector(".contact-form")
.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Thank you! We will contact you soon.");

});