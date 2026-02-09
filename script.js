// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// ==================== Navbar Scroll Effect ====================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ==================== Active Navigation Link ====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveNav() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveNav);
window.addEventListener('load', setActiveNav);

// ==================== Dashboard Loading ====================
function loadDashboard() {
    const dashboardUrl = document.getElementById('dashboardUrl').value.trim();
    const dashboardFrame = document.getElementById('dashboardFrame');
    const placeholder = document.getElementById('dashboardPlaceholder');
    
    if (!dashboardUrl) {
        alert('Please enter a dashboard URL');
        return;
    }
    
    // Validate URL
    try {
        new URL(dashboardUrl);
    } catch (e) {
        alert('Please enter a valid URL');
        return;
    }
    
    // Show loading state
    placeholder.innerHTML = `
        <div class="mb-4">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
        <h4 class="fw-bold mb-3">Loading Dashboard...</h4>
        <p class="text-muted">Please wait while we load your analytics dashboard</p>
    `;
    
    // Load dashboard
    setTimeout(() => {
        dashboardFrame.src = dashboardUrl;
        dashboardFrame.style.display = 'block';
        placeholder.style.display = 'none';
        
        // Handle iframe load error
        dashboardFrame.onerror = () => {
            placeholder.style.display = 'block';
            placeholder.innerHTML = `
                <div class="mb-4">
                    <i class="bi bi-exclamation-triangle text-warning" style="font-size: 4rem;"></i>
                </div>
                <h4 class="fw-bold mb-3">Unable to Load Dashboard</h4>
                <p class="text-muted mb-4">
                    The URL may not allow embedding or requires authentication.
                    Please check the URL and try again.
                </p>
                <button class="btn btn-primary" onclick="resetDashboard()">
                    <i class="bi bi-arrow-clockwise me-2"></i> Try Again
                </button>
            `;
            dashboardFrame.style.display = 'none';
        };
    }, 1000);
}

function resetDashboard() {
    const dashboardFrame = document.getElementById('dashboardFrame');
    const placeholder = document.getElementById('dashboardPlaceholder');
    
    dashboardFrame.src = '';
    dashboardFrame.style.display = 'none';
    placeholder.style.display = 'block';
    placeholder.innerHTML = `
        <div class="mb-4">
            <i class="bi bi-bar-chart-fill text-primary" style="font-size: 4rem;"></i>
        </div>
        <h4 class="fw-bold mb-3">Interactive Dashboard</h4>
        <p class="text-muted mb-4">
            Enter your Tableau Public or dashboard URL to display the analytics
        </p>
        <div class="input-group mb-3" style="max-width: 500px; margin: 0 auto;">
            <input type="text" 
                   class="form-control" 
                   id="dashboardUrl" 
                   placeholder="Enter dashboard URL...">
            <button class="btn btn-primary" onclick="loadDashboard()">
                <i class="bi bi-play-circle me-2"></i> Load
            </button>
        </div>
        <small class="text-muted">Example: Tableau Public, Power BI, or custom dashboard URL</small>
    `;
    document.getElementById('dashboardUrl').value = '';
}

// ==================== Video Loading ====================
function playVideo() {
    const videoUrl = document.getElementById('videoUrl').value.trim();
    const videoThumbnail = document.getElementById('videoThumbnail');
    const videoOverlay = document.getElementById('videoOverlay');
    const storyVideo = document.getElementById('storyVideo');
    
    if (!videoUrl) {
        alert('Please enter a video URL');
        return;
    }
    
    // Check if it's a YouTube URL
    if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
        let videoId = '';
        if (videoUrl.includes('youtube.com')) {
            videoId = videoUrl.split('v=')[1];
            const ampersandPosition = videoId.indexOf('&');
            if (ampersandPosition !== -1) {
                videoId = videoId.substring(0, ampersandPosition);
            }
        } else {
            videoId = videoUrl.split('/').pop();
        }
        
        const embedUrl = `https://www.youtube.com/embed/${videoId}`;
        const iframe = document.createElement('iframe');
        iframe.src = embedUrl;
        iframe.className = 'w-100 rounded-4';
        iframe.style.height = '500px';
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('frameborder', '0');
        
        videoThumbnail.style.display = 'none';
        videoOverlay.style.display = 'none';
        storyVideo.style.display = 'none';
        
        const container = document.querySelector('.video-container');
        const existingIframe = container.querySelector('iframe');
        if (existingIframe) {
            existingIframe.remove();
        }
        container.insertBefore(iframe, container.firstChild);
    } 
    // Check if it's a Vimeo URL
    else if (videoUrl.includes('vimeo.com')) {
        const videoId = videoUrl.split('/').pop();
        const embedUrl = `https://player.vimeo.com/video/${videoId}`;
        const iframe = document.createElement('iframe');
        iframe.src = embedUrl;
        iframe.className = 'w-100 rounded-4';
        iframe.style.height = '500px';
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('frameborder', '0');
        
        videoThumbnail.style.display = 'none';
        videoOverlay.style.display = 'none';
        storyVideo.style.display = 'none';
        
        const container = document.querySelector('.video-container');
        const existingIframe = container.querySelector('iframe');
        if (existingIframe) {
            existingIframe.remove();
        }
        container.insertBefore(iframe, container.firstChild);
    }
    // Direct video file
    else if (videoUrl.endsWith('.mp4') || videoUrl.endsWith('.webm') || videoUrl.endsWith('.ogg')) {
        storyVideo.querySelector('source').src = videoUrl;
        storyVideo.load();
        storyVideo.style.display = 'block';
        storyVideo.play();
        
        videoThumbnail.style.display = 'none';
        videoOverlay.style.display = 'none';
    } else {
        alert('Please enter a valid YouTube, Vimeo, or direct video URL');
    }
}

function loadVideo() {
    playVideo();
}

// ==================== Contact Form ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        
        // Show success message
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="bi bi-check-circle me-2"></i> Message Sent!';
        submitButton.disabled = true;
        submitButton.classList.remove('btn-primary');
        submitButton.classList.add('btn-success');
        
        // Reset form after 2 seconds
        setTimeout(() => {
            contactForm.reset();
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            submitButton.classList.remove('btn-success');
            submitButton.classList.add('btn-primary');
        }, 2000);
    });
}

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.card, .timeline-item').forEach(el => {
    observer.observe(el);
});

// ==================== Stat Counter Animation ====================
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.innerHTML = value.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = entry.target;
            const text = target.innerText;
            const number = parseInt(text.replace(/[^0-9]/g, ''));
            if (!isNaN(number)) {
                target.classList.add('animated');
                animateValue(target, 0, number, 2000);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number, .metric-value, h3.fw-bold').forEach(stat => {
    statsObserver.observe(stat);
});

// ==================== Mobile Menu ====================
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

if (navbarToggler) {
    navbarToggler.addEventListener('click', () => {
        navbarCollapse.classList.toggle('show');
    });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
    }
});

// ==================== Preloader ====================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ==================== Scroll to Top Button ====================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
scrollTopBtn.className = 'scroll-to-top btn btn-primary rounded-circle';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Initialize Tooltips (Bootstrap) ====================
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// ==================== Console Message ====================
console.log('%c🚗 E-CarStart Analytics Platform', 'color: #4F46E5; font-size: 20px; font-weight: bold;');
console.log('%cWelcome to the future of EV analytics!', 'color: #10B981; font-size: 14px;');
console.log('%c⚡ Powered by advanced data analytics and machine learning', 'color: #64748B; font-size: 12px;');