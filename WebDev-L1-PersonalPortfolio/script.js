/**
 * Personal Portfolio — Interactive Scripts
 * Prem Sai | OIBSIP Web Development Level 1 Task 2
 */

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close mobile menu on link click
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active Navigation Link on Scroll
  const sections = document.querySelectorAll("section[id]");

  const highlightNavOnScroll = () => {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");
      const matchedLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

      if (matchedLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          matchedLink.classList.add("active");
        } else {
          matchedLink.classList.remove("active");
        }
      }
    });
  };

  window.addEventListener("scroll", highlightNavOnScroll);

  // Contact Form Validation & Feedback
  const contactForm = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formToast = document.getElementById("formToast");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const showToast = (message, type = "success") => {
    formToast.textContent = message;
    formToast.className = `form-toast ${type}`;
    formToast.classList.remove("hidden");

    setTimeout(() => {
      formToast.classList.add("hidden");
    }, 5000);
  };

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let isValid = true;

      // Name Validation
      if (!nameInput.value.trim()) {
        nameError.textContent = "Please enter your name.";
        isValid = false;
      } else {
        nameError.textContent = "";
      }

      // Email Validation
      if (!emailInput.value.trim()) {
        emailError.textContent = "Please enter your email address.";
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = "Please provide a valid email format (e.g., user@domain.com).";
        isValid = false;
      } else {
        emailError.textContent = "";
      }

      // Message Validation
      if (!messageInput.value.trim()) {
        messageError.textContent = "Please enter your message.";
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message should be at least 10 characters long.";
        isValid = false;
      } else {
        messageError.textContent = "";
      }

      if (isValid) {
        const senderName = nameInput.value.trim();
        contactForm.reset();
        showToast(`Thank you, ${senderName}! Your message has been received successfully.`, "success");
      } else {
        showToast("Please correct the errors in the form before submitting.", "error");
      }
    });
  }
});
