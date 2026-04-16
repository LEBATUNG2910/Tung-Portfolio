/**
 * Portfolio Script — Lê Bá Tùng
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hiệu ứng Cursor Glow (vùng sáng theo chuột)
    const glow = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
    });

    // 2. Xử lý Navbar và Nút Scroll-to-top khi cuộn trang
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        // Đổi màu nền Nav khi cuộn xuống 50px
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        
        // Hiện nút quay lại đầu trang khi cuộn xuống 400px
        scrollTopBtn.classList.toggle('visible', window.scrollY > 400);

        // 3. Highlight Nav Link dựa trên Section đang xem
        handleActiveNav();
    });

    // 4. Intersection Observer: Hiệu ứng xuất hiện (Reveal) khi cuộn tới
    const revealOptions = {
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Nếu là thẻ chứa số liệu (stats), chạy animation đếm số
                if (entry.target.querySelectorAll('[data-target]').length) {
                    animateCounters(entry.target);
                }
            }
        });
    }, revealOptions);

    // Áp dụng cho timeline, project cards và các class .reveal
    document.querySelectorAll('.timeline-item, .project-card, .reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // 5. Hàm chạy số nhảy (Counter Animation)
    function animateCounters(container) {
        container.querySelectorAll('[data-target]').forEach(el => {
            const target = +el.dataset.target;
            const suffix = el.dataset.suffix || '+';
            let current = 0;
            const step = Math.ceil(target / 30); // Tốc độ đếm
            
            const timer = setInterval(() => {
                current = Math.min(current + step, target);
                el.textContent = current + suffix;
                if (current >= target) clearInterval(timer);
            }, 40);
        });
    }

    // 6. Stagger hiệu ứng cho Project Cards (hiện lần lượt)
    document.querySelectorAll('.project-card').forEach((card, i) => {
        card.style.transitionDelay = `${(i * 0.12)}s`;
    });

    // 7. Logic xác định Section nào đang active trên màn hình
    const sections = document.querySelectorAll('section[id]');
    
    function handleActiveNav() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(sec => {
            const id = sec.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            
            if (navLink) {
                if (sec.offsetTop <= scrollPosition && (sec.offsetTop + sec.offsetHeight) > scrollPosition) {
                    // Reset màu tất cả
                    document.querySelectorAll('.nav-links a').forEach(a => a.style.color = '');
                    // Active link hiện tại
                    navLink.style.color = '#a5b4fc';
                }
            }
        });
    }
});