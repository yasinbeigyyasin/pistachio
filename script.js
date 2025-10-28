// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuClose = document.querySelector('.mobile-menu-close');
const menuOverlay = document.querySelector('.menu-overlay');

function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);
mobileMenuClose.addEventListener('click', toggleMobileMenu);
menuOverlay.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking on a link
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', toggleMobileMenu);
});

// Set current date in price chart
const now = new Date();
const options = { year: 'numeric', month: 'long', day: 'numeric' };
document.getElementById('current-date').textContent = now.toLocaleDateString('fa-IR', options);

// Scroll Animation Functionality
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-left, .animate-fade-in-right, .animate-scale-in');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate-active');
        }
    });
}

// Initialize animations on load
window.addEventListener('load', function() {
    animateOnScroll();
});

// Scroll event listener for animations
window.addEventListener('scroll', animateOnScroll);

// Smooth scrolling for anchor links - Updated for larger fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            // Calculate header height for offset (now 100px)
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Chart.js Implementation
const ctx = document.getElementById('pistachioChart').getContext('2d');

// Sample data for the chart
const months = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
const prices = [320, 340, 360, 380, 400, 420, 410, 390, 370, 350, 330, 340];

const pistachioChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: months,
        datasets: [{
            label: 'قیمت پسته (هزار تومان)',
            data: prices,
            borderColor: '#2e7d32',
            backgroundColor: 'rgba(46, 125, 50, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#2e7d32',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    color: '#f5f5f5',
                    font: {
                        family: 'Vazirmatn, sans-serif'
                    }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(26, 26, 26, 0.9)',
                titleColor: '#2e7d32',
                bodyColor: '#f5f5f5',
                borderColor: '#2e7d32',
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: false
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: '#b0b0b0',
                    font: {
                        family: 'Vazirmatn, sans-serif'
                    }
                }
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: '#b0b0b0',
                    font: {
                        family: 'Vazirmatn, sans-serif'
                    }
                }
            }
        }
    }
});

// Active Menu Item Management - Fixed: No hardcoded active class
function setActiveMenuItem() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a, .mobile-nav a');
    
    let currentSection = '';
    
    // Get the current scroll position with offset for fixed header
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Remove active class from all links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current section links
    if (currentSection) {
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
}

// Set active menu item on scroll and page load
window.addEventListener('scroll', setActiveMenuItem);
window.addEventListener('load', setActiveMenuItem);

// Prevent initial zoom and ensure proper viewport
function preventInitialZoom() {
    let viewport = document.querySelector("meta[name=viewport]");
    if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
    }
    
    // Reset any potential zoom
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(function() {
            document.body.style.zoom = "1";
        }, 10);
    });
}

// Call this function
preventInitialZoom();

// Additional fix for touch devices
document.addEventListener('touchstart', function() {}, {passive: true});

// Prevent double-tap zoom on mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Prevent horizontal scroll on mobile
function preventHorizontalScroll() {
    document.addEventListener('touchmove', function(e) {
        if (e.touches.length > 1) return; // Allow zoom
        if (Math.abs(e.touches[0].pageX - startX) > Math.abs(e.touches[0].pageY - startY)) {
            e.preventDefault();
        }
    }, { passive: false });
    
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].pageX;
        startY = e.touches[0].pageY;
    });
}

// Call this function on load
window.addEventListener('load', function() {
    preventHorizontalScroll();
    
    // Additional check for overflow
    setTimeout(function() {
        if (document.documentElement.scrollWidth > window.innerWidth) {
            document.body.style.overflowX = 'hidden';
        }
    }, 100);
});

// Reset body width on resize
window.addEventListener('resize', function() {
    document.body.style.overflowX = 'hidden';
    setTimeout(function() {
        document.body.style.overflowX = '';
    }, 100);
});