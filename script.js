
  {
    "imports": {
      "@google/generative-ai": "https://esm.run/@google/generative-ai"
    }
  }



tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Montserrat', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['Orbitron', 'monospace'],
      },
      colors: {
        gold: '#D4AF37',
        platinum: '#E5E4E2',
        onyx: '#0F0F0F',
        sapphire: '#0F52BA',
        emerald: '#50C878',
        neon: {
          cyan: '#00f5ff',
          magenta: '#ff00ff',
          green: '#00ff41',
          pink: '#ff0080',
          blue: '#0080ff',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 5s infinite',
        'slide-in-left': 'slideInLeft 1s cubic-bezier(0.230, 1.000, 0.320, 1.000) both',
        'slide-in-left-delayed': 'slideInLeft 1s cubic-bezier(0.230, 1.000, 0.320, 1.000) both',
        'fade-in-left': 'fadeInLeft 0.8s cubic-bezier(0.230, 1.000, 0.320, 1.000) both',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'matrix': 'matrix 20s linear infinite',
        'hologram': 'hologram 3s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite',
        'world-class-entrance': 'worldClassEntrance 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) both',
      }
    }
  }
}



    function convertToGithub() {
      let url = document.getElementById("inputUrl").value.trim();
      let output = url.replace(/raw\.githubusercontent\.com|api\.github\.com|github\.com/g, "github.com");
      document.getElementById("outputUrl").value = output;
    }

    function convertToRaw() {
      let url = document.getElementById("inputUrl").value.trim();
      let rawUrl = url
        .replace("https://github.com/", "https://raw.githubusercontent.com/")
        .replace("/blob/", "/");
      rawUrl = rawUrl.replace(/api\.github\.com|github\.com|raw\.githubusercontent\.com/g, "raw.githubusercontent.com");
      document.getElementById("outputUrl").value = rawUrl;
    }

    function convertToApi() {
      let url = document.getElementById("inputUrl").value.trim();
      let match = url.match(/github\.com\/([^\/]+)\/([^\/]+)(\/|$)/);
      if (match) {
        let user = match[1];
        let repo = match[2];
        let apiUrl = `https://api.github.com/repos/${user}/${repo}`;
        document.getElementById("outputUrl").value = apiUrl;
      } else {
        document.getElementById("outputUrl").value = "URL tidak valid untuk API.";
      }
    }
  


    function obfuscate() {
      const inputCode = document.getElementById('inputCode').value;
      const uploadFile = document.getElementById('uploadFile').files[0];

      if (uploadFile) {
        const reader = new FileReader();
        reader.onload = function (e) {
          const fileContent = e.target.result;
          performObfuscation(fileContent);
        };
        reader.readAsText(uploadFile);
      } else if (inputCode) {
        performObfuscation(inputCode);
      } else {
        alert("Masukkan kode atau unggah file untuk diobfuscate!");
      }
    }

    function performObfuscation(code) {
      const obfuscationResult = JavaScriptObfuscator.obfuscate(code, {
        compact: true,
        controlFlowFlattening: true,
        deadCodeInjection: true,
        debugProtection: true,
        selfDefending: true,
        stringArray: true,
        stringArrayEncoding: ['rc4'],  // Gunakan RC4 atau algoritma lebih kuat (kustom).
        stringArrayThreshold: 1,
        unicodeEscapeSequence: true,
        numbersToExpressions: true,
        simplify: true
      });

      const obfuscatedCode = obfuscationResult.getObfuscatedCode();
      document.getElementById('outputCode').textContent = obfuscatedCode;
      document.getElementById('downloadBtn').style.display = 'inline-block';
      window.obfuscatedCodeToDownload = obfuscatedCode;
    }

    function downloadFile() {
      const blob = new Blob([window.obfuscatedCodeToDownload], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'obfuscated_code.js';
      a.click();
      URL.revokeObjectURL(url);
    }
  


    document.addEventListener('DOMContentLoaded', function() {
      particlesJS('particles-js', {
        "particles": {
          "number": {
            "value": 100,
            "density": {
              "enable": true,
              "value_area": 800
            }
          },
          "color": {
            "value": "#8b5cf6"
          },
          "shape": {
            "type": "circle",
            "stroke": {
              "width": 0,
              "color": "#000000"
            },
            "polygon": {
              "nb_sides": 5
            }
          },
          "opacity": {
            "value": 0.5,
            "random": true,
            "anim": {
              "enable": true,
              "speed": 1,
              "opacity_min": 0.1,
              "sync": false
            }
          },
          "size": {
            "value": 3,
            "random": true,
            "anim": {
              "enable": true,
              "speed": 2,
              "size_min": 0.1,
              "sync": false
            }
          },
          "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#8b5cf6",
            "opacity": 0.4,
            "width": 1
          },
          "move": {
            "enable": true,
            "speed": 1,
            "direction": "none",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
              "enable": true,
              "rotateX": 600,
              "rotateY": 1200
            }
          }
        },
        "interactivity": {
          "detect_on": "canvas",
          "events": {
            "onhover": {
              "enable": true,
              "mode": "grab"
            },
            "onclick": {
              "enable": true,
              "mode": "push"
            },
            "resize": true
          },
          "modes": {
            "grab": {
              "distance": 140,
              "line_linked": {
                "opacity": 1
              }
            },
            "bubble": {
              "distance": 400,
              "size": 40,
              "duration": 2,
              "opacity": 8,
              "speed": 3
            },
            "repulse": {
              "distance": 200,
              "duration": 0.4
            },
            "push": {
              "particles_nb": 4
            },
            "remove": {
              "particles_nb": 2
            }
          }
        },
        "retina_detect": true
      });
    });
  


