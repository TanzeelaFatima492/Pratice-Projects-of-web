// ================== Preloader ==================
window.addEventListener("load", function () {
    setTimeout(() => {
        document.getElementById("preloader").style.display = "none";
    }, 50);
});

// ================== Scroll-Based Animations ==================
document.addEventListener("DOMContentLoaded", function () {
    function handleScroll() {
        const scrollPosition = window.scrollY + window.innerHeight - 100;

        // About Section Animation
        document.querySelectorAll(".about-section img, .about-section h2, .about-section p, .about-section .btn")
            .forEach((element) => {
                if (element.getBoundingClientRect().top + window.scrollY < scrollPosition) {
                    if (element.tagName === "IMG") {
                        if (element.closest(".col-md-6:first-child")) {
                            element.classList.add("slide-left-active");
                        } else {
                            element.classList.add("slide-right-active");
                        }
                    } else {
                        element.classList.add("fade-in-active");
                    }
                }
            });

        // Contact Section Animation
        document.querySelectorAll("#Contact h2, #Contact p, #Contact ul, #Contact iframe, .contact-image img, .contact-info, .stats-section .stat-box")
            .forEach((element) => {
                if (element.getBoundingClientRect().top + window.scrollY < scrollPosition) {
                    if (element.tagName === "IFRAME" || element.classList.contains("contact-info")) {
                        element.classList.add("slide-right-active");
                    } else if (element.classList.contains("contact-image")) {
                        element.classList.add("zoom-in-active");
                    } else if (element.classList.contains("stat-box")) {
                        element.classList.add("count-up-active");
                    } else {
                        element.classList.add("fade-in-active");
                    }
                }
            });

        // Footer Animation
        const footer = document.querySelector(".footer");
        if (footer && footer.getBoundingClientRect().top + window.scrollY < scrollPosition) {
            footer.classList.add("footer-visible");
        }

        // Services and Help Section Animation
        document.querySelectorAll(".how-we-help, .services-list, .road-emergency-section")
            .forEach((element) => {
                if (element.getBoundingClientRect().top + window.scrollY < scrollPosition - 100) {
                    element.classList.add("zoom-in");
                }
            });

        document.querySelectorAll(".section-title, .how-we-help h2, .road-emergency-section h2")
            .forEach((heading) => {
                if (heading.getBoundingClientRect().top + window.scrollY < scrollPosition - 100) {
                    heading.classList.add("fade-in");
                }
            });

        const slideInElement = document.querySelector(".service-info");
        if (slideInElement && slideInElement.getBoundingClientRect().top + window.scrollY < scrollPosition - 100) {
            slideInElement.classList.add("slide-in");
        }
    }

    // Attach scroll event
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run on load in case elements are already in view
});


const form = document.getElementById('myForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.querySelector('input[name="name"]').value;
  const contactNumber = document.querySelector('input[name="contactNumber"]').value;
  const email = document.querySelector('input[type="email"]').value;
  const pickUpLocation = document.querySelector('input[name="pickUpLocation"]').value;
  const dropOffLocation = document.querySelector('input[name="dropOffLocation"]').value;
  const subject = document.querySelector('input[name="subject"]').value;
  const details = document.querySelector('input[name="details"]').value;

  const xhr = new XMLHttpRequest();

  xhr.open('POST', 'Submit.php', true);
  xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  xhr.onload = function() {
    if (xhr.status === 200) {
      console.log('Email sent successfully!');
    } else {
      console.log('Error sending email!');
    }
  };
  const data = `name=${name}&contactNumber=${contactNumber}&email=${email}&pickUpLocation=${pickUpLocation}&dropOffLocation=${dropOffLocation}&subject=${subject}&details=${details}`;
  xhr.send(data);
});

