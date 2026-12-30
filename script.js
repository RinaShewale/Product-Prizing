const billingCheckbox = document.getElementById("billing-checkbox");
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");
const prices = document.querySelectorAll(".price");
const billingNotes = document.querySelectorAll(".billing-note");

function updatePricing() {
  const isYearly = billingCheckbox.checked;

  // Update active toggle label styling
  monthlyLabel.classList.toggle("active", !isYearly);
  yearlyLabel.classList.toggle("active", isYearly);

  // Animate and update price values
  prices.forEach((priceEl) => {
    priceEl.classList.add("updating");

    setTimeout(() => {
      const newPrice = isYearly
        ? priceEl.dataset.yearly
        : priceEl.dataset.monthly;
      priceEl.textContent = newPrice;
      priceEl.classList.remove("updating");
    }, 150);
  });

  // Update billing cycle note under each price
  billingNotes.forEach((note) => {
    note.textContent = isYearly
      ? "Billed annually (20% off)"
      : "Billed monthly";
  });
}

billingCheckbox.addEventListener("change", updatePricing);

// Optional feedback when clicking a plan button
document.querySelectorAll(".cta-btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    const card = e.target.closest(".pricing-card");
    const planName = card.querySelector("h2").textContent;
    const cycle = billingCheckbox.checked ? "Yearly" : "Monthly";
    alert(`You selected the ${planName} plan (${cycle} billing).`);
  });
});