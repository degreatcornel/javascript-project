// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Select all FAQ items
    const faqItems = document.querySelectorAll('.faq-item');

    // Add click event listener to each FAQ question
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        // Toggle active class on click
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));

            // Open clicked item if it wasn't already open
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});