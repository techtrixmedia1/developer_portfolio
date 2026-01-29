// ======================== */
// Mobile Menu Toggle */
// ======================== */

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ======================== */
// Contact Form Handler */
// ======================== */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // Basic validation
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }

        // Construct mailto URL
        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoUrl = `mailto:iabdulaziz9@outlook.com?subject=${subject}&body=${body}`;

        // Open email client
        window.location.href = mailtoUrl;

        // Show success message
        showNotification('Opening your email client... Please send the message!', 'success');

        // Reset form
        this.reset();
    });
}

// ======================== */
// Notification System */
// ======================== */

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ======================== */
// Scroll Animation for Elements */
// ======================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skill cards and project cards
document.querySelectorAll('.skill-card, .project-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ======================== */
// Add Some Interactivity to Project Cards */
// ======================== */

document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('mouseover', function () {
        this.closest('.project-card').style.transform = 'translateY(-10px)';
    });

    link.addEventListener('mouseout', function () {
        this.closest('.project-card').style.transform = 'translateY(0)';
    });
});

// ======================== */
// Typing Animation for Hero */
// ======================== */

function createTypingAnimation() {
    const text = 'Passionate in Creating Management Systems and Web solutions for you';
    const element = document.querySelector('.hero-text p');

    if (element) {
        element.textContent = '';
        let index = 0;

        function type() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, 50);
            }
        }

        // Start typing animation when page loads
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', type);
        } else {
            type();
        }
    }
}

createTypingAnimation();

// ======================== */
// Particle Background Effect (Optional) */
// ======================== */

function initializeBackgroundEffect() {
    const hero = document.querySelector('.hero');

    if (hero && !hero.querySelector('canvas')) {
        // You can add a canvas-based particle effect here if desired
        // This is optional and can be enabled later
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeBackgroundEffect();
    });
} else {
    initializeBackgroundEffect();
}

// ======================== */
// Add animation to CSS */
// ======================== */

const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(400px);
        }
    }
`;
document.head.appendChild(style);

// ======================== */
// Image Modal Functionality */
// ======================== */

function createImageModal() {
    // Create modal elements
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <img class="modal-image" src="" alt="">
            <button class="modal-close">&times;</button>
        </div>
    `;

    // Add modal to body
    document.body.appendChild(modal);

    // Get modal elements
    const modalImage = modal.querySelector('.modal-image');
    const modalClose = modal.querySelector('.modal-close');
    const modalOverlay = modal.querySelector('.modal-overlay');

    // Function to open modal
    function openModal(imgSrc, imgAlt) {
        modalImage.src = imgSrc;
        modalImage.alt = imgAlt;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    // Function to close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Add click event to project images
    document.querySelectorAll('.project-image img').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            openModal(img.src, img.alt);
        });
    });

    // Close modal events
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Initialize modal when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createImageModal);
} else {
    createImageModal();
}

console.log('Portfolio script loaded successfully!');
