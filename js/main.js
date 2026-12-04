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

    function goToOfferLink() {
        var el = document.getElementById('offer-link');
        var link = el ? el.getAttribute('href') : '';

        if (!link || link === '{offer_link}') {
            console.error('Binom не подставил {offer_link}');
            return false;
        }

        window.location.href = link;
        return true;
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

        // Шаг 2: переход по ссылке оффера (тест без биллинга)
        if (sent) return;
        sent = goToOfferLink();
    });
})();
