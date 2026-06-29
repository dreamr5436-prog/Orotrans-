// Navigation toggle for mobile
const navToggle = document.getElementById('navtoggle');
const navLinks = document.querySelector('.navlinks');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  document.querySelectorAll('.navlinks a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// Verify page functionality
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultDiv = document.getElementById('result');

if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    
    if (!query) {
      resultDiv.classList.remove('show');
      return;
    }

    // Simulate verification (in real app, this would call an API)
    setTimeout(() => {
      simulateVerification(query);
    }, 500);
  });
}

function simulateVerification(text) {
  const resultDiv = document.getElementById('result');
  
  // Mock verification logic
  const isVerified = text.length > 10 && text.includes(' ');
  
  if (isVerified) {
    resultDiv.innerHTML = `
      <div class="result-verified">
        <div class="badge-ok">✓ Verified</div>
        <div class="result-row">
          <span>Language Detected:</span>
          <span>English</span>
        </div>
        <div class="result-row">
          <span>Confidence Level:</span>
          <span>98.7%</span>
        </div>
        <div class="result-row">
          <span>Certificate Hash:</span>
          <span>0x7a4c...8f2b</span>
        </div>
        <div class="result-row">
          <span>Verified On:</span>
          <span>${new Date().toLocaleDateString()}</span>
        </div>
      </div>
    `;
  } else {
    resultDiv.innerHTML = `
      <div class="result-notfound">
        <div class="badge-no">✗ Unverified</div>
        <p>We couldn't verify this content. Please ensure your text is at least 11 characters and contains a complete sentence.</p>
      </div>
    `;
  }
  
  resultDiv.classList.add('show');
}

// Smooth scroll behavior for section links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});
