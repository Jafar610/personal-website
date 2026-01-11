// Mobile Navigation
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)";
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    navbar.style.boxShadow = "none";
  }
});

// Animate skill bars when in view
const observerOptions = {
  threshold: 0.3,
  rootMargin: "0px 0px -50px 0px",
};

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const skillBars = entry.target.querySelectorAll(".skill-progress");
      skillBars.forEach((bar, index) => {
        const width = bar.getAttribute("data-width");
        // Set CSS custom property for the width
        bar.style.setProperty("--progress-width", width);

        // Add animation class with delay
        setTimeout(() => {
          bar.classList.add("animate");
          bar.style.width = width;
        }, index * 200);
      });

      // Unobserve after animation starts
      skillObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const aboutSection = document.querySelector(".about");
if (aboutSection) {
  skillObserver.observe(aboutSection);
}

// Animate stats counter
const animateCounter = (element, target) => {
  let current = 0;
  const increment = target / 100;
  const timer = setInterval(() => {
    current += increment;
    element.textContent = Math.floor(current) + "+";
    if (current >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    }
  }, 20);
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll(".stat-item h3");
      statNumbers.forEach((stat) => {
        const target = parseInt(stat.textContent);
        animateCounter(stat, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const statsSection = document.querySelector(".stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Portfolio filtering with enhanced animations
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const portfolioGrid = document.querySelector(".portfolio-grid");

// Initialize portfolio items
portfolioItems.forEach((item, index) => {
  item.style.opacity = "0";
  item.style.transform = "scale(0.8) translateY(20px)";
  item.style.transition = "all 0.4s ease";
});

// Filter functionality
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    // Add active class to clicked button
    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    // Hide all items first
    portfolioItems.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "scale(0.8) translateY(20px)";
    });

    // Show filtered items with staggered animation
    setTimeout(() => {
      let visibleIndex = 0;
      portfolioItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1) translateY(0)";
          }, visibleIndex * 100);
          visibleIndex++;
        } else {
          item.style.display = "none";
        }
      });
    }, 200);
  });
});

// Portfolio lightbox functionality
const createLightbox = () => {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <div class="lightbox-content">
      <span class="lightbox-close">&times;</span>
      <img class="lightbox-image" src="" alt="">
      <div class="lightbox-info">
        <h3 class="lightbox-title"></h3>
        <p class="lightbox-description"></p>
        <div class="lightbox-nav">
          <button class="lightbox-prev">&#8249;</button>
          <button class="lightbox-next">&#8250;</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(lightbox);
  return lightbox;
};

// Initialize lightbox
const lightbox = createLightbox();
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxTitle = lightbox.querySelector(".lightbox-title");
const lightboxDescription = lightbox.querySelector(".lightbox-description");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const lightboxPrev = lightbox.querySelector(".lightbox-prev");
const lightboxNext = lightbox.querySelector(".lightbox-next");

let currentImageIndex = 0;
let currentImages = [];

// Portfolio item click handlers
portfolioItems.forEach((item, index) => {
  const viewLink = item.querySelector(".portfolio-link");
  const image = item.querySelector("img");
  const title = item.querySelector("h4").textContent;
  const description = item.querySelector("p").textContent;

  if (viewLink) {
    viewLink.addEventListener("click", (e) => {
      e.preventDefault();
      openLightbox(image.src, title, description, index);
    });
  }
});

const openLightbox = (src, title, description, index) => {
  // Get currently visible items for navigation
  currentImages = Array.from(portfolioItems)
    .filter((item) => item.style.display !== "none")
    .map((item) => ({
      src: item.querySelector("img").src,
      title: item.querySelector("h4").textContent,
      description: item.querySelector("p").textContent,
    }));

  currentImageIndex = currentImages.findIndex((img) => img.src === src);

  lightboxImage.src = src;
  lightboxTitle.textContent = title;
  lightboxDescription.textContent = description;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
};

const showPrevImage = () => {
  currentImageIndex =
    (currentImageIndex - 1 + currentImages.length) % currentImages.length;
  const img = currentImages[currentImageIndex];
  lightboxImage.src = img.src;
  lightboxTitle.textContent = img.title;
  lightboxDescription.textContent = img.description;
};

const showNextImage = () => {
  currentImageIndex = (currentImageIndex + 1) % currentImages.length;
  const img = currentImages[currentImageIndex];
  lightboxImage.src = img.src;
  lightboxTitle.textContent = img.title;
  lightboxDescription.textContent = img.description;
};

// Lightbox event listeners
lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", showPrevImage);
lightboxNext.addEventListener("click", showNextImage);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("active")) {
    switch (e.key) {
      case "Escape":
        closeLightbox();
        break;
      case "ArrowLeft":
        showPrevImage();
        break;
      case "ArrowRight":
        showNextImage();
        break;
    }
  }
});

// Scroll animations for sections
const animateOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }
);

// Apply scroll animation to various elements
const elementsToAnimate = document.querySelectorAll(
  ".service-card, .portfolio-item, .contact-item, .skill-item"
);
elementsToAnimate.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "all 0.6s ease";
  animateOnScroll.observe(el);
});

// Form submission
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    // Simple validation
    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields");
      return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector(".btn-primary");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    setTimeout(() => {
      alert("Thank you for your message! I'll get back to you soon.");
      contactForm.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector(".designer-photo");
  const floatingIcons = document.querySelectorAll(".floating-icon");

  if (heroImage) {
    heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
  }

  floatingIcons.forEach((icon, index) => {
    const speed = 0.05 + index * 0.02;
    icon.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Typing effect for hero title (optional enhancement)
const typeWriter = (element, text, speed = 100) => {
  let i = 0;
  element.textContent = "";

  const type = () => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  };

  type();
};

// Initialize typing effect after page load
setTimeout(() => {
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const titleLines = heroTitle.querySelectorAll(".title-line");
    if (titleLines.length === 0) {
      // If no title lines found, create typing effect for the whole title
      typeWriter(heroTitle, "Creative Designer", 150);
    }
  }
}, 1500);

// Add hover effects for service cards
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// Smooth reveal animation for portfolio items
const revealPortfolio = () => {
  const portfolioItems = document.querySelectorAll(".portfolio-item");
  portfolioItems.forEach((item, index) => {
    setTimeout(() => {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, index * 100);
  });
};

// Initialize portfolio reveal when section comes into view
const portfolioObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealPortfolio();
        portfolioObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

const portfolioSection = document.querySelector(".portfolio");
if (portfolioSection) {
  portfolioObserver.observe(portfolioSection);
}
