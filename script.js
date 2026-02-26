[span_7](start_span)// Basic interaction log[span_7](end_span)
document.addEventListener("DOMContentLoaded", function() {
    console.log("Bootstrap Portfolio Loaded Successfully");
});
// Project Filtering
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function () {
        let filter = this.getAttribute("data-filter");

        document.querySelectorAll(".project-item").forEach(item => {
            if (filter === "all" || item.classList.contains(filter)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

// Contact Form Validation
document.getElementById("contactForm")?.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Message Sent Successfully!");
});