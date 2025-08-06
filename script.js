   // Simple scroll animation without external libraries
        document.addEventListener('DOMContentLoaded', function() {
            const scrollElements = document.querySelectorAll('.scroll-animate');
            
            const elementInView = (el) => {
                const elementTop = el.getBoundingClientRect().top;
                return (
                    elementTop <= (window.innerHeight || document.documentElement.clientHeight)
                );
            };
            
            const displayScrollElement = (element) => {
                element.classList.add('animate');
            };
            
            const handleScrollAnimation = () => {
                scrollElements.forEach((el) => {
                    if (elementInView(el, 100)) {
                        displayScrollElement(el);
                    }
                });
            };
            
            // Initialize
            window.addEventListener('scroll', () => {
                handleScrollAnimation();
            });
            
            // Trigger once on load
            handleScrollAnimation();
        });

        
        // Scroll animation for offering items
        document.addEventListener('DOMContentLoaded', function() {
            const offeringItems = document.querySelectorAll('.offering-item');
            
            const animateOnScroll = () => {
                offeringItems.forEach(item => {
                    const itemTop = item.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    const delay = parseFloat(item.getAttribute('data-delay')) || 0;
                    
                    if (itemTop < windowHeight - 100) {
                        setTimeout(() => {
                            item.classList.add('animate');
                        }, delay * 300);
                    }
                });
            };
            
            window.addEventListener('scroll', animateOnScroll);
            animateOnScroll(); // Trigger on load
            
            // Adjust background position on mobile
            function handleResize() {
                if (window.innerWidth < 992) {
                    document.querySelector('.offerings-section').style.backgroundPosition = 'center';
                }
            }
            
            window.addEventListener('resize', handleResize);
            handleResize();
        });

         document.addEventListener('DOMContentLoaded', function() {
            const contactImage = document.querySelector('.contact-image');
            const contactContent = document.querySelector('.contact-content');
            
            const animateOnScroll = () => {
                const sectionTop = document.getElementById('contact').getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (sectionTop < windowHeight - 200) {
                    contactImage.classList.add('animate');
                    contactContent.classList.add('animate');
                }
            };
            
            window.addEventListener('scroll', animateOnScroll);
            animateOnScroll(); // Trigger on load
        });