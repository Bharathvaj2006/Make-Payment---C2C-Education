function goToStep(step) {
      // Validate step 2 inputs before going to step 3
      if (step === 3) {
        const form = document.getElementById('personal-details-form');
        if (!form.checkValidity()) {
          showAlert('error', 'Sorry, looks like there are some errors detected, please try again.');
          return;
        }
      }
      
      // Update active step in sidebar
      const steps = document.querySelectorAll('.step');
      steps.forEach((s, index) => {
        if (index + 1 === step) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
      
      for(let i=1; i<=3; i++) {
        const stepElement = document.getElementById('step-' + i);
        if (i === step) {
          stepElement.style.display = 'block';
          stepElement.style.animation = 'none';
          // Trigger reflow
          void stepElement.offsetWidth;
          stepElement.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
          stepElement.style.display = 'none';
        }
      }
      window.scrollTo(0, 0);
    }
    
    function showAlert(type, message) {
      // Create overlay
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      
      // Create alert box
      const alertBox = document.createElement('div');
      alertBox.className = 'custom-alert';
      
      // Create header
      const header = document.createElement('div');
      header.className = 'custom-alert-header';
      
      // Create icon based on alert type
      let icon = document.createElement('i');
      if (type === 'error') {
        icon.textContent = '⚠';
      } else if (type === 'success') {
        icon.textContent = '✓';
      } else if (type === 'info') {
        icon.textContent = 'ℹ';
      }
      
      // Create message
      const messageElement = document.createElement('div');
      messageElement.className = 'custom-alert-content';
      messageElement.textContent = message;
      
      // Create actions
      const actions = document.createElement('div');
      actions.className = 'custom-alert-actions';
      
      // Create buttons
      const primaryButton = document.createElement('button');
      primaryButton.className = 'custom-alert-button primary';
      primaryButton.textContent = 'OK, Got it';
      primaryButton.onclick = function() {
        document.body.removeChild(overlay);
        document.body.removeChild(alertBox);
      };
      
      // Assemble the alert
      header.appendChild(icon);
      alertBox.appendChild(header);
      alertBox.appendChild(messageElement);
      actions.appendChild(primaryButton);
      alertBox.appendChild(actions);
      
      // Add to document
      document.body.appendChild(overlay);
      document.body.appendChild(alertBox);
    }
    
    function openTerms() {
      // Create overlay
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      
      // Create modal
      const modal = document.createElement('div');
      modal.id = "termsModal";
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        padding: 30px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        max-width: 800px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        animation: scaleIn 0.3s ease forwards;
      `;
      
      // Create close button
      const closeBtn = document.createElement('button');
      closeBtn.textContent = '×';
      closeBtn.onclick = () => {
        document.body.removeChild(overlay);
        document.body.removeChild(modal);
      };
      closeBtn.style.cssText = `
        position: absolute;
        top: 10px; right: 10px;
        background: red;
        color: white;
        border: none;
        border-radius: 50%;
        width: 30px; height: 30px;
        font-size: 18px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
      `;
      closeBtn.addEventListener('mouseover', () => {
        closeBtn.style.transform = 'rotate(90deg)';
      });
      closeBtn.addEventListener('mouseout', () => {
        closeBtn.style.transform = 'rotate(0deg)';
      });
      
      // Create title
      const title = document.createElement("h2");
      title.textContent = "Terms and Conditions";
      title.style.color = "#9333ea";
      title.style.marginTop = "0";
      
      // Create content
      const content = document.createElement("div");
      content.style.whiteSpace = "pre-wrap";
      content.style.fontFamily = "inherit";
      content.style.lineHeight = "1.6";
      content.textContent = `
While availing payment options provided herein, the merchant will neither be responsible nor assume any liability, whatsoever in respect of any loss or damage arising directly or indirectly to You due to:
- Lack of authorization for any transaction/s, or
- Exceeding the preset limit mutually agreed by You and the "Bank/s", or
- Any payment issues arising out of the transaction, or
- Decline of transaction for any other reason/s

All payments made against the purchases/services on Website/store by you shall be mandatorily in Indian Rupees and within the territory of India...

Before shipping / delivering your order to you, Seller may request you to provide supporting documents...

Further:
1. Transactions and commercial terms are between buyer and seller.
2. The payment facility is not a bank or financial service.
Payment Facility for Buyers:
- You are entering into a binding contract when using the payment facility.
- Refunds, delivery issues, and policies apply as outlined.
Insurance:
1. I understand that the insurance plan opted by me is on a voluntary basis.
2. I am aware that there are similar insurance plans available in the market.
3. I have understood the features and agree to proceed with my application.
      `;
      
      // Assemble the modal
      modal.appendChild(closeBtn);
      modal.appendChild(title);
      modal.appendChild(content);
      
      // Add to document
      document.body.appendChild(overlay);
      document.body.appendChild(modal);
    }
    
    function submitPayment() {
    const checkbox = document.getElementById('terms-checkbox');
    const amount = document.getElementById('amount').value.trim();
    const errorMessage = document.getElementById('error-message');

    if (!checkbox.checked) {
      errorMessage.style.display = 'block';
      errorMessage.style.animation = 'shake 0.5s ease';
      return;
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    errorMessage.style.display = 'none';

    // ✅ Show success toast
    showSuccessNotification(amount);

    // ✅ Show popup modal
    showPopupModal(amount);
  }
  function showSuccessNotification(amount) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: #4ade80;
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    animation: slideInRight 0.4s ease-out, fadeOut 0.5s ease 2.5s forwards;
    z-index: 9999;
  `;

  // ✅ Proper template string usage
  notification.innerHTML = `<strong>Success!</strong><br>Payment of ₹${amount} submitted successfully!`;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// ✅ Add keyframes (only once each)
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes scaleIn {
    from { transform: scale(0.9); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }
  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }

  @media (max-width: 768px) {
    .container {
      transition: all 0.5s ease;
    }
  }
`;
document.head.appendChild(style);

// ✅ Animate the sidebar image
const img = document.querySelector('.sidebar img');
if (img) {
  img.addEventListener('mouseover', () => {
    img.style.transform = 'scale(1.03)';
    img.style.transition = 'transform 0.3s ease';
  });
  img.addEventListener('mouseout', () => {
    img.style.transform = 'scale(1)';
  });
}