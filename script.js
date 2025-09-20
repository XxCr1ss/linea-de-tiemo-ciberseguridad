// Función para resaltar la tarjeta cuando se hace hover sobre un punto de la línea de tiempo
document.addEventListener('DOMContentLoaded', function() {
    const timelineDots = document.querySelectorAll('.timeline-dot');
    const timelineCards = document.querySelectorAll('.timeline-card');
    
    timelineDots.forEach(dot => {
        dot.addEventListener('mouseenter', function() {
            const year = this.getAttribute('data-year');
            
            // Restaurar todas las tarjetas a su estado normal
            timelineCards.forEach(card => {
                card.style.transform = '';
                card.style.boxShadow = '';
                card.style.zIndex = '1';
            });
            
            // Resaltar las tarjetas que corresponden al año
            timelineCards.forEach(card => {
                const cardFooter = card.querySelector('.card-footer .date');
                const cardYears = cardFooter.textContent.split('-');
                
                if ((cardYears[0] <= year && cardYears[1] >= year) || 
                    (cardYears[0] == year) || 
                    (cardYears[1] == year)) {
                    card.style.transform = 'translateY(-10px) scale(1.05)';
                    card.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.3)';
                    card.style.zIndex = '2';
                }
            });
        });
        
        dot.addEventListener('mouseleave', function() {
            // Restaurar todas las tarjetas a su estado normal después de un breve retraso
            setTimeout(() => {
                timelineCards.forEach(card => {
                    card.style.transform = '';
                    card.style.boxShadow = '';
                    card.style.zIndex = '1';
                });
            }, 300);
        });
    });
    
    // Añadir efecto de hover a las tarjetas
    timelineCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.3)';
            this.style.zIndex = '2';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
            this.style.zIndex = '1';
        });
    });
});