(function () {
    'use strict';

    var form = document.getElementById('finalize');
    var btn = document.querySelector('[data-btn]');
    var main = document.querySelector('.main');
    var sent = false;
    var step1At = 0;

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
        if (!main.classList.contains('main--active')) {
            main.classList.add('main--active');
            step1At = Date.now();
            return;
        }

        if (Date.now() - step1At < 400) return;

        if (sent) return;
        sent = goToOfferLink();
    });
})();
