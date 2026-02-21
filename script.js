// Portfolio Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinkItems = document.querySelectorAll('.nav-link');
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    const navLinksArray = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinksArray.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scrollToTop');

    function toggleScrollToTop() {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', toggleScrollToTop);

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation
            if (name && email && message) {
                // Show success message
                showNotification('Thank you for your message! I will get back to you soon.', 'success');
                
                // Reset form
                contactForm.reset();
            } else {
                showNotification('Please fill in all fields.', 'error');
            }
        });
    }

    // Notification System
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #00d4ff 0%, #00b8d4 100%)' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'};
            color: #121212;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 600;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.skill-card, .experience-card, .certificate-card, .project-card, .timeline-item, .contact-item'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add animate-in class styles
    const animateStyle = document.createElement('style');
    animateStyle.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(animateStyle);

    // Typing Effect for Hero Section
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Header Background on Scroll
    const header = document.querySelector('.header');
    
    function updateHeader() {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(18, 18, 18, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.background = 'rgba(18, 18, 18, 0.95)';
            header.style.boxShadow = 'none';
        }
    }

    window.addEventListener('scroll', updateHeader);

    // Parallax Effect for Hero Section
    const hero = document.querySelector('.hero');
    const orbs = document.querySelectorAll('.gradient-orb');

    function parallaxEffect() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 0.1;
            orb.style.transform = `translateY(${rate * speed}px)`;
        });
    }

    window.addEventListener('scroll', parallaxEffect);

    // Skill Card Hover Effect Enhancement
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Project Card Image Hover
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const icon = card.querySelector('.project-icon');
        
        card.addEventListener('mouseenter', function() {
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Initialize
    updateActiveLink();
    toggleScrollToTop();
    updateHeader();

    console.log('Portfolio website loaded successfully!');

    // AI Chatbox Functionality
    const chatWidget = document.getElementById('chatWidget');
    const chatFab = document.getElementById('chatFab');
    const chatToggle = document.getElementById('chatToggle');
    const chatBody = document.getElementById('chatBody');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendMessage = document.getElementById('sendMessage');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');

    // Toggle chat widget
    function toggleChat() {
        chatWidget.classList.toggle('active');
        chatFab.classList.toggle('hidden');
        if (chatWidget.classList.contains('active')) {
            chatInput.focus();
        }
    }

    chatFab.addEventListener('click', toggleChat);
    chatToggle.addEventListener('click', toggleChat);

    // AI Responses
    const aiResponses = {
        'skills': "Supriya is skilled in Java, C++, JavaScript, SQL, Angular, HTML, CSS, PHP, Hibernate, GitHub, Unit Testing, DBMS, and Data Structures. She also has excellent soft skills including Quick Learning, Communication, Leadership, Creativity, and Teamwork! 💪",
        'projects': "Supriya has worked on several impressive projects:\n\n1. Food Delivery System - Online ordering platform\n2. Online Attendance Management System - Real-time tracking\n3. Chat App - Secure messaging application\n\nClick on any project card to learn more! 🚀",
        'contact': "You can reach Supriya through:\n\n📧 Email: supriyakashid2002@gmail.com\n📱 Phone: +91 9356471437\n📍 Location: Pune, India\n💼 LinkedIn: linkedin.com/in/supriya-kashid\n🐙 GitHub: github.com/KashidSupriya\n\nOr use the contact form on this page! 😊",
        'experience': "Supriya has valuable experience:\n\n💼 Software Development Intern at Nexanova Protech (2024-2025)\n🎓 Softskill Training at Barclays (2023)\n\nShe strengthened her problem-solving, debugging, and application development skills during these experiences!",
        'certificates': "Supriya has earned several certifications:\n\n✅ C++ Programming\n✅ Full Stack Web Development (Prepinsta)\n✅ Data Structures\n\nClick on any certificate to learn more! 📜",
        'education': "Supriya's educational background:\n\n🎓 B.Tech in Computer Science Engineering (2024)\n🎓 Diploma in Computer Engineering (2021)\n🎓 SSC (2018)\n\nShe has a strong foundation in computer science! 📚",
        'default': "I'm here to help! You can ask me about Supriya's:\n• Skills and Technologies\n• Projects\n• Experience\n• Certificates\n• Education\n• Contact Information\n\nWhat would you like to know? 🤔"
    };

    function getAIResponse(message) {
        const lowerMsg = message.toLowerCase();
        
        if (lowerMsg.includes('skill') || lowerMsg.includes('java') || lowerMsg.includes('programming') || lowerMsg.includes('code')) {
            return aiResponses.skills;
        } else if (lowerMsg.includes('project') || lowerMsg.includes('food') || lowerMsg.includes('attendance') || lowerMsg.includes('chat')) {
            return aiResponses.projects;
        } else if (lowerMsg.includes('contact') || lowerMsg.includes('email') || lowerMsg.includes('phone') || lowerMsg.includes('reach')) {
            return aiResponses.contact;
        } else if (lowerMsg.includes('experience') || lowerMsg.includes('intern') || lowerMsg.includes('work') || lowerMsg.includes('job')) {
            return aiResponses.experience;
        } else if (lowerMsg.includes('certificate') || lowerMsg.includes('certified') || lowerMsg.includes('course')) {
            return aiResponses.certificates;
        } else if (lowerMsg.includes('education') || lowerMsg.includes('degree') || lowerMsg.includes('college') || lowerMsg.includes('study')) {
            return aiResponses.education;
        } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
            return "Hello! 👋 Welcome to Supriya's portfolio! I'm here to answer any questions you have about her skills, projects, experience, or how to get in touch. What would you like to know?";
        } else if (lowerMsg.includes('thank')) {
            return "You're welcome! 😊 Feel free to reach out if you have any more questions. Have a great day!";
        } else if (lowerMsg.includes('bye') || lowerMsg.includes('goodbye')) {
            return "Goodbye! 👋 Thanks for visiting Supriya's portfolio. Have a wonderful day!";
        } else {
            return aiResponses.default;
        }
    }

    function addMessage(text, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        // Convert newlines to HTML breaks
        const formattedText = text.replace(/\n/g, '<br>');
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${formattedText}</p>
            </div>
            <span class="message-time">${time}</span>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function handleSendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatInput.value = '';
            
            // Show typing indicator
            setTimeout(() => {
                const response = getAIResponse(message);
                addMessage(response, false);
            }, 500 + Math.random() * 500);
        }
    }

    sendMessage.addEventListener('click', handleSendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });

    // Suggestion buttons
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            addMessage(question, true);
            
            setTimeout(() => {
                const response = getAIResponse(question);
                addMessage(response, false);
            }, 500);
        });
    });

    // Show chat FAB after 3 seconds
    setTimeout(() => {
        if (!chatWidget.classList.contains('active')) {
            chatFab.style.animation = 'bounce 1s ease';
        }
    }, 3000);
});
