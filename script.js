/**
 * Fahrdienst Rumpf - JavaScript
 * Barrierefreies Design mit allen Interaktivitäten
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // MOBILE NAVIGATION
    // ========================================
    const navToggle = document.getElementById('navToggle');
    const navList = document.querySelector('.nav-list');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // ========================================
    // HEADER SCROLL EFFECT
    // ========================================
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        }
        
        lastScroll = currentScroll;
    });
    
    // ========================================
    // HERO SLIDER
    // ========================================
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }
    
    // Auto-rotate slides
    let slideTimer = setInterval(nextSlide, slideInterval);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideTimer);
            showSlide(index);
            slideTimer = setInterval(nextSlide, slideInterval);
        });
    });
    
    // ========================================
    // ACTIVE NAV LINK ON SCROLL
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function setActiveNavLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNavLink);
    
    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    const animateElements = document.querySelectorAll('.leistung-card, .info-card, .bewertung-card, .feature-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // ========================================
    // LEAFLET MAP
    // ========================================
    const mapContainer = document.getElementById('map');
    
    if (mapContainer && typeof L !== 'undefined') {
        // Initialize map centered on Frankfurt
        const map = L.map('map').setView([50.1109, 8.6821], 12);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18
        }).addTo(map);
        
        // Frankfurt districts with coordinates
        const stadtteile = [
            { name: 'Innenstadt', lat: 50.1109, lng: 8.6821 },
            { name: 'Westend', lat: 50.1189, lng: 8.6681 },
            { name: 'Nordend', lat: 50.1289, lng: 8.6881 },
            { name: 'Ostend', lat: 50.1159, lng: 8.7121 },
            { name: 'Sachsenhausen', lat: 50.1009, lng: 8.6921 },
            { name: 'Bornheim', lat: 50.1259, lng: 8.7121 },
            { name: 'Bockenheim', lat: 50.1189, lng: 8.6481 },
            { name: 'Gallus', lat: 50.1059, lng: 8.6381 },
            { name: 'Rödelheim', lat: 50.1259, lng: 8.6081 },
            { name: 'Hausen', lat: 50.1359, lng: 8.6281 },
            { name: 'Praunheim', lat: 50.1459, lng: 8.6181 },
            { name: 'Heddernheim', lat: 50.1659, lng: 8.6281 },
            { name: 'Niederursel', lat: 50.1759, lng: 8.6181 },
            { name: 'Ginnheim', lat: 50.1559, lng: 8.6381 },
            { name: 'Dornbusch', lat: 50.1459, lng: 8.6481 },
            { name: 'Eckenheim', lat: 50.1559, lng: 8.6681 },
            { name: 'Preungesheim', lat: 50.1659, lng: 8.6881 },
            { name: 'Frankfurter Berg', lat: 50.1759, lng: 8.7081 },
            { name: 'Berkersheim', lat: 50.1859, lng: 8.7281 },
            { name: 'Seckbach', lat: 50.1459, lng: 8.7281 },
            { name: 'Fechenheim', lat: 50.1259, lng: 8.7521 },
            { name: 'Riederwald', lat: 50.1359, lng: 8.7721 },
            { name: 'Oberrad', lat: 50.1059, lng: 8.7421 },
            { name: 'Niederrad', lat: 50.0959, lng: 8.6521 },
            { name: 'Schwanheim', lat: 50.0859, lng: 8.5921 },
            { name: 'Griesheim', lat: 50.0959, lng: 8.6221 },
            { name: 'Nied', lat: 50.0859, lng: 8.6321 },
            { name: 'Sindlingen', lat: 50.0759, lng: 8.5221 },
            { name: 'Zeilsheim', lat: 50.0959, lng: 8.5021 },
            { name: 'Unterliederbach', lat: 50.0759, lng: 8.5421 },
            { name: 'Sossenheim', lat: 50.0659, lng: 8.5721 }
        ];
        
        // Store markers for interaction
        const markers = {};
        
        // Add markers for each district
        stadtteile.forEach(stadtteil => {
            const marker = L.circleMarker([stadtteil.lat, stadtteil.lng], {
                radius: 8,
                fillColor: '#1a5f7a',
                color: '#ffffff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(map);
            
            marker.bindPopup(`<b>${stadtteil.name}</b>`);
            markers[stadtteil.name] = marker;
        });
        
        // Generate district chips
        const chipsContainer = document.getElementById('stadtteileChips');
        
        stadtteile.forEach(stadtteil => {
            const chip = document.createElement('span');
            chip.className = 'stadtteil-chip';
            chip.textContent = stadtteil.name;
            
            // Hover on chip highlights marker
            chip.addEventListener('mouseenter', () => {
                const marker = markers[stadtteil.name];
                if (marker) {
                    marker.setStyle({ fillColor: '#e76f51' });
                    marker.openPopup();
                    map.panTo([stadtteil.lat, stadtteil.lng]);
                }
            });
            
            chip.addEventListener('mouseleave', () => {
                const marker = markers[stadtteil.name];
                if (marker) {
                    marker.setStyle({ fillColor: '#1a5f7a' });
                    marker.closePopup();
                }
            });
            
            chipsContainer.appendChild(chip);
        });
        
        // Marker hover highlights chip
        stadtteile.forEach(stadtteil => {
            const marker = markers[stadtteil.name];
            const chip = Array.from(chipsContainer.children).find(c => c.textContent === stadtteil.name);
            
            marker.on('mouseover', () => {
                marker.setStyle({ fillColor: '#e76f51' });
                if (chip) {
                    chip.classList.add('active');
                    chip.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
            
            marker.on('mouseout', () => {
                marker.setStyle({ fillColor: '#1a5f7a' });
                if (chip) {
                    chip.classList.remove('active');
                }
            });
        });
    }
    
    // ========================================
    // FAHRER SLIDER
    // ========================================
    const fahrerSlider = document.getElementById('fahrerSlider');
    const fahrerPrev = document.getElementById('fahrerPrev');
    const fahrerNext = document.getElementById('fahrerNext');
    const fahrerDots = document.querySelectorAll('#fahrerDots .dot');
    
    if (fahrerSlider && fahrerPrev && fahrerNext) {
        const fahrerCards = fahrerSlider.querySelectorAll('.fahrer-card');
        let fahrerIndex = 0;
        const cardsPerView = window.innerWidth > 768 ? 3 : 1;
        const maxIndex = Math.max(0, fahrerCards.length - cardsPerView);
        
        function updateFahrerSlider() {
            const cardWidth = fahrerCards[0].offsetWidth + 32; // card width + gap
            fahrerSlider.scrollTo({
                left: fahrerIndex * cardWidth,
                behavior: 'smooth'
            });
            
            // Update dots
            fahrerDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === fahrerIndex);
            });
        }
        
        fahrerPrev.addEventListener('click', () => {
            fahrerIndex = Math.max(0, fahrerIndex - 1);
            updateFahrerSlider();
        });
        
        fahrerNext.addEventListener('click', () => {
            fahrerIndex = Math.min(maxIndex, fahrerIndex + 1);
            updateFahrerSlider();
        });
        
        // Dot navigation
        fahrerDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                fahrerIndex = Math.min(maxIndex, index);
                updateFahrerSlider();
            });
        });
    }
    
    // ========================================
    // GPS LOCATION BUTTON
    // ========================================
    const gpsBtn = document.getElementById('gpsBtn');
    const abholadresseInput = document.getElementById('abholadresse');
    
    if (gpsBtn && abholadresseInput) {
        gpsBtn.addEventListener('click', function() {
            if ('geolocation' in navigator) {
                gpsBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                
                navigator.geolocation.getCurrentPosition(
                    function(position) {
                        // Reverse geocoding using Nominatim
                        const lat = position.coords.latitude;
                        const lon = position.coords.longitude;
                        
                        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`)
                            .then(response => response.json())
                            .then(data => {
                                if (data.display_name) {
                                    abholadresseInput.value = data.display_name.split(',').slice(0, 3).join(', ');
                                }
                                gpsBtn.innerHTML = '<i class="fas fa-location-arrow"></i>';
                            })
                            .catch(() => {
                                abholadresseInput.value = `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
                                gpsBtn.innerHTML = '<i class="fas fa-location-arrow"></i>';
                            });
                    },
                    function(error) {
                        alert('Standort konnte nicht ermittelt werden. Bitte geben Sie Ihre Adresse manuell ein.');
                        gpsBtn.innerHTML = '<i class="fas fa-location-arrow"></i>';
                    }
                );
            } else {
                alert('Geolocation wird von Ihrem Browser nicht unterstützt.');
            }
        });
    }
    
    // ========================================
    // FORM SUBMISSION
    // ========================================
    const fahrtForm = document.getElementById('fahrtForm');
    
    if (fahrtForm) {
        fahrtForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(fahrtForm);
            const data = Object.fromEntries(formData);
            
            // Show confirmation message
            alert(`Vielen Dank für Ihre Buchung, ${data.name}!\n\nWir haben Ihre Anfrage erhalten und werden Sie unter ${data.telefon} kontaktieren, um die Fahrt zu bestätigen.\n\nIhr Fahrdienst Rumpf Team`);
            
            // Reset form
            fahrtForm.reset();
        });
    }
    
    // ========================================
    // SET TODAY'S DATE IN FORM
    // ========================================
    const datumInput = document.getElementById('datum');
    if (datumInput) {
        const today = new Date().toISOString().split('T')[0];
        datumInput.min = today;
        datumInput.value = today;
    }
    
    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========================================
    // LAZY LOAD IMAGES
    // ========================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
});

// ========================================
// KEYBOARD NAVIGATION SUPPORT
// ========================================
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const navList = document.querySelector('.nav-list');
        const navToggle = document.getElementById('navToggle');
        if (navList && navList.classList.contains('active')) {
            navList.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});
