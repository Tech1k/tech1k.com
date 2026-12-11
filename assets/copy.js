document.querySelectorAll('.copy-btn').forEach(function (btn) {
    var target = document.getElementById(btn.getAttribute('data-copy-target'));
    if (!target || !navigator.clipboard) return;

    var label = btn.textContent;
    btn.addEventListener('click', function () {
        navigator.clipboard.writeText(target.textContent.trim()).then(function () {
            btn.textContent = 'Copied';
            btn.classList.add('copied');
            setTimeout(function () {
                btn.textContent = label;
                btn.classList.remove('copied');
            }, 1500);
        });
    });
});