// Intro Animation Control
let introTimeout;

function startIntroAnimation() {
  introTimeout = setTimeout(() => {
    hideIntro();
  }, 6500); // Auto hide after 6.5 seconds
}

function hideIntro() {
  const introScreen = document.getElementById('introScreen');
  const mainWebsite = document.getElementById('mainWebsite');

  introScreen.classList.add('hidden');

  setTimeout(() => {
    mainWebsite.classList.add('show');
    startScrollAnimations();
  }, 500);
}

// Skip button functionality
document.getElementById('skipButton').addEventListener('click', () => {
  clearTimeout(introTimeout);
  hideIntro();
});

// Start intro animation when page loads
window.addEventListener('load', () => {
  startIntroAnimation();
});

// Navigation functionality
function navigateToSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.classList.remove('active');
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update navigation
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.remove('active');
  });

  const activeNavItem = document.querySelector(`[data-section="${sectionId}"]`);
  if (activeNavItem) {
    activeNavItem.classList.add('active');
  }

  // Trigger animations for the new section
  triggerSectionAnimations(sectionId);
}

// Trigger animations for specific sections
function triggerSectionAnimations(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  // Reset animations
  const animatedElements = section.querySelectorAll('.animate, .animate-from-left, .animate-from-left-delayed');
  animatedElements.forEach((element, index) => {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = null;
    
    // Add staggered delay
    if (element.classList.contains('animate')) {
      element.style.animationDelay = `${index * 0.1}s`;
    }
  });
}

// Scroll animations
function startScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, observerOptions);

  // Observe all animated elements
  const animatedElements = document.querySelectorAll('.animate-from-left, .animate-from-left-delayed, .scroll-reveal');
  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

// Toggle description functionality
function toggleDesc(id) {
  const element = document.getElementById(id);
  const button = element.previousElementSibling;
  const icon = button.querySelector('i');

  if (element.classList.contains('hidden')) {
    element.classList.remove('hidden');
    icon.classList.remove('fa-chevron-down');
    icon.classList.add('fa-chevron-up');
  } else {
    element.classList.add('hidden');
    icon.classList.remove('fa-chevron-up');
    icon.classList.add('fa-chevron-down');
  }
}

// Copy to clipboard functionality
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    // Show success message
    showNotification('Number copied to clipboard!', 'success');
  }).catch(() => {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showNotification('Number copied to clipboard!', 'success');
  });
}

// Open YouTube video
function openYoutube(url) {
  window.open(url, '_blank');
}

// Show notification
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg text-white font-medium transition-all duration-300 transform translate-x-full`;

  if (type === 'success') {
    notification.classList.add('bg-emerald');
  } else if (type === 'error') {
    notification.classList.add('bg-red-500');
  } else {
    notification.classList.add('bg-sapphire');
  }

  notification.innerHTML = `
    <div class="flex items-center">
      <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'} mr-2"></i>
      ${message}
    </div>
  `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.classList.remove('translate-x-full');
  }, 100);

  // Animate out and remove
  setTimeout(() => {
    notification.classList.add('translate-x-full');
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Enhanced hover effects
document.addEventListener('DOMContentLoaded', () => {
  // Add hover effects to cards
  const cards = document.querySelectorAll('.world-class-partner-card, .world-class-product-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Add parallax effect to floating diamonds
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const diamonds = document.querySelectorAll('.diamond');
    
    diamonds.forEach((diamond, index) => {
      const speed = 0.5 + (index * 0.1);
      diamond.style.transform = `translateY(${scrolled * speed}px) rotate(45deg)`;
    });
  });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  const sections = ['home', 'about', 'partners', 'products', 'payment', 'social', 'coding', 'ai'];
  const currentSection = document.querySelector('.section.active').id;
  const currentIndex = sections.indexOf(currentSection);

  if (e.key === 'ArrowLeft' && currentIndex > 0) {
    navigateToSection(sections[currentIndex - 1]);
  } else if (e.key === 'ArrowRight' && currentIndex < sections.length - 1) {
    navigateToSection(sections[currentIndex + 1]);
  }
});

// Performance optimization
window.addEventListener('load', () => {
  // Preload images
  const images = [
    '/placeholder.svg?height=160&width=160'
  ];

  images.forEach(src => {
    const img = new Image();
    img.src = src;
  });
});

// Add smooth scrolling for better UX
document.documentElement.style.scrollBehavior = 'smooth';

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Add entrance animations to cards with staggered delays
  const cards = document.querySelectorAll('.world-class-partner-card, .world-class-product-card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add('animate');
  });
});
