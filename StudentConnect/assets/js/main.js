// Tab functionality for How It Works section
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all feature cards, steps, and portal cards
    document.querySelectorAll('.feature-card, .step, .portal-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});


// Billing toggle - monthly / annual pricing
function toggleBilling() {
    const isAnnual = document.getElementById('billingToggle').checked;
    document.querySelectorAll('.price-amount[data-monthly]').forEach(el => {
        const val = isAnnual
            ? parseInt(el.dataset.annual).toLocaleString()
            : parseInt(el.dataset.monthly).toLocaleString();
        el.textContent = val;
    });
    document.querySelectorAll('.price-period').forEach(el => {
        if (el.textContent.includes('month') || el.textContent.includes('Always')) return;
    });
    // Update period labels
    document.querySelectorAll('.pricing-card .price-period').forEach(el => {
        if (el.textContent !== 'Always') {
            el.textContent = isAnnual ? '/month (billed annually)' : '/month';
        }
    });
}
