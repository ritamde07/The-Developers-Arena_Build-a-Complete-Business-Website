document.addEventListener('DOMContentLoaded', () => {
    // 1. MOBILE NAVIGATION TOGGLE
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            if (navLinks.classList.contains('active')) {
                menuToggle.innerHTML = '✕'; 
                menuToggle.setAttribute('aria-expanded', 'true');
            } else {
                menuToggle.innerHTML = '☰'; 
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 2. FORM VALIDATION LOGIC
    const reservationForm = document.getElementById('reservation-form');
    const formMessages = document.getElementById('form-messages');

    if (reservationForm) {
        reservationForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const dateInput = document.getElementById('date').value;

            formMessages.innerHTML = '';
            formMessages.className = '';

            if (nameInput === '' || emailInput === '' || dateInput === '') {
                formMessages.textContent = 'Please fill out all required fields (*).';
                formMessages.classList.add('message', 'error');
            } else if (!emailInput.includes('@') || !emailInput.includes('.')) {
                formMessages.textContent = 'Please enter a valid email address.';
                formMessages.classList.add('message', 'error');
            } else {
                formMessages.textContent = 'Thank you, ' + nameInput + '! Your table at Dutta Restaurant has been requested.';
                formMessages.classList.add('message', 'success');
                reservationForm.reset();
            }
        });
    }
});

// --- CUSTOM THALI BUILDER LOGIC ---
    
    const checkboxes = document.querySelectorAll('.thali-checkbox');
    const plateList = document.getElementById('plate-list');
    const totalPriceDisplay = document.getElementById('total-price');
    const orderBtn = document.querySelector('.order-btn'); // Grab the new button

    if (checkboxes.length > 0) {
        
        checkboxes.forEach(box => {
            box.addEventListener('change', updatePlate);
        });

        function updatePlate() {
            let total = 0;
            let selectedCount = 0;
            
            plateList.innerHTML = ''; 

            checkboxes.forEach(box => {
                if (box.checked) {
                    const name = box.getAttribute('data-name');
                    const price = parseFloat(box.getAttribute('data-price'));
                    
                    total += price;
                    selectedCount++;

                    const listItem = document.createElement('li');
                    listItem.innerHTML = `<span>${name}</span> <span>₹${price}</span>`;
                    plateList.appendChild(listItem);
                }
            });

            if (selectedCount === 0) {
                plateList.innerHTML = '<li class="empty-state">Your plate is empty. Start adding items!</li>';
            }

            totalPriceDisplay.innerText = "₹" + total;
        }

        // ==========================================
        // NEW: SMART REFRESH ORDER BUTTON LOGIC
        // ==========================================
        if (orderBtn) {
            orderBtn.addEventListener('click', () => {
                
                // 1. Check if the plate is empty
                let hasItems = false;
                checkboxes.forEach(box => {
                    if (box.checked) hasItems = true;
                });

                if (!hasItems) {
                    alert("Your plate is empty! Please select some delicious items first.");
                    return; // Stops the function here so the success alert doesn't show
                }

                // 2. Show the success message
                alert("Your Custom Thali is ready to be prepared! 🍛");

                // 3. "Refresh" by unchecking all the boxes
                checkboxes.forEach(box => {
                    box.checked = false;
                });

                // 4. Run the update function one more time to reset the screen back to ₹0
                updatePlate();
                
                // 5. Smoothly scroll the user back to the top of the menu
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

document.addEventListener('DOMContentLoaded', () => {

    // --- SMART RESERVATION MODAL LOGIC ---
    const modal = document.getElementById('reservation-modal');
    const openBtn = document.getElementById('open-modal');
    const closeBtn = document.getElementById('close-modal');
    const form = document.getElementById('reservation-form');
    const successMsg = document.getElementById('success-message');
    const dateInput = document.getElementById('res-date');

    // 1. SMART VALIDATION: Prevent users from picking a date in the past!
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // 2. Open the modal when the button is clicked
    if (openBtn && modal) {
        openBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Stops the page from jumping
            modal.classList.remove('hidden');
        });
    }

    // 3. Close the modal when the 'X' is clicked
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            // Reset the form in case they want to open it again later
            form.reset();
            form.style.display = 'block';
            successMsg.classList.add('hidden');
        });
    }

    // 4. Handle the form submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents the page from refreshing!
            
            // Hide the form and show the success message
            form.style.display = 'none';
            successMsg.classList.remove('hidden');
            
            // Optional: You could easily grab the data here like this:
            // const guestName = document.getElementById('res-name').value;
            // console.log(`Reservation confirmed for ${guestName}`);
        });
    }
});