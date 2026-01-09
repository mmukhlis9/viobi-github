// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality will be handled by navbar component
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add to cart functionality
    document.querySelectorAll('button').forEach(button => {
        if (button.textContent.includes('Keranjang')) {
            button.addEventListener('click', function() {
                // Simple alert for demo purposes
                alert('Produk telah ditambahkan ke keranjang!');
                
                // You would typically have more complex cart functionality here
                // For a real implementation, consider using a state management solution
            });
        }
    });
});