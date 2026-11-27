document.addEventListener("DOMContentLoaded", () => {
    // 1. Menu Cards (.menu .card) Quick Order Confirmation
    const menuCards = document.querySelectorAll(".menu .card");

    menuCards.forEach((card) => {
        card.style.cursor = "pointer";
        card.title = "Click to order this item";

        card.addEventListener("click", () => {
            const dishName = card.querySelector("h2").textContent.trim();
            const dishPrice = card.querySelector("h3").textContent.trim();

            // Visual pink highlight feedback
            card.style.borderColor = "#fe0481";
            card.style.transform = "scale(1.03)";
            setTimeout(() => {
                card.style.borderColor = "palevioletred";
                card.style.transform = "scale(1)";
            }, 500);

            const confirmOrder = confirm(
                `🍽️ "${dishName}" (${dishPrice}) selected!\n\nWould you like to place your order now?`
            );

            if (confirmOrder) {
                alert(`🎉 Thank you! Your order for "${dishName}" (${dishPrice}) has been received by Delicious Bites.`);
            }
        });
    });

    // 2. Welcome & Today's Special "Order now" Buttons
    const welcomeForm = document.querySelector(".welcome")?.closest("form");
    const specialForm = document.querySelector(".specials")?.closest("form");

    if (welcomeForm) {
        welcomeForm.addEventListener("submit", (e) => {
            const menuSection = document.querySelector(".our");
            if (menuSection) {
                e.preventDefault();
                menuSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    if (specialForm) {
        specialForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const specialDish = document.querySelector(".specials h2.today")?.textContent || "Today's Special";
            const specialPrice = document.querySelector(".specials .todays")?.textContent || "Rs. 750";
            alert(`🔥 Great choice! Your order for Today's Special (${specialDish} - ${specialPrice}) has been confirmed!`);
        });
    }

    // 3. Contact Form Validation & Submit (.contact)
    const contactDiv = document.querySelector(".contact");
    const contactForm = contactDiv?.closest("form") || contactDiv?.querySelector("form");

    if (contactForm && contactDiv) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nameInput = contactDiv.querySelector('input[type="text"]');
            const emailInput = contactDiv.querySelector('input[type="email"]');
            const msgInput = contactDiv.querySelector("textarea");

            if (!nameInput.value.trim() || !emailInput.value.trim() || !msgInput.value.trim()) {
                alert("⚠️ Please fill in your Name, Email, and Message before submitting!");
                return;
            }

            alert(`💌 Thank you, ${nameInput.value.trim()}! Your message has been sent to Delicious Bites.`);
            contactForm.reset();
        });
    }
});
