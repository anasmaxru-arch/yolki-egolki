// Подсветка активного пункта меню
document.addEventListener('DOMContentLoaded', function() {
    // Получаем текущий URL
    const currentLocation = location.href;
    const menuItems = document.querySelectorAll('.nav-link');

    // Убираем активный класс у всех пунктов
    menuItems.forEach(item => {
        item.classList.remove('active');
    });

    // Добавляем активный класс текущему пункту
    menuItems.forEach(item => {
        if (item.href === currentLocation) {
            item.classList.add('active');
        }
    });

    // Плавная прокрутка для внутренних ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#top') {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                }
            }
        });
    });
});

// Валидация формы
if (document.getElementById('orderForm')) {
    document.getElementById('orderForm').addEventListener('submit', function(e) {
        // Проверка обязательных полей
        const requiredFields = this.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('is-invalid');
            } else {
                field.classList.remove('is-invalid');
            }
        });

        if (!isValid) {
            e.preventDefault();
            alert('Пожалуйста, заполните все обязательные поля!');
        }
    });
}