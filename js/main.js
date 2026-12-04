(function () {
    'use strict';

    var form = document.getElementById('finalize');
    var btn = document.querySelector('[data-btn]');
    var main = document.querySelector('.main');
    var sent = false;

    if (form) {
        form.querySelector('[name="_token"]').value = window.csrfToken || '';
        form.querySelector('[name="promoter_id"]').value = window.promoterId || '';
    }

    if (!btn || !main) return;

    btn.addEventListener('click', function () {
        // Шаг 1: согласие и 18+ -> показываем «Смотреть»
        if (!main.classList.contains('main--active')) {
            main.classList.add('main--checked');
            setTimeout(function () {
                main.classList.add('main--active');
            }, 300);
            return;
        }

        // Шаг 2: подписка
        if (sent || !form) return;
        sent = true;
        form.submit();
    });
})();
