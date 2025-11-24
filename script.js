const modeToggle = document.getElementById('modeToggle');
const modeLabel = document.getElementById('modeLabel');
const headings = Array.from(document.querySelectorAll('h3'));

// Restore last mode from localStorage
const savedMode = localStorage.getItem('mode') || 'rapi';
if (savedMode === 'berantakan') {
    document.body.classList.add('berantakan');
    modeToggle.checked = true;
    modeLabel.textContent = 'Berantakan';
} else {
    modeLabel.textContent = 'Rapi';
}

modeToggle.addEventListener('change', () => {
    const isMessy = modeToggle.checked;
    document.body.classList.toggle('berantakan', isMessy);
    modeLabel.textContent = isMessy ? 'Berantakan' : 'Rapi';
    localStorage.setItem('mode', isMessy ? 'berantakan' : 'rapi');
});

// Click to confirm hide/show content under each h3
headings.forEach((h3) => {
    h3.addEventListener('click', () => {
        const content = h3.parentElement.querySelector('.content');
        if (!content) return;
        const willHide = !content.classList.contains('hidden');
        const message = willHide
            ? 'Sembunyikan konten di bawah subjudul ini?'
            : 'Tampilkan kembali konten di bawah subjudul ini?';
        if (confirm(message)) {
            content.classList.toggle('hidden');
        }
    });
});

