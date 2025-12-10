document.addEventListener('DOMContentLoaded', function () {
    // ====== 1. ФОРМА ОБРАТНОЙ СВЯЗИ ======
    const form = document.getElementById('contactForm');

    // Создаём модальное окно динамически (если его нет)
    let thankyouModal = document.getElementById('thankyouModal');
    if (!thankyouModal) {
        thankyouModal = document.createElement('div');
        thankyouModal.id = 'thankyouModal';
        thankyouModal.innerHTML = `
            <div class="modal__overlay" onclick="closeModal()"></div>
            <div class="modal__content">
                <span class="modal__close" onclick="closeModal()">&times;</span>
                <h3>Спасибо за заявку!</h3>
                <p>Мы свяжемся с вами в ближайшее время.</p>
                <button class="btn" onclick="closeModal()">Закрыть</button>
            </div>
        `;
        thankyouModal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: none; justify-content: center;
            align-items: center; z-index: 1000;
        `;
        document.body.appendChild(thankyouModal);

        // Стили для контента модалки
        const style = document.createElement('style');
        style.textContent = `
            #thankyouModal .modal__content {
                background: white; padding: 30px; border-radius: 10px;
                text-align: center; max-width: 400px; width: 90%;
                position: relative; box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            }
            #thankyouModal .modal__close {
                position: absolute; top: 15px; right: 20px; font-size: 24px;
                cursor: pointer; color: #999;
            }
            #thankyouModal .modal__close:hover { color: #333; }
            #thankyouModal h3 { margin-bottom: 15px; font-size: 22px; }
            #thankyouModal p { margin-bottom: 20px; color: #666; }
        `;
        document.head.appendChild(style);
    }

    if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = form.elements.name?.value.trim();
        const email = form.elements.email?.value.trim();
        const phone = form.elements.phone?.value.trim();
        const city = form.elements.city?.value.trim();
        const service = form.elements.service?.value;
        const details = form.elements.details?.value.trim();

        // Валидация обязательных полей
        if (!name) {
            alert('Пожалуйста, укажите ваше имя.');
            form.elements.name.focus();
            return;
        }
        if (!email) {
            alert('Пожалуйста, укажите email.');
            form.elements.email.focus();
            return;
        }
        if (!phone) {
            alert('Пожалуйста, укажите телефон.');
            form.elements.phone.focus();
            return;
        }
        if (!city) {
            alert('Пожалуйста, укажите город.');
            form.elements.city.focus();
            return;
        }
        if (!service) {
            alert('Пожалуйста, выберите услугу.');
            form.elements.service.focus();
            return;
        }

        // Валидация email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            alert('Введите корректный email (например: example@mail.ru).');
            form.elements.email.focus();
            return;
        }

        // ✅ Все поля заполнены — отправляем
        setTimeout(() => {
            thankyouModal.style.display = 'flex';
            form.reset();
        }, 400);
    });
}

    // Закрытие модального окна
    window.closeModal = function () {
        if (thankyouModal) thankyouModal.style.display = 'none';
    };

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && thankyouModal.style.display === 'flex') {
            closeModal();
        }
    });

    // ====== 2. СЛАЙДЕР ОТЗЫВОВ ======
    const items = Array.from(document.querySelectorAll(".review-item"));
    const dotsContainer = document.querySelector(".dots");
    const prevBtn = document.querySelector(".arrow.left");
    const nextBtn = document.querySelector(".arrow.right");

    if (items.length > 0 && dotsContainer && prevBtn && nextBtn) {
        const perPage = 3;
        let page = 0;
        const totalPages = Math.ceil(items.length / perPage);

        // Создаём точки
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement("span");
            if (i === 0) dot.classList.add("active");
            dot.addEventListener("click", () => goToPage(i));
            dotsContainer.appendChild(dot);
        }

        const dots = dotsContainer.querySelectorAll("span");

        function goToPage(n) {
            page = n;
            items.forEach(item => item.classList.remove("show"));

            const start = page * perPage;
            const end = start + perPage;
            items.slice(start, end).forEach(item => item.classList.add("show"));

            dots.forEach(dot => dot.classList.remove("active"));
            if (dots[page]) dots[page].classList.add("active");
        }

        prevBtn.addEventListener("click", () => {
            page = (page - 1 + totalPages) % totalPages;
            goToPage(page);
        });

        nextBtn.addEventListener("click", () => {
            page = (page + 1) % totalPages;
            goToPage(page);
        });

        goToPage(0);
    }

    // ====== 3. ПРОЕКТЫ ======
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const collapseBtn = document.getElementById('collapseBtn');
    const projectsGrid = document.getElementById('projectsGrid');

    if (loadMoreBtn && collapseBtn && projectsGrid) {
        const additionalProjects = [
            { id: 4, img: 'css/images/dom4.png', title: 'ТихоБраге', size: '65.21 кв.м', price: '1 825 800 руб.' },
            { id: 5, img: 'css/images/dom5.png', title: 'Берри', size: '72.06 кв.м', price: '2 170 000 руб.' },
            { id: 6, img: 'css/images/dom6.png', title: 'Берта', size: '62.02 кв.м', price: '1 735 000 руб.' },
            { id: 7, img: 'css/images/dom7.png', title: 'Ниппония', size: '75.4 кв.м', price: '2 111 000 руб.' },
            { id: 8, img: 'css/images/dom8.png', title: 'Савонлинна', size: '86.91 кв.м', price: '2 520 000 руб.' },
            { id: 9, img: 'css/images/dom9.png', title: 'Бессель', size: '78.67 кв.м', price: '2 200 000 руб.' }
        ];

        function addProjects() {
            additionalProjects.forEach(project => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <img src="${project.img}" alt="${project.title}" width="460" height="492">
                    <div class="project-card__content">
                        <h3>${project.title}</h3>
                        <p><strong>Размер:</strong> ${project.size}</p>
                        <p><strong>Цена:</strong> ${project.price}</p>
                        <a href="#" class="project-link">Подробнее →</a>
                    </div>
                `;
                projectsGrid.appendChild(card);
            });
        }

        function removeProjects() {
            const cards = Array.from(projectsGrid.children);
            for (let i = cards.length - 1; i >= 3; i--) {
                projectsGrid.removeChild(cards[i]);
            }
        }

        loadMoreBtn.addEventListener('click', function () {
            addProjects();
            this.style.display = 'none';
            collapseBtn.style.display = 'inline-block';
        });

        collapseBtn.addEventListener('click', function () {
            removeProjects();
            this.style.display = 'none';
            loadMoreBtn.style.display = 'inline-block';
        });
    }

    // Плавная прокрутка по якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Учитываем высоту шапки (148px)
                const headerOffset = 148;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    // Плавная прокрутка для кнопок "Подробнее →"
    document.addEventListener('click', function (e) {
        if (e.target.closest('.project-link')) {
            e.preventDefault();

            const targetElement = document.getElementById('contacts');
            if (targetElement) {
                const headerOffset = 148;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });

    document.querySelector('.logo').addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});