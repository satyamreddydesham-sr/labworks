
// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Contact form demonstration
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    this.reset();

});
