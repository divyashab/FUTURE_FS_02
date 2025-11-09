document.addEventListener("DOMContentLoaded", function() {

    // Select the hamburger icon and the navigation links container
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    // Add a click event listener to the hamburger icon
    hamburgerMenu.addEventListener('click', () => {
        // Toggle the 'active' class on the nav-links
        // This will trigger the CSS to slide the menu in or out
        navLinks.classList.toggle('active');
    });

    // Select all tab buttons and all tab content panels
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    // Loop through each tab link (button)
    tabLinks.forEach(link => {
        // Add a click event listener to each button
        link.addEventListener('click', () => {
            
            // Get the 'data-tab' attribute (e.g., "experience", "education")
            const tabId = link.getAttribute('data-tab');

            // --- Step 1: Deactivate all tabs ---
            // Remove 'active' class from all tab links
            tabLinks.forEach(item => item.classList.remove('active'));
            // Remove 'active' class from all tab content panels
            tabContents.forEach(item => item.classList.remove('active'));

            // --- Step 2: Activate the clicked tab ---
            // Add 'active' class to the button that was clicked
            link.classList.add('active');
            
            // Find the content panel that matches the tabId and add 'active' class
            const correspondingContent = document.getElementById(tabId);
            correspondingContent.classList.add('active');
        });
    });

    // Select all <a> links that start with '#'
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent the default jump behavior
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth', // This creates the smooth scroll
                    block: 'start'
                });
            }
        });
    });

});