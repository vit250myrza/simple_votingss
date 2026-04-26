function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    particlesContainer.innerHTML = '';
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 10 + 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.background = i % 3 === 0 ? 'var(--accent)' : 
                                  i % 3 === 1 ? 'var(--primary)' : 'var(--secondary)';
        particlesContainer.appendChild(particle);
    }
}

// Функция голосования
function voteOnItem(element) {
    element.style.background = 'linear-gradient(135deg, #4a6fa5, #166088)';
    element.style.color = 'white';
    element.innerHTML = '<h3>✓ Вы проголосовали!</h3><p>Спасибо за участие!</p>';
    
    element.style.animation = 'pulse 0.5s ease-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Модальное окно для жалобы
function showComplaintForm() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 40px; border-radius: 20px; max-width: 500px; width: 90%;">
            <h2 style="color: var(--primary); margin-bottom: 20px; text-align: center;">
                <i class="fas fa-exclamation-triangle"></i> Форма жалобы
            </h2>
            
            <div class="form-group">
                <label class="form-label">Тип проблемы</label>
                <select class="form-input" id="complaintType">
                    <option>Технические проблемы</option>
                    <option>Фальсификация результатов</option>
                    <option>Нарушение правил</option>
                    <option>Другое</option>
                </select>
            </div>
            
            <div class="form-group">
                <label class="form-label">Описание проблемы</label>
                <textarea class="form-input" id="complaintDesc" rows="5" placeholder="Подробно опишите проблему..."></textarea>
            </div>
            
            <div style="display: flex; gap: 15px; margin-top: 30px;">
                <button onclick="submitComplaint()" class="btn btn-primary" style="flex: 1;">
                    Отправить
                </button>
                <button onclick="this.closest('div').remove()" class="btn btn-secondary" style="flex: 1;">
                    Отмена
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function submitComplaint() {
    const type = document.getElementById('complaintType').value;
    const desc = document.getElementById('complaintDesc').value;
    
    if (desc.length < 10) {
        alert('Пожалуйста, опишите проблему подробнее (минимум 10 символов)');
        return;
    }
    
    alert('Жалоба отправлена! Мы рассмотрим её в ближайшее время.');
    document.querySelector('div[style*="position: fixed"]').remove();
}

// Инициализация анимаций при загрузке
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    
    // Плавное появление элементов при скролле
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.content-box, .reason-card, .list-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    // Подсветка активного пункта меню
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-item a').forEach(link => {
        if (link.getAttribute('href') === currentPage || 
            (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
});