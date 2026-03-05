// Carousel functionality
const carousel = document.querySelector('.carousel');
const carouselImages = document.querySelectorAll('.carousel-image');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;

// Function to show image at specific index
function showImage(index) {
    if (index >= carouselImages.length) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = carouselImages.length - 1;
    } else {
        currentIndex = index;
    }

    // Remove active class from all images and dots
    carouselImages.forEach(img => img.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Add active class to current image and dot
    carouselImages[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
}

// Next button click
nextBtn.addEventListener('click', () => {
    showImage(currentIndex + 1);
});

// Previous button click
prevBtn.addEventListener('click', () => {
    showImage(currentIndex - 1);
});

// Dot click functionality
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showImage(index);
    });
});

// Auto-advance carousel every 5 seconds
setInterval(() => {
    showImage(currentIndex + 1);
}, 5000);

// Dropdown menu functionality
const dropdownBtn = document.querySelector('.dropdown-btn');
const dropdownMenu = document.querySelector('.dropdown-menu');

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const dropdown = document.querySelector('.dropdown');
    if (!dropdown.contains(e.target)) {
        dropdownMenu.style.display = 'none';
    }
});

// Button click handlers
const customQuoteBtn = document.querySelector('.btn-primary');
const technicalSpecsBtn = document.querySelector('.btn-secondary');

customQuoteBtn.addEventListener('click', () => {
    alert('Get Custom Quote functionality - This would open a form or modal');
});

technicalSpecsBtn.addEventListener('click', () => {
    alert('View Technical Specs - This would navigate to detailed specs page');
});

// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Download Technical Datasheet functionality
const downloadBtn = document.querySelector('.btn-download');
if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        // Simulate downloading a datasheet
        // In a real app, this would trigger a server download
        const link = document.createElement('a');
        link.href = '#'; // Replace with actual file URL
        link.download = 'MANGALAM_HDPE_Pipes_Technical_Datasheet.pdf';
        link.textContent = 'Download starting...';
        
        // Show user feedback
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = '⬇ Downloading...';
        downloadBtn.disabled = true;
        
        // Simulate download delay
        setTimeout(() => {
            downloadBtn.textContent = originalText;
            downloadBtn.disabled = false;
            alert('Technical datasheet download initiated! (Note: Replace the link href with your actual PDF file)');
        }, 1500);
    });
}

// FAQ Accordion functionality
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach((question, index) => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });

    // Open first FAQ item by default
    if (index === 0) {
        question.parentElement.classList.add('active');
    }
});

// Catalogue Form functionality
const catalogueForm = document.getElementById('catalogueForm');
if (catalogueForm) {
    catalogueForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = catalogueForm.querySelector('input[type="email"]');
        const email = emailInput.value;

        // Show success message
        const button = catalogueForm.querySelector('button');
        const originalText = button.textContent;
        button.textContent = 'Sending...';
        button.disabled = true;

        // Simulate sending email
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            alert(`Catalogue request sent to: ${email}\nWe will email you the catalogue shortly!`);
            emailInput.value = '';
        }, 1500);
    });
}

// Applications Carousel functionality
const prevAppBtn = document.querySelector('.prev-app');
const nextAppBtn = document.querySelector('.next-app');
const appCarousel = document.querySelector('.applications-carousel');

let appScrollPosition = 0;

if (prevAppBtn && nextAppBtn && appCarousel) {
    const cardWidth = appCarousel.querySelector('.application-card').offsetWidth;
    const gap = 25;
    const cardWithGap = cardWidth + gap;

    nextAppBtn.addEventListener('click', () => {
        appScrollPosition += cardWithGap;
        const maxScroll = appCarousel.scrollWidth - appCarousel.parentElement.offsetWidth;
        if (appScrollPosition > maxScroll) {
            appScrollPosition = maxScroll;
        }
        appCarousel.style.transform = `translateX(-${appScrollPosition}px)`;
    });

    prevAppBtn.addEventListener('click', () => {
        appScrollPosition -= cardWithGap;
        if (appScrollPosition < 0) {
            appScrollPosition = 0;
        }
        appCarousel.style.transform = `translateX(-${appScrollPosition}px)`;
    });
}

// Manufacturing Process Tab functionality
const processTabs = document.querySelectorAll('.process-tab');
const processTabContents = document.querySelectorAll('.process-tab-content');

processTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.getAttribute('data-tab');

        // Remove active class from all tabs and contents
        processTabs.forEach(t => t.classList.remove('active'));
        processTabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked tab and corresponding content
        tab.classList.add('active');
        const activeContent = document.getElementById(tabName);
        if (activeContent) {
            activeContent.classList.add('active');
        }
    });
});

// Portfolio Cards Learn More buttons
const learnMoreBtns = document.querySelectorAll('.btn-learn-more');
learnMoreBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const cardTitle = btn.closest('.portfolio-card').querySelector('h3').textContent;
        alert(`Learn more about: ${cardTitle}\n\nThis would navigate to a detailed product page.`);
    });
});

// Talk to an Expert button
const expertBtn = document.querySelector('.btn-expert');
if (expertBtn) {
    expertBtn.addEventListener('click', () => {
        alert('Opening expert consultation form...\n\nThis would open a contact form or chat widget to connect with our experts.');
    });
}

// Download Links functionality
const downloadLinks = document.querySelectorAll('.download-link');
downloadLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const resourceName = link.closest('.resource-item').querySelector('h4').textContent;
        alert(`Downloading: ${resourceName}\n\nThis would initiate a PDF download.`);
    });
});

// Contact Form functionality
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = contactForm.querySelector('input[placeholder="Full Name"]').value;
        const companyName = contactForm.querySelector('input[placeholder="Company Name"]').value;
        const email = contactForm.querySelector('input[placeholder="Email Address"]').value;
        const phone = contactForm.querySelector('input[placeholder="7003026616"]').value;

        // Show success message
        const button = contactForm.querySelector('button');
        const originalText = button.textContent;
        button.textContent = 'Sending...';
        button.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            alert(`Thank you, ${fullName}!\n\nYour request has been submitted.\nWe will contact you at ${email} shortly with a custom quote.`);
            contactForm.reset();
        }, 1500);
    });
}
