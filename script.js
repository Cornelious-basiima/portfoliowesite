document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
    });
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Leadership & Community Carousel
  const communityStories = [
    {
      title: 'Design & Code Kampala',
      role: 'Founder & Lead Organizer',
      badge: 'Keynote & Mentorship',
      image: 'community-design-code.jpg',
      desc: 'Leading monthly hands-on workshops and design critiques for aspiring product designers and frontend developers, helping over 300+ students ship their first portfolio projects.'
    },
    {
      title: 'East Africa UX Hackathon',
      role: 'Lead Design Mentor',
      badge: 'Hackathon · 2025',
      image: 'community-ux-hackathon.jpg',
      desc: 'Guided 12 multidisciplinary student teams through rapid user research, wireframing, and interactive prototyping during a 48-hour civic-tech sprint.'
    },
    {
      title: 'Open Source UI Kit',
      role: 'Core Maintainer',
      badge: 'Open Source',
      image: 'community-open-source.jpg',
      desc: 'Created and maintained an accessible, lightweight component library used by local startups and university developer clubs.'
    },
    {
      title: 'University Campus Talks',
      role: 'Guest Speaker',
      badge: 'Public Speaking',
      desc: 'Delivered talks on bridging UI/UX design and frontend engineering, career readiness, and building real-world case studies.'
    },
    {
      title: 'Junior Designer Circle',
      role: '1-on-1 Mentor',
      badge: 'Mentorship',
      desc: 'Provided portfolio reviews, mock interviews, and career guidance to emerging designers transitioning into product roles.'
    }
  ];

  let currentStory = 0;
  const titleEl = document.getElementById('communityTitle');
  const roleEl = document.getElementById('communityRole');
  const descEl = document.getElementById('communityDesc');
  const badgeEl = document.getElementById('communityBadge');
  const imageEl = document.getElementById('communityImage');
  const thumbs = document.querySelectorAll('.thumb-item');

  function renderCommunity(index) {
    currentStory = (index + communityStories.length) % communityStories.length;
    const item = communityStories[currentStory];
    if (titleEl) titleEl.textContent = item.title;
    if (roleEl) roleEl.textContent = item.role;
    if (descEl) descEl.textContent = item.desc;
    if (badgeEl) badgeEl.textContent = item.badge;
    if (imageEl) {
      if (item.image) {
        imageEl.style.backgroundImage = `linear-gradient(to top, rgba(18, 18, 20, 0.75), rgba(18, 18, 20, 0.15)), url('${item.image}')`;
        imageEl.style.backgroundSize = 'cover';
        imageEl.style.backgroundPosition = 'center';
      } else {
        imageEl.style.backgroundImage = 'linear-gradient(135deg, #1f2937, #374151)';
      }
    }

    thumbs.forEach((btn, i) => {
      btn.classList.toggle('active', i === currentStory);
    });
  }

  document.getElementById('prevCommunity')?.addEventListener('click', () => {
    renderCommunity(currentStory - 1);
  });

  document.getElementById('nextCommunity')?.addEventListener('click', () => {
    renderCommunity(currentStory + 1);
  });

  thumbs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index || 0);
      renderCommunity(idx);
    });
  });

  // Certificates Accordion
  const certItems = document.querySelectorAll('.cert-item');
  const certPreviewTitle = document.getElementById('certPreviewTitle');
  const certPreviewIssuer = document.getElementById('certPreviewIssuer');

  certItems.forEach((item) => {
    const trigger = item.querySelector('.cert-trigger');
    trigger?.addEventListener('click', () => {
      certItems.forEach((other) => {
        other.classList.remove('active');
        const arrow = other.querySelector('.cert-arrow');
        if (arrow) arrow.textContent = '›';
      });

      item.classList.add('active');
      const arrow = item.querySelector('.cert-arrow');
      if (arrow) arrow.textContent = '⌄';

      if (certPreviewTitle) certPreviewTitle.textContent = item.dataset.title || '';
      if (certPreviewIssuer) certPreviewIssuer.textContent = item.dataset.issuer || '';
    });
  });

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('name');
    const sender = nameInput?.value.trim() || 'there';
    if (formStatus) {
      formStatus.textContent = `Thanks, ${sender}! Your message has been received.`;
    }
    contactForm.reset();
  });

  // Scroll Reveal Animations
  const revealTargets = document.querySelectorAll(
    '.section-header, .work-card, .community-spotlight, .community-thumbs, .about-grid, .footer-heading-row, .footer-grid'
  );

  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('visible'));
  }

  // Active Nav Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { passive: true });
});
