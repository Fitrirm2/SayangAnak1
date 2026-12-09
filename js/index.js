AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: false
});

function bukaHalaman(id) {
  // 1. Sembunyikan semua halaman
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.add('hidden');
  });

  // 2. Tampilkan halaman yang dipilih
  const target = document.getElementById(id);
  if (target) {
    target.querySelectorAll('[data-aos]').forEach(el => {
      el.classList.remove('aos-animate');
    });

    target.classList.remove('hidden');

    setTimeout(() => {
      target.querySelectorAll('[data-aos]').forEach(el => {
        el.classList.add('aos-animate');
      });
      AOS.refresh();
    }, 50);
  }

  // 3. Tandai menu aktif di navbar
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.dataset.nav === id) {
      link.classList.add('text-[#2BB5A8]', 'font-bold');
    } else {
      link.classList.remove('text-[#2BB5A8]', 'font-bold');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}