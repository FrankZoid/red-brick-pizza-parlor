document.addEventListener('DOMContentLoaded', () => {
  // Select DOM Elements
  const header = document.querySelector('.header');
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, header.hero-section');
  
  // 1. Header Scrolled State
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial check in case page is refreshed
  
  // 2. Mobile Menu Toggle
  const toggleMobileMenu = () => {
    mobileNavToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    
    // Toggle body scroll to prevent background scrolling when menu is open
    if (navMenu.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };
  
  mobileNavToggle.addEventListener('click', toggleMobileMenu);
  
  // Close mobile menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });
  
  // 3. Scroll Spy (Highlight active section in header nav)
  const scrollSpy = () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 120; // offset for sticky nav + buffer
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id') || '';
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  };
  
  window.addEventListener('scroll', scrollSpy);
  scrollSpy(); // Initial call
});
