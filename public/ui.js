// Keep broken external images from leaving empty cards.
for (const image of document.querySelectorAll('img[data-fallback]')) {
    function fallback() {
        const source = image.dataset.fallback;

        if (image.getAttribute('src') !== source) {
            image.src = source;
        }
    }

    image.addEventListener('error', fallback);

    if (image.complete && !image.naturalWidth) {
        fallback();
    }
}

// UX guard only: the server must independently enforce the confirmation.
for (const form of document.querySelectorAll('[data-delete-form]')) {
    const select = form.querySelector('[name="sure"]');
    const button = form.querySelector('button[type="submit"]');

    function sync() {
        button.disabled = select.value !== 'yes';
    }

    select.addEventListener('change', sync);

    form.addEventListener('submit', function (event) {
        if (select.value !== 'yes') {
            event.preventDefault();
        }
    });

    sync();
}
