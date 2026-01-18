const siteHeader = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
});

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  const navLinks = navMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

const dropdownToggle = document.querySelector('.dropdown-toggle');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (dropdownToggle && dropdownMenu) {
  dropdownToggle.addEventListener('click', (e) => {
    e.preventDefault();
    dropdownMenu.classList.toggle('active');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
      dropdownMenu.classList.remove('active');
    }
  });
}


var accordions = document.querySelectorAll('.accordion');
accordions.forEach(function (acc) {
  var items = acc.querySelectorAll('.accordion-item');
  items.forEach(function (item) {
    var btn = item.querySelector('.accordion-toggle');
    var panel = item.querySelector('.accordion-panel');
    var icon = item.querySelector('.icon');

    if (item.classList.contains('open')) {
      if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
      if (btn) btn.setAttribute('aria-expanded', 'true');
      if (icon) icon.textContent = '-';
    } else {
      if (panel) panel.style.maxHeight = null;
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (icon) icon.textContent = '+';
    }

    if (!btn) return;

    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');

      items.forEach(function (it) {
        var p = it.querySelector('.accordion-panel');
        var b = it.querySelector('.accordion-toggle');
        var ic = it.querySelector('.icon');
        it.classList.remove('open');
        if (p) p.style.maxHeight = null;
        if (b) b.setAttribute('aria-expanded', 'false');
        if (ic) ic.textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('open');
        if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.textContent = '-';
      }
    });
  });
});




const featured = document.getElementById('featured');
const thumbs = document.querySelectorAll('.thumb');
const dotsContainer = document.getElementById('dotsContainer');

// 1. Initialize Dots
thumbs.forEach((_, index) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

let currentIndex = 0;
// 2. Handle Thumbnail Clicks
thumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    updateGallery(index);
    currentIndex = index;
  });
});

function updateGallery(index) {
  // Update Main Image
  const targetSrc = thumbs[index].getAttribute('data-full');
  featured.src = targetSrc;

  // Update Active Classes
  thumbs.forEach(t => t.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  
  thumbs[index].classList.add('active');
  dots[index].classList.add('active');
}

// 3. Navigation Buttons (Optional enhancement)
document.getElementById('nextBtn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % thumbs.length;
  updateGallery(currentIndex);
});

document.getElementById('prevBtn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
  updateGallery(currentIndex);
});



// Update button text on subscription plan selection
const planRadios = document.querySelectorAll('input[name="plan"]');
const addToCartBtn = document.querySelector('.btn.w-100.mt-4');

function updateButtonText() {
  const singleSubChecked = document.getElementById('single-sub').checked;
  const doubleSubChecked = document.getElementById('double-sub').checked;
}

// Listen for plan changes
planRadios.forEach(radio => {
  radio.addEventListener('change', updateButtonText);
});

// Handle Add to Cart / Subscribe Now button click
if (addToCartBtn) {
  addToCartBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    const singleSubChecked = document.getElementById('single-sub').checked;
    const doubleSubChecked = document.getElementById('double-sub').checked;
    
    // Collect subscription plan data
    const plan = singleSubChecked ? 'single' : 'double';
    
    // Get selected fragrance(s)
    let fragrances = [];
    if (singleSubChecked) {
      const singleFragrance = document.querySelector('input[name="singleSUBfragrance"]:checked');
      if (singleFragrance) {
        fragrances.push(singleFragrance.nextElementSibling.nextElementSibling.textContent.trim());
      }
    } else if (doubleSubChecked) {
      const fragrance1 = document.querySelector('input[name="doubleSUBfragrance1"]:checked');
      const fragrance2 = document.querySelector('input[name="doubleSUBfragrance2"]:checked');
      if (fragrance1) {
        fragrances.push(fragrance1.nextElementSibling.nextElementSibling.textContent.trim());
      }
      if (fragrance2) {
        fragrances.push(fragrance2.nextElementSibling.nextElementSibling.textContent.trim());
      }
    }
    
    // Build URL with parameters
    const params = new URLSearchParams();
    params.append('plan', plan);
    params.append('fragrances', fragrances.join(', '));
    
    const url = `https://example.com/checkout?${params.toString()}`;
    
    // Open in new tab
    window.open(url, '_blank');
  });
}

document.getElementById('newsletterForm').addEventListener('submit', function(event) {
    // 1. Prevent the page from refreshing
    event.preventDefault();

    // 2. Collect the email address
    const emailValue = document.getElementById('newsletterEmail').value;

    // 3. Grab the consent text from the UI to keep the alert consistent
    const consentNotice = document.querySelector('.footer-newsletter .small').innerText;

    // 4. Throw the alert with an appropriate message
    alert(
        "Thank you for subscribing!\n\n" +
        "We have added " + emailValue + " to our list.\n\n" +
        "Note: " + consentNotice
    );

    // 5. Clear the form field so the user knows it was successful
    this.reset();
});

// Animate numbers when visible
document.addEventListener('DOMContentLoaded', function() {
  const numbers = document.querySelectorAll('.goal-num');
  let animated = false;

  function count() {
    if (animated) return;
    animated = true;

    numbers.forEach(num => {
      const target = parseInt(num.getAttribute('data-target'));
      let current = 0;
      const speed = Math.ceil(target / 100);

      const timer = setInterval(() => {
        current += speed;
        if (current >= target) {
          num.textContent = target + '%';
          clearInterval(timer);
        } else {
          num.textContent = current + '%';
        }
      }, 30);
    });
  }

  const goalsSection = document.getElementById('goals');
  if (!goalsSection) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        count();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(goalsSection);
});