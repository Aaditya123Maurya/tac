// Long boring agreement text
const agreementText = `
These Terms and Conditions (“Terms”) govern your use of this service and constitute a legally binding agreement between you and the provider. By accessing or using this service, you agree to comply with and be bound by these Terms. If you do not agree, you must discontinue use immediately.

You agree to use the service only for lawful purposes and in a manner that does not violate any applicable laws or regulations. You shall not misuse the service, attempt to gain unauthorized access, or interfere with its normal operation. Any actions that compromise the integrity, security, or performance of the service are strictly prohibited.

The provider reserves the right to modify, suspend, or discontinue any part of the service at any time without prior notice. Continued use of the service after such changes constitutes acceptance of the updated Terms. It is your responsibility to review these Terms periodically.

All content provided through the service is for general informational purposes only. The provider makes no warranties or representations regarding the accuracy, completeness, or reliability of any information. Your use of any content is at your own risk.

You are responsible for maintaining the confidentiality of your account credentials, if applicable. Any activity conducted under your account is deemed to be your responsibility. You must notify the provider immediately of any unauthorized use or security breach.

The provider shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use or inability to use the service. This includes, but is not limited to, loss of data, profits, or business opportunities.

Intellectual property rights related to the service, including but not limited to text, graphics, logos, and software, are owned by the provider or its licensors. You may not reproduce, distribute, or modify any content without prior written consent.

Termination of access may occur at the provider’s discretion if you violate these Terms or engage in behavior deemed harmful. Upon termination, your right to use the service will immediately cease.

These Terms shall be governed by and interpreted in accordance with applicable laws, without regard to conflict of law principles. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the appropriate courts.

By continuing to use the service, you acknowledge that you have read, understood, and agreed to these Terms and Conditions in full.
`;

// Containers
const textContainer = document.getElementById("text");
const agreeBtn = document.getElementById("agreeBtn");
const successScreen = document.getElementById("successScreen");
const container = document.querySelector(".container");
successScreen.style.display = "none";
// Split text into words
const words = agreementText.trim().split(/\s+/);

// Generate word + checkbox
words.forEach(word => {
  const span = document.createElement("span");
  span.className = "word";
  span.innerHTML = `${word} <input type="checkbox">`;
  textContainer.appendChild(span);
});

// Check if all checkboxes are checked
function updateButton() {
  const checkboxes = document.querySelectorAll("#text input");
  agreeBtn.disabled = ![...checkboxes].every(cb => cb.checked);
}

// Listen for checkbox changes
textContainer.addEventListener("change", updateButton);

// Show success screen when button clicked
agreeBtn.onclick = () => {
  container.style.display = "none";
  successScreen.style.display = "block";
};
