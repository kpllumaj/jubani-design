
        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger);

        // Initialize EmailJS
        (function(){
            emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
        })();

        // Page Management
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            // Find and activate the corresponding nav link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                if (link.textContent.toLowerCase().includes(pageId.replace('-', ' '))) {
                    link.classList.add('active');
                }
            });
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Animate page content
            animatePageContent();
        }

        // Animate page content
        function animatePageContent() {
            // Animate page titles
            gsap.fromTo(".page.active .page-title", 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
            );
            
            // Animate page subtitles
            gsap.fromTo(".page.active .page-subtitle", 
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: "power3.out" }
            );
            
            // Animate masonry items
            gsap.fromTo(".page.active .masonry-item", 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, delay: 0.3, ease: "power3.out" }
            );

            // Animate CTA section
            gsap.fromTo(".page.active .cta-section", 
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: "power3.out" }
            );
            
            // Animate service cards
            gsap.fromTo(".page.active .service-card", 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, delay: 0.3, ease: "power3.out" }
            );
            
            // Animate gallery items
            gsap.fromTo(".page.active .gallery-item", 
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, delay: 0.3, ease: "power3.out" }
            );
            
            // Animate about content
            gsap.fromTo(".page.active .about-content", 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, stagger: 0.2, delay: 0.3, ease: "power3.out" }
            );
            
            // Animate contact form
            gsap.fromTo(".page.active .contact-form", 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power3.out" }
            );
        }

        // Loading animation
        gsap.timeline()
            .to(".logo-animation", {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                ease: "power3.out"
            })
            .to(".loading-screen", {
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",
                onComplete: () => {
                    document.querySelector('.loading-screen').style.display = 'none';
                    // Animate home page content
                    gsap.to(".hero-content", {
                        opacity: 1,
                        y: 0,
                        duration: 1.5,
                        ease: "power3.out"
                    });
                }
            }, "+=1");

        // Form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const projectType = this.querySelectorAll('input[type="text"]')[1].value;
            const budget = this.querySelectorAll('input[type="text"]')[2].value;
            const message = this.querySelector('textarea').value;
            
            // Show loading state
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Duke dërguar...';
            submitBtn.disabled = true;
            
            // Prepare email data
            const emailData = {
                to_email: 'pllumajemiljano@gmail.com', // Replace with your actual email
                from_name: name,
                from_email: email,
                phone: phone || 'Nuk është dhënë',
                project_type: projectType || 'Nuk është specifikuar',
                budget: budget || 'Nuk është specifikuar',
                message: message,
                subject: `Kërkesë e re nga ${name} - Jubani Design`
            };
            
            // Send email using EmailJS
            emailjs.send('service_jubani', 'template_contact', emailData)
                .then(function(response) {
                    console.log('Email sent successfully:', response);
                    
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.className = 'success-message';
                    successMsg.textContent = 'Mesazhi u dërgua me sukses! Do t\'ju kontaktojmë së shpejti.';
                    document.body.appendChild(successMsg);
                    
                    gsap.to(successMsg, {
                        opacity: 1,
                        duration: 0.3,
                        onComplete: () => {
                            setTimeout(() => {
                                gsap.to(successMsg, {
                                    opacity: 0,
                                    duration: 0.3,
                                    onComplete: () => successMsg.remove()
                                });
                            }, 3000);
                        }
                    });
                    
                    // Reset form
                    document.getElementById('contactForm').reset();
                    
                }, function(error) {
                    console.error('Email sending failed:', error);
                    
                    // Show error message
                    const errorMsg = document.createElement('div');
                    errorMsg.className = 'success-message';
                    errorMsg.style.background = '#dc3545';
                    errorMsg.textContent = 'Ka ndodhur një gabim. Ju lutemi provoni përsëri ose na kontaktoni direkt.';
                    document.body.appendChild(errorMsg);
                    
                    gsap.to(errorMsg, {
                        opacity: 1,
                        duration: 0.3,
                        onComplete: () => {
                            setTimeout(() => {
                                gsap.to(errorMsg, {
                                    opacity: 0,
                                    duration: 0.3,
                                    onComplete: () => errorMsg.remove()
                                });
                            }, 4000);
                        }
                    });
                })
                .finally(function() {
                    // Reset button state
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.08)';
                navbar.style.backdropFilter = 'blur(35px)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.05)';
                navbar.style.backdropFilter = 'blur(30px)';
            }
        });

        // WhatsApp function
        function sendWhatsApp() {
            const form = document.getElementById('contactForm');
            const name = form.querySelector('input[name="name"]').value;
            const email = form.querySelector('input[name="email"]').value;
            const phone = form.querySelector('input[name="phone"]').value;
            const projectType = form.querySelector('input[name="project_type"]').value;
            const budget = form.querySelector('input[name="budget"]').value;
            const message = form.querySelector('textarea[name="message"]').value;
            
            // Validate required fields
            if (!name || !email || !message) {
                alert('Ju lutemi plotësoni të gjitha fushat e detyrueshme (Emri, Email, Mesazhi)');
                return;
            }
            
            // Create WhatsApp message
            let whatsappMessage = `Përshëndetje! Unë jam ${name} dhe dëshiroj të kontaktoj Jubani Design për një projekt.\n\n`;
            whatsappMessage += `📧 Email: ${email}\n`;
            if (phone) whatsappMessage += `📞 Telefon: ${phone}\n`;
            if (projectType) whatsappMessage += `🏠 Lloji i Projektit: ${projectType}\n`;
            if (budget) whatsappMessage += `💰 Buxheti: ${budget}\n`;
            whatsappMessage += `\n📝 Përshkrimi i Projektit:\n${message}\n\n`;
            whatsappMessage += `Faleminderit për kohën tuaj!`;
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // WhatsApp number (replace with your actual number)
            const whatsappNumber = '355693722382';
            
            // Create WhatsApp URL
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // Open WhatsApp
            window.open(whatsappURL, '_blank', 'noopener,noreferrer');
        }

        // Show categories function
        function showCategories() {
            // Show success message for now (placeholder for future category pages)
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.textContent = 'Faqet e kategorive do të jenë të disponueshme së shpejti!';
            document.body.appendChild(successMsg);
            
            gsap.to(successMsg, {
                opacity: 1,
                duration: 0.3,
                onComplete: () => {
                    setTimeout(() => {
                        gsap.to(successMsg, {
                            opacity: 0,
                            duration: 0.3,
                            onComplete: () => successMsg.remove()
                        });
                    }, 3000);
                }
            });
        }

        // Mobile menu functionality
        function toggleMobileMenu() {
            const hamburger = document.querySelector('.hamburger');
            const mobileMenu = document.getElementById('mobileMenu');
            
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        }

        function closeMobileMenu() {
            const hamburger = document.querySelector('.hamburger');
            const mobileMenu = document.getElementById('mobileMenu');
            
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            const hamburger = document.querySelector('.hamburger');
            const mobileMenu = document.getElementById('mobileMenu');
            
            if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            // Set home as active nav link initially
            document.querySelector('.nav-link').classList.add('active');
        });

       function sendWhatsApp() {
  const formData = validateForm();
  if (!formData) return;

  const { budget, message } = formData;
  const fullMessage = `Pershendetje! Kam nje projekt me buxhetin: ${budget}. 
  Detajet e projektit: ${message}`;

  const phoneNumber = "355693722382";
  const encodedMessage = encodeURIComponent(fullMessage);
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  window.open(whatsappURL, "_blank");
}

function sendEmail() {
  const formData = validateForm();
  if (!formData) return;

  const { budget, message } = formData;
  const subject = encodeURIComponent("Projekt i ri nga faqja Jubani Design");
  const body = encodeURIComponent(`Buxheti i Planifikuar: ${budget}\n\nPërshkrimi i Projektit:\n${message}`);
  const mailtoLink = `mailto:jubanidesign@gmail.com?subject=${subject}&body=${body}`;

  window.location.href = mailtoLink;
}

function validateForm() {
  const budget = document.querySelector('input[name="budget"]').value.trim();
  const message = document.querySelector('textarea[name="message"]').value.trim();

  if (!budget || !message) {
    alert("Ju lutem plotësoni të gjitha fushat para se të dërgoni.");
    return false; // stop execution if empty
  }
  return { budget, message }; // return values if everything is filled
}
