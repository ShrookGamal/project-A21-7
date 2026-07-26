document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    if (splash) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                splash.style.opacity = '0';
                setTimeout(() => {
                    splash.style.display = 'none';
                }, 800);
            }, 2000);
        });
    }
    const menuBtn = document.getElementById('menuBtn');
    const fullMenu = document.getElementById('fullMenu');
    const desktopLinks = document.querySelectorAll('.nav-item');
    const mobileLinks = document.querySelectorAll('.menu-link');
    const sections = document.querySelectorAll('section');
    if (menuBtn && fullMenu) {
        menuBtn.addEventListener('click', () => {
            fullMenu.classList.toggle('active');
            const spans = menuBtn.querySelectorAll('span');
            if (fullMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(7px, 7px)';
                spans[1].style.transform = 'rotate(-45deg) translate(0px, 0px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.transform = 'none';
            }
        });
    }
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            fullMenu.classList.remove('active');
            const spans = menuBtn.querySelectorAll('span');
            spans.forEach(s => s.style.transform = 'none');
        });
    });
    const handleScrollSpy = () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 160)) {
                current = section.getAttribute('id');
            }
        });
        desktopLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
        mobileLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScrollSpy);
    const startCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = +target.getAttribute('data-target');
                let count = 0;
                const speed = 2000 / targetValue; 
                const updateCount = () => {
                    const increment = targetValue / 100;
                    if (count < targetValue) {
                        count += increment;
                        target.innerText = Math.ceil(count);
                        setTimeout(updateCount, 20);
                    } else {
                        target.innerText = targetValue + "+";
                    }
                };
                updateCount();
                observer.unobserve(target);
            }
        });
    };

    const counterObserver = new IntersectionObserver(startCounters, { threshold: 0.5 });
    document.querySelectorAll('.counter').forEach(counter => counterObserver.observe(counter));
    const revealOnScroll = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translate(0, 0) rotate(0deg)';
                        if(entry.target.classList.contains('main-frame')) {
                        entry.target.style.transform = 'rotate(3deg)';
                    }
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .main-frame, .secondary-frame, .path-block').forEach(el => {
            el.style.opacity = '0';
            if (el.classList.contains('reveal-left')) el.style.transform = 'translateX(-100px)';
            else if (el.classList.contains('reveal-right')) el.style.transform = 'translateX(100px)';
            else el.style.transform = 'translateY(50px)';
            
            el.style.transition = 'all 1s cubic-bezier(0.19, 1, 0.22, 1)';
            observer.observe(el);
        });
    };

    revealOnScroll();
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const index = Array.from(galleryItems).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index % 3 * 150); 
                galleryObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(40px)';
        item.style.transition = 'all 0.7s ease-out';
        galleryObserver.observe(item);
    });
    const contactForm = document.getElementById('whatsappForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('serviceType').value;
            const message = document.getElementById('message').value;
            const whatsappNumber = "96567622820"; 
            
            const text = `*طلب خدمة جديد من الموقع*%0A%0A` +
                         `*الاسم:* ${name}%0A` +
                         `*الهاتف:* ${phone}%0A` +
                         `*الخدمة:* ${service}%0A` +
                         `*الرسالة:* ${message}`;
            
            const url = `https://wa.me/${whatsappNumber}?text=${text}`;
            window.open(url, '_blank');
        });
    }
    const glassCapsule = document.querySelector('.glass-capsule');
    if(glassCapsule) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            glassCapsule.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    }

});
const initFilter = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
};

initFilter();