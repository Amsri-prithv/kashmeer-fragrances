document.addEventListener('DOMContentLoaded', () => {

  /* --- 1. STICKY HEADER EFFECT --- */
  const header = document.querySelector('.header-main');
  const scrollThreshold = 40;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  /* --- 2. MOBILE NAVIGATION TOGGLE --- */
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });


  /* --- 3. SMOOTH SCROLLING WITH OFFSET --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Calculate offset (height of top banner + header)
        const topBannerHeight = document.querySelector('.top-banner').offsetHeight;
        const headerHeight = document.querySelector('.header-main').offsetHeight;
        const totalOffset = topBannerHeight + headerHeight - 10;
        
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - totalOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  /* --- 4. SCROLL REVEAL ANIMATIONS (Intersection Observer) --- */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* --- 5. NAV LINK ACTIVE STATE TRACKER --- */
  const sections = document.querySelectorAll('section[id]');
  
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: '-80px 0px -40% 0px'
  });

  sections.forEach(sec => navObserver.observe(sec));


  /* --- 6. CUSTOM FLAVOR LAB STATE MANAGEMENT --- */
  const customState = {
    type: 'Room Air Freshener',
    size: '500ml',
    notes: ['Dancing Lemon'],
    intensity: 'Standard',
    labelName: ''
  };

  // Base Type Selector
  const typeCards = document.querySelectorAll('[data-step="type"] .customize-option-card');
  typeCards.forEach(card => {
    card.addEventListener('click', () => {
      typeCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      customState.type = card.getAttribute('data-val');
      updateCustomPreview();
    });
  });

  // Size Selector
  const sizeCards = document.querySelectorAll('[data-step="size"] .customize-option-card');
  sizeCards.forEach(card => {
    card.addEventListener('click', () => {
      sizeCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      customState.size = card.getAttribute('data-val');
      updateCustomPreview();
    });
  });

  // Flavours Available Dropdown selector (Single-select)
  const flavourSelect = document.getElementById('customFlavourSelect');
  if (flavourSelect) {
    flavourSelect.addEventListener('change', (e) => {
    customState.notes = [e.target.value];
    customState.labelName = '';

    labelInput.value = '';

    updateCustomPreview();
});
  }
  // Custom Label Name Input
  const labelInput = document.getElementById('customLabelName');
if (labelInput) {
   labelInput.addEventListener('input', (e) => {
    let val = e.target.value.trim();

    if (val.length > 22) val = val.substring(0, 22);

    customState.labelName = val;

    if (val !== '') {
        flavourSelect.value = '';
        customState.notes = [val];
    } else {
        flavourSelect.disabled = false;
    }

    updateCustomPreview();
});
}
  // Intensity Selector
  const intensityBars = document.querySelectorAll('.intensity-bar');
  intensityBars.forEach(bar => {
    bar.addEventListener('click', () => {
      intensityBars.forEach(b => b.classList.remove('active'));
      bar.classList.add('active');
      customState.intensity = bar.getAttribute('data-val');
      updateCustomPreview();
    });
  });

  function updateCustomPreview() {
    // 1. Update live mockup label
    const labelNameText = document.querySelector('.mockup-label-name');
    const labelNotesText = document.querySelector('.mockup-label-notes');
    
    if (labelNameText) labelNameText.textContent = customState.labelName;
    if (labelNotesText) labelNotesText.textContent = customState.notes.join(' + ');

    // 2. Update summary card details
    const summaryType = document.getElementById('summaryType');
    const summarySize = document.getElementById('summarySize');
    const summaryNotes = document.getElementById('summaryNotes');
    const summaryIntensity = document.getElementById('summaryIntensity');
    const summaryLabel = document.getElementById('summaryLabel');
    const summaryImage = document.getElementById('summaryProductImage');
    
    if (summaryType) summaryType.textContent = customState.type;
    if (summarySize) summarySize.textContent = customState.size;
    if (summaryNotes) summaryNotes.textContent = customState.notes.join(', ');
    if (summaryIntensity) summaryIntensity.textContent = customState.intensity;
    if (summaryLabel) summaryLabel.textContent = customState.labelName;
    if (summaryLabel){
    summaryLabel.textContent = customState.labelName;
    }
if(summaryImage){

    if(customState.type === 'Room Air Freshener'){
        summaryImage.src = '/static/images/room-freshener.png';
    }

    else if(customState.type === 'Bathroom Air Freshener'){
        summaryImage.src = '/static/images/bathroom-freshener.png';
    }

    else if(customState.type === 'Car Air Freshener'){
        summaryImage.src = '/static/images/car-diffuser.png';
    }
}
document.getElementById('summaryFlavourRow').style.display =
    customState.labelName === '' ? 'block' : 'none';

document.getElementById('summaryCustomRow').style.display =
    customState.labelName === '' ? 'none' : 'block';
  }

  // WhatsApp Custom Blend Order Builder
  const customSubmitBtn = document.querySelector('.customize-submit-btn');
  if (customSubmitBtn) {
    customSubmitBtn.addEventListener('click', () => {
      const phoneNumber = '918525965507';
      const orderMessage = `🌿 Hello Kashmeer Fragrances!

      I would like to place a Custom Blend Order.

      📦 Product Base: ${customState.type}
      🥤 Bottle/Can Size: ${customState.size}
      🌸 Selected Fragrances: ${customState.notes.join(', ')}
      💪 Fragrance Intensity: ${customState.intensity}
      🏷️ Custom Label Name: ${customState.labelName || 'Not Provided'}

      Please let me know:
        • Price Details
        • Payment Process
        • Expected Delivery Time

      Thank you!`;
      
      const encodedMsg = encodeURIComponent(orderMessage);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
      window.open(whatsappUrl, '_blank');
    });
  }


  /* --- 7. QUICK PRODUCT WHATSAPP CHECKS --- */
  // Handles standard flavor card quick buttons
  document.querySelectorAll('.product-buy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productTitle = btn.getAttribute('data-product');
      const phoneNumber = '918525965507';
      
      const orderMessage = `Hello Kashmeer Fragrances! I'm interested in ordering the following product:
- Product Type: ${productTitle}
- Available Sizes: 200ml, 500ml, 5L Cans

Please share availability and pricing info. Thank you!`;
      
      const encodedMsg = encodeURIComponent(orderMessage);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
      window.open(whatsappUrl, '_blank');
    });
  });


  /* --- 8. CONTACT FORM SUBMISSION HANDLING (API) --- */
  const contactForm = document.getElementById('contactInquiryForm');
  const formFeedback = document.querySelector('.form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();
      const submitBtn = contactForm.querySelector('.form-submit-btn');

      if (!name || !email || !message) {
        showFeedback('Please fill out all fields.', 'error');
        return;
      }

      // Visual loading state
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending Message...';
      submitBtn.disabled = true;

      try {
        const response = await fetch('/api/inquiry', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, message })
        });

        const result = await response.get_json ? await response.get_json() : await response.json();

        if (response.ok && result.success) {
          showFeedback(result.message, 'success');
          contactForm.reset();
        } else {
          showFeedback(result.message || 'An error occurred. Please try again.', 'error');
        }
      } catch (err) {
        showFeedback('Unable to connect to the server. Please check your internet connection.', 'error');
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });
  }

  function showFeedback(msg, type) {
    formFeedback.textContent = msg;
    formFeedback.className = 'form-feedback'; // reset
    formFeedback.classList.add(type);
    
    // Auto scroll to feedback
    formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Hide feedback after 8 seconds
    setTimeout(() => {
      formFeedback.style.display = 'none';
    }, 8000);
  }

  // Initial preview sync
  updateCustomPreview();
});
