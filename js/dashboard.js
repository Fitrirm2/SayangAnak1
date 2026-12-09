AOS.init({ duration: 600, easing: 'ease-out-cubic', once: false });

//SIDEBAR
function terapkanTampilanSidebar(sedangTutup) {
  const sidebar = document.getElementById('glass-sidebar');
  if (!sidebar) return;

  if (sedangTutup) {
    sidebar.classList.add('is-collapsed');
    sidebar.style.width = '4.5rem';
    sidebar.querySelectorAll('.sidebar-hide-on-collapse').forEach(el => el.style.display = 'none');
    sidebar.querySelectorAll('.menu-item').forEach(btn => {
      btn.style.justifyContent = 'center';
      btn.style.padding = '0';
      btn.style.width = '2.75rem';
      btn.style.height = '2.75rem';
      btn.style.borderRadius = '9999px';
      btn.style.margin = '0 auto';
    });
  } else {
    sidebar.classList.remove('is-collapsed');
    sidebar.style.width = '';
    sidebar.querySelectorAll('.sidebar-hide-on-collapse').forEach(el => el.style.display = '');
    sidebar.querySelectorAll('.menu-item').forEach(btn => {
      btn.style.justifyContent = '';
      btn.style.padding = '';
      btn.style.width = '';
      btn.style.height = '';
      btn.style.borderRadius = '';
      btn.style.margin = '';
    });
  }
}

function toggleGlassySidebar(e) {
  if (e) e.stopPropagation();
  const sidebar = document.getElementById('glass-sidebar');
  if (!sidebar) return;
  const akanTutup = !sidebar.classList.contains('is-collapsed');
  terapkanTampilanSidebar(akanTutup);
}

function klikAreaSidebar(e) {
  if (!e.target.closest('button')) {
    toggleGlassySidebar();
  }
}

// Otomatis langsung tertutup (mode ikon bulat) begitu dashboard dibuka
terapkanTampilanSidebar(true);

function bukaTab(tabId, judul, subjudul, elemenBtn) {
  document.getElementById('page-title').textContent = judul;
  document.getElementById('page-subtitle').textContent = subjudul;

  const sidebar = document.getElementById('glass-sidebar');
  const sedangTutup = sidebar && sidebar.classList.contains('is-collapsed');

  document.querySelectorAll('.menu-item').forEach(btn => {
    btn.className = 'menu-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-gray-600 hover:bg-white/60 transition cursor-pointer';
  });
  elemenBtn.className = 'menu-item active-glass w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm transition cursor-pointer';

  terapkanTampilanSidebar(sedangTutup);

  document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.add('hidden'));
  const targetPanel = document.getElementById(tabId);
  if (targetPanel) {
    targetPanel.querySelectorAll('[data-aos]').forEach(el => el.classList.remove('aos-animate'));
    targetPanel.classList.remove('hidden');
    setTimeout(() => {
      targetPanel.querySelectorAll('[data-aos]').forEach(el => el.classList.add('aos-animate'));
      if (tabId === 'tab-anak') renderSemuaDataAnak();
    }, 60);
  }
}

// FUNGSI RENDER  

function renderStimulasi(filterAspek = 'Semua', btnEl = null) {
  const btnSemuaStimulasi = document.getElementById('btn-semua-stimulasi');
  if (btnSemuaStimulasi) btnSemuaStimulasi.textContent = `Semua (${DATA_STIMULASI.length} Kegiatan)`;

  if (btnEl) {
    document.querySelectorAll('.stppa-btn').forEach(b => b.className = 'stppa-btn px-3 py-1.5 rounded-full text-xs font-bold bg-teal-50 text-[#2BB5A8] cursor-pointer');
    btnEl.className = 'stppa-btn px-3 py-1.5 rounded-full text-xs font-bold bg-[#2BB5A8] text-white cursor-pointer';
  }
  const list = filterAspek === 'Semua' ? DATA_STIMULASI : DATA_STIMULASI.filter(d => d.aspek === filterAspek);
  document.getElementById('grid-stimulasi').innerHTML = list.map((item, idx) => `
    <div data-aos="fade-up" data-aos-delay="${idx * 50}" class="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#2BB5A8] text-[10px] font-extrabold">${item.aspek}</span>
          <span class="text-[10px] font-bold text-gray-400">⏱ ${item.durasi} • ${item.usia}</span>
        </div>
        <h4 class="font-extrabold text-gray-800 text-sm sm:text-base">${item.nama}</h4>
        <p class="text-[11px] text-[#F59E0B] font-semibold mt-0.5">${item.sub}</p>
        <p class="text-xs text-gray-600 mt-2 line-clamp-3 leading-relaxed">${item.manfaat}</p>
      </div>
      <button onclick="bukaModalStimulasi(${DATA_STIMULASI.indexOf(item)})" class="mt-4 w-full py-2 rounded-full bg-[#E6F7F5] hover:bg-[#2BB5A8] text-[#2BB5A8] hover:text-white text-xs font-bold transition cursor-pointer">
        Lihat Instruksi & Alat →
      </button>
    </div>
  `).join('');
}

function bukaModalStimulasi(idx) {
  const item = DATA_STIMULASI[idx];
  document.getElementById('modal-body').innerHTML = `
    <span class="px-3 py-1 rounded-full bg-teal-50 text-[#2BB5A8] text-xs font-extrabold">${item.aspek} • ${item.usia} (${item.durasi})</span>
    <h3 class="text-xl font-extrabold text-gray-800 mt-2">${item.nama}</h3>
    <div class="p-3.5 rounded-2xl bg-teal-50/60 text-xs text-gray-700 leading-relaxed">
      <strong>Manfaat Kegiatan:</strong><br>${item.manfaat}
    </div>
    <div class="p-3.5 rounded-2xl bg-amber-50/60 text-xs text-gray-700 leading-relaxed">
      <strong>Alat dan Bahan:</strong><br>${item.alat}
    </div>
    <div>
      <strong class="text-xs uppercase tracking-wider text-gray-500">Langkah Instruksi Kegiatan:</strong>
      <ol class="list-decimal pl-5 mt-2 space-y-1.5 text-xs text-gray-700 leading-relaxed">
        ${item.instruksi.map(step => `<li>${step}</li>`).join('')}
      </ol>
    </div>
  `;
  document.getElementById('detail-modal').classList.remove('hidden');
}

let misiSelesaiSet = new Set();
let filterAyahAktif = 'Semua';

function renderAyah(filterAspek = filterAyahAktif, btnEl = null) {
  filterAyahAktif = filterAspek;

  const totalMisi = DATA_AYAH.length;
  const badgeEl = document.getElementById('badge-progress-ayah');
  if (badgeEl) badgeEl.textContent = `${misiSelesaiSet.size} / ${totalMisi} Misi Selesai`;

  const btnSemuaAyah = document.getElementById('btn-semua-ayah');
  if (btnSemuaAyah) btnSemuaAyah.textContent = `Semua (${totalMisi} Misi)`;

  const statMisiEl = document.getElementById('stat-misi-ayah');
  if (statMisiEl) statMisiEl.innerHTML = `${misiSelesaiSet.size}/${totalMisi} <span class="text-xs font-normal text-gray-400">Selesai</span>`;

  if (btnEl) {
    document.querySelectorAll('.ayah-btn').forEach(b => b.className = 'ayah-btn px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 cursor-pointer');
    btnEl.className = 'ayah-btn px-3 py-1.5 rounded-full text-xs font-bold bg-[#F59E0B] text-white cursor-pointer';
  }
  const list = filterAspek === 'Semua' ? DATA_AYAH : DATA_AYAH.filter(d => d.aspek === filterAspek);
  document.getElementById('grid-ayah').innerHTML = list.map((item, idx) => {
    const realIdx = DATA_AYAH.indexOf(item);
    const selesai = misiSelesaiSet.has(realIdx);
    return `
      <div data-aos="zoom-in" data-aos-delay="${idx * 50}" class="bg-white p-5 rounded-3xl shadow-sm border ${selesai ? 'border-emerald-300 bg-emerald-50/20' : 'border-amber-100'} flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-extrabold">${item.aspek}</span>
            <span class="text-[10px] font-bold text-gray-400">⏱ ${item.durasi} • ${item.usia}</span>
          </div>
          <h4 class="font-extrabold text-gray-800 text-sm sm:text-base">${item.nama}</h4>
          <p class="text-xs text-gray-600 mt-2 leading-relaxed">${item.manfaat}</p>
        </div>
        <div class="mt-4 flex gap-2">
          <button onclick="bukaModalAyah(${realIdx})" class="flex-1 py-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold transition cursor-pointer">
            Panduan
          </button>
          <button onclick="toggleMisiAyah(${realIdx})" class="flex-1 py-2 rounded-full ${selesai ? 'bg-emerald-500 text-white' : 'bg-[#F59E0B] hover:bg-amber-600 text-white'} text-xs font-bold transition cursor-pointer">
            ${selesai ? 'Selesai' : 'Tandai Selesai'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleMisiAyah(idx) {
  if (misiSelesaiSet.has(idx)) misiSelesaiSet.delete(idx);
  else misiSelesaiSet.add(idx);
  const badgeEl = document.getElementById('badge-progress-ayah');
  if (badgeEl) badgeEl.textContent = `${misiSelesaiSet.size} / ${DATA_AYAH.length} Misi Selesai`;
  document.getElementById('stat-misi-ayah').innerHTML = `${misiSelesaiSet.size}/${DATA_AYAH.length} <span class="text-xs font-normal text-gray-400">Selesai</span>`;
  renderAyah();
}

function bukaModalAyah(idx) {
  const item = DATA_AYAH[idx];
  document.getElementById('modal-body').innerHTML = `
    <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-extrabold">Ruang Ayah • ${item.aspek} • ${item.usia} (${item.durasi})</span>
    <h3 class="text-xl font-extrabold text-gray-800 mt-2">${item.nama}</h3>
    <div class="p-3.5 rounded-2xl bg-amber-50/70 text-xs text-gray-700 leading-relaxed">
      <strong>Manfaat Bonding:</strong><br>${item.manfaat}
    </div>
    <div class="text-xs text-gray-600"><strong>Alat & Bahan:</strong> ${item.alat}</div>
    <div>
      <strong class="text-xs uppercase tracking-wider text-gray-500">Langkah Kegiatan Bersama Ayah:</strong>
      <ol class="list-decimal pl-5 mt-2 space-y-1.5 text-xs text-gray-700 leading-relaxed">
        ${item.instruksi.map(step => `<li>${step}</li>`).join('')}
      </ol>
    </div>
  `;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function renderMpasi(filterKat = 'Semua', btnEl = null) {
  if (btnEl) {
    document.querySelectorAll('.mpasi-btn').forEach(b => b.className = 'mpasi-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 cursor-pointer');
    btnEl.className = 'mpasi-btn px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#68D391] text-white cursor-pointer';
  }
  const list = filterKat === 'Semua' ? DATA_MPASI : DATA_MPASI.filter(m => m.kategori === filterKat);
  document.getElementById('grid-mpasi').innerHTML = list.map((m, idx) => `
    <div data-aos="fade-up" data-aos-delay="${idx * 40}" class="bg-white p-5 rounded-3xl shadow-sm border border-emerald-100 flex flex-col justify-between">
      <div>
        <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">Usia ${m.usia}</span>
        <h4 class="font-extrabold text-gray-800 text-sm sm:text-base mt-2">${m.nama}</h4>
        <div class="mt-2 p-2.5 rounded-xl bg-gray-50 text-[11px] font-semibold text-gray-700">
          ${m.gizi}
        </div>
        <p class="text-[11px] text-gray-500 mt-2 line-clamp-2"><strong>Bahan utama:</strong> ${m.bahan.slice(0, 3).join(', ')}...</p>
      </div>
      <button onclick="bukaModalMpasi(${DATA_MPASI.indexOf(m)})" class="mt-4 w-full py-2 rounded-full bg-emerald-50 hover:bg-[#68D391] text-emerald-700 hover:text-white text-xs font-bold transition cursor-pointer">
        Lihat Takaran Bahan & Cara Buat →
      </button>
    </div>
  `).join('');
}

function bukaModalMpasi(idx) {
  const m = DATA_MPASI[idx];
  document.getElementById('modal-body').innerHTML = `
    <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">Resep MPASI • Usia ${m.usia}</span>
    <h3 class="text-xl font-extrabold text-gray-800 mt-2">${m.nama}</h3>
    <div class="p-3 rounded-2xl bg-emerald-50 text-xs font-bold text-emerald-800">Informasi Nilai Gizi: ${m.gizi}</div>
    <div>
      <strong class="text-xs uppercase tracking-wider text-gray-500">Bahan-Bahan:</strong>
      <ul class="list-disc pl-5 mt-1.5 space-y-1 text-xs text-gray-700">
        ${m.bahan.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
    <div>
      <strong class="text-xs uppercase tracking-wider text-gray-500">Langkah Membuat:</strong>
      <ol class="list-decimal pl-5 mt-1.5 space-y-1.5 text-xs text-gray-700 leading-relaxed">
        ${m.langkah.map(l => `<li>${l}</li>`).join('')}
      </ol>
    </div>
    <p class="text-[11px] text-amber-700 bg-amber-50 p-2.5 rounded-xl"><strong>Catatan:</strong> ${m.catatan}</p>
  `;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function renderArtikel(kataKunci = '') {
  const q = kataKunci.toLowerCase();
  document.getElementById('label-jumlah-artikel').textContent = `Kumpulan Bacaan & Kajian Parenting (${DATA_ARTIKEL.length} Artikel Terkurasi)`;
  const list = DATA_ARTIKEL.filter(a => {
    const isiTeks = (a.Deskripsi || a.lengkap || '').toLowerCase();
    return a.judul.toLowerCase().includes(q) || isiTeks.includes(q) || a.kategori.toLowerCase().includes(q);
  });

  document.getElementById('grid-artikel').innerHTML = list.map((a, idx) => {
    const isiBersih = (a.Deskripsi || a.lengkap || '').replace(/<[^>]*>/g, '').trim();
    const ringkasan = (a.ringkas && a.ringkas.trim() !== '') ? a.ringkas : isiBersih;
    return `
      <article data-aos="fade-up" data-aos-delay="${idx * 40}" class="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div>
          <span class="px-2.5 py-0.5 rounded-full bg-yellow-50 text-yellow-700 text-[10px] font-extrabold">${a.kategori}</span>
          <h4 class="font-extrabold text-gray-800 text-sm sm:text-base mt-2">${a.judul}</h4>
          <p class="text-[11px] text-gray-400 mt-1">${a.penulis}</p>
          <p class="text-xs text-gray-600 mt-2.5 leading-relaxed line-clamp-3">${ringkasan}</p>
        </div>
        <button onclick="bukaModalArtikel(${DATA_ARTIKEL.indexOf(a)})" class="mt-4 self-start text-xs font-extrabold text-[#2BB5A8] hover:underline cursor-pointer">
          Baca Artikel Lengkap →
        </button>
      </article>
    `;
  }).join('');
}

function bukaModalArtikel(idx) {
  const a = DATA_ARTIKEL[idx];
  const isiArtikel = (a.Deskripsi || a.lengkap || '').trim();
  document.getElementById('modal-body').innerHTML = `
    <span class="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-extrabold">${a.kategori}</span>
    <h3 class="text-base sm:text-lg font-extrabold text-gray-800 mt-2 leading-snug">${a.judul}</h3>
    <p class="text-xs text-gray-500"><strong>Penulis / Referensi:</strong> ${a.penulis}</p>
    <div class="p-4 sm:p-5 rounded-2xl bg-gray-50 text-xs sm:text-sm text-gray-700 leading-relaxed space-y-3 text-justify whitespace-pre-line">
      ${isiArtikel}
    </div>
  `;
  document.getElementById('detail-modal').classList.remove('hidden');
}

function tampilKeluhan(jenis = 'demam', btnEl = null) {
  if (btnEl) {
    document.querySelectorAll('.keluhan-btn').forEach(b => b.className = 'keluhan-btn px-4 py-2 rounded-full text-xs font-bold bg-sky-50 text-sky-700 cursor-pointer');
    btnEl.className = 'keluhan-btn px-4 py-2 rounded-full text-xs font-bold bg-[#63B3ED] text-white cursor-pointer';
  }
  const k = DATA_KELUHAN[jenis];
  document.getElementById('konten-keluhan').innerHTML = `
    <div data-aos="fade-up" class="bg-white p-5 sm:p-6 rounded-3xl shadow-sm border border-sky-100 space-y-4">
      <div>
        <span class="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[10px] font-extrabold">${k.sumber}</span>
        <h3 class="text-base sm:text-lg font-extrabold text-gray-800 mt-2">${k.judul}</h3>
        <p class="text-xs text-gray-600 mt-1.5 leading-relaxed">${k.info}</p>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        <div class="p-4 rounded-2xl bg-teal-50/70 border border-teal-100">
          <h4 class="font-extrabold text-teal-800 text-xs sm:text-sm mb-2">Pertolongan Pertama di Rumah</h4>
          <ul class="list-disc pl-4 space-y-1.5 text-xs text-gray-700 leading-relaxed">
            ${k.rumah.map(r => `<li>${r}</li>`).join('')}
          </ul>
        </div>
        <div class="p-4 rounded-2xl bg-red-50 border border-red-200">
          <h4 class="font-extrabold text-red-700 text-xs sm:text-sm mb-2">Kapan Harus Segera ke Dokter (Red Flags)</h4>
          <ul class="list-disc pl-4 space-y-1.5 text-xs text-red-700 leading-relaxed">
            ${k.dokter.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function tutupModal() {
  document.getElementById('detail-modal').classList.add('hidden');
}

// Inisialisasi awal konten tab
renderStimulasi('Semua');
renderAyah('Semua');
renderMpasi('Semua');
renderArtikel();
tampilKeluhan('demam');


// SUPABASE AUTH 

const SUPABASE_URL = 'https://jeqabborkcrcsevwwsie.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jeD7MmTUieuWe70gaxIhxA_4-6eatyO';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
let currentUser = null;

document.getElementById('today-date').textContent = new Date().toLocaleDateString('id-ID', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
});

function bukaTab(tabId, judul, subjudul, elemenBtn) {
  document.getElementById('page-title').textContent = judul;
  document.getElementById('page-subtitle').textContent = subjudul;

  document.querySelectorAll('.menu-item').forEach(btn => {
    btn.className = 'menu-item w-full flex items-center gap-2.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-gray-600 hover:bg-gray-50 text-left transition cursor-pointer';
  });
  elemenBtn.className = 'menu-item w-full flex items-center gap-2.5 px-2.5 sm:px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#E6F7F5] text-[#2BB5A8] text-left transition cursor-pointer';

  document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.add('hidden'));
  const targetPanel = document.getElementById(tabId);
  if (targetPanel) {
    targetPanel.querySelectorAll('[data-aos]').forEach(el => el.classList.remove('aos-animate'));
    targetPanel.classList.remove('hidden');
    setTimeout(() => {
      targetPanel.querySelectorAll('[data-aos]').forEach(el => el.classList.add('aos-animate'));
      if (tabId === 'tab-anak') renderSemuaDataAnak();
    }, 60);
  }
}

function hitungChecklist() {
  const semua = document.querySelectorAll('#daily-checklist input[type="checkbox"]');
  const selesai = document.querySelectorAll('#daily-checklist input[type="checkbox"]:checked');
  document.getElementById('stat-rutinitas').innerHTML = `${selesai.length}/${semua.length} <span class="text-xs font-normal text-gray-400">Selesai</span>`;
}


// DATA ANAK & KURVANYA

let daftarAnak = JSON.parse(localStorage.getItem('sayanganak_data_anak') || '[]');
let anakAktifId = daftarAnak.length > 0 ? daftarAnak[0].id : null;
let metrikAktif = 'berat'; // 'berat' | 'tinggi' | 'bb_tb' | 'imt'
let rentangAktif = '0-24'; // '0-24' | '24-72'
let chartPertumbuhanInstance = null;

// Titik Referensi Kurva WHO (Usia: 0-72 Bulan)

const WHO_USIA_LABELS = [0, 6, 12, 18, 24, 36, 48, 60, 72];
const WHO_STANDAR = {
  berat: {
    'Laki-laki': {
      sdNeg3: [2.1, 5.7, 7.1, 8.1, 9.0, 10.5, 11.8, 13.0, 14.1],
      sdNeg2: [2.5, 6.4, 7.9, 9.0, 10.0, 11.7, 13.2, 14.6, 15.9],
      sdNeg1: [2.9, 7.1, 8.8, 10.0, 11.1, 13.0, 14.7, 16.3, 17.9],
      sd0:    [3.3, 7.9, 9.6, 10.9, 12.2, 14.3, 16.3, 18.3, 20.5],
      sdPos1: [3.9, 8.8, 10.8, 12.2, 13.6, 16.0, 18.4, 20.8, 23.5],
      sdPos2: [4.4, 9.8, 12.0, 13.7, 15.3, 18.1, 20.9, 23.8, 27.1],
      sdPos3: [5.0, 10.9, 13.3, 15.3, 17.1, 20.4, 23.7, 27.2, 31.2]
    },
    'Perempuan': {
      sdNeg3: [2.0, 5.1, 6.4, 7.4, 8.2, 9.7, 11.0, 12.2, 13.3],
      sdNeg2: [2.4, 5.7, 7.1, 8.2, 9.1, 10.8, 12.3, 13.7, 15.0],
      sdNeg1: [2.8, 6.5, 8.0, 9.2, 10.2, 12.1, 13.8, 15.5, 17.1],
      sd0:    [3.2, 7.3, 8.9, 10.2, 11.5, 13.9, 16.1, 18.2, 20.2],
      sdPos1: [3.7, 8.2, 10.1, 11.6, 13.0, 15.8, 18.5, 21.2, 23.8],
      sdPos2: [4.2, 9.3, 11.5, 13.2, 14.8, 18.1, 21.5, 24.9, 28.3],
      sdPos3: [4.8, 10.6, 13.1, 15.1, 17.0, 20.9, 25.0, 29.3, 33.6]
    }
  },
  tinggi: {
    'Laki-laki': {
      sdNeg3: [44.2, 61.2, 68.6, 74.2, 78.7, 85.0, 90.7, 96.1, 101.2],
      sdNeg2: [46.1, 63.3, 71.0, 76.9, 81.7, 88.7, 94.9, 100.7, 106.1],
      sdNeg1: [48.0, 65.5, 73.4, 79.6, 84.8, 92.4, 99.1, 105.3, 111.0],
      sd0:    [49.9, 67.6, 75.7, 82.3, 87.8, 96.1, 103.3, 110.0, 116.0],
      sdPos1: [51.8, 69.8, 78.1, 85.0, 90.9, 99.8, 107.5, 114.6, 121.0],
      sdPos2: [53.7, 71.9, 80.5, 87.7, 93.9, 103.5, 111.7, 119.2, 126.0],
      sdPos3: [55.6, 74.0, 82.9, 90.4, 97.0, 107.2, 115.9, 123.9, 131.0]
    },
    'Perempuan': {
      sdNeg3: [43.6, 58.9, 66.3, 72.0, 76.7, 83.6, 89.8, 95.2, 100.2],
      sdNeg2: [45.4, 61.2, 68.9, 74.9, 80.0, 87.4, 94.1, 99.9, 105.1],
      sdNeg1: [47.3, 63.5, 71.4, 77.8, 83.2, 91.2, 98.4, 104.7, 110.1],
      sd0:    [49.1, 65.7, 74.0, 80.7, 86.4, 95.1, 102.7, 109.4, 115.1],
      sdPos1: [51.0, 68.0, 76.6, 83.6, 89.6, 98.9, 107.0, 114.2, 120.2],
      sdPos2: [52.9, 70.3, 79.2, 86.5, 92.9, 102.7, 111.3, 118.9, 125.4],
      sdPos3: [54.7, 72.5, 81.7, 89.4, 96.1, 106.5, 115.7, 123.7, 130.6]
    }
  },
  imt: {
    'Laki-laki': {
      sdNeg3: [10.2, 13.0, 12.9, 12.6, 12.3, 12.0, 11.8, 11.7, 11.6],
      sdNeg2: [11.1, 14.1, 13.9, 13.5, 13.2, 12.9, 12.7, 12.6, 12.5],
      sdNeg1: [12.2, 15.3, 15.0, 14.6, 14.3, 13.9, 13.7, 13.6, 13.6],
      sd0:    [13.4, 16.8, 16.3, 15.8, 15.5, 15.1, 14.9, 14.8, 14.9],
      sdPos1: [14.8, 18.4, 17.8, 17.2, 16.8, 16.4, 16.2, 16.2, 16.4],
      sdPos2: [16.3, 20.1, 19.4, 18.7, 18.3, 17.9, 17.8, 17.9, 18.3],
      sdPos3: [18.1, 22.1, 21.2, 20.4, 19.9, 19.6, 19.6, 19.9, 20.6]
    },
    'Perempuan': {
      sdNeg3: [10.1, 12.5, 12.4, 12.2, 12.0, 11.8, 11.6, 11.5, 11.4],
      sdNeg2: [11.1, 13.7, 13.5, 13.2, 13.0, 12.7, 12.5, 12.4, 12.3],
      sdNeg1: [12.2, 15.0, 14.7, 14.4, 14.1, 13.8, 13.6, 13.5, 13.5],
      sd0:    [13.3, 16.4, 16.0, 15.6, 15.3, 15.0, 14.8, 14.8, 14.9],
      sdPos1: [14.6, 18.0, 17.5, 17.0, 16.7, 16.4, 16.2, 16.3, 16.5],
      sdPos2: [16.1, 19.8, 19.2, 18.6, 18.3, 18.0, 17.9, 18.1, 18.5],
      sdPos3: [17.7, 21.8, 21.1, 20.4, 20.1, 19.8, 19.9, 20.3, 21.0]
    }
  }
};

// Kurva Berat Badan menurut Tinggi Badan (BB/TB: 50 cm - 120 cm)

const WHO_TB_LABELS = [50, 60, 70, 80, 90, 100, 110, 120];
const WHO_BB_TB = {
  sdNeg3: [2.4, 4.4, 6.4, 8.2, 9.9, 11.8, 13.9, 16.4],
  sdNeg2: [2.7, 4.9, 7.0, 8.9, 10.8, 12.9, 15.2, 18.0],
  sdNeg1: [3.0, 5.4, 7.7, 9.7, 11.8, 14.1, 16.7, 19.8],
  sd0:    [3.3, 5.9, 8.4, 10.6, 12.9, 15.4, 18.3, 21.8],
  sdPos1: [3.7, 6.5, 9.2, 11.6, 14.1, 16.9, 20.2, 24.1],
  sdPos2: [4.1, 7.2, 10.1, 12.7, 15.5, 18.6, 22.3, 26.8],
  sdPos3: [4.5, 7.9, 11.1, 14.0, 17.1, 20.6, 24.8, 29.9]
};

function interpolasiWHO(xTarget, xArray, yArray) {
  if (xTarget <= xArray[0]) return yArray[0];
  if (xTarget >= xArray[xArray.length - 1]) return yArray[yArray.length - 1];
  for (let i = 0; i < xArray.length - 1; i++) {
    if (xTarget >= xArray[i] && xTarget <= xArray[i + 1]) {
      const rasio = (xTarget - xArray[i]) / (xArray[i + 1] - xArray[i]);
      return +(yArray[i] + rasio * (yArray[i + 1] - yArray[i])).toFixed(1);
    }
  }
  return yArray[0];
}

function hitungZScore(nilai, sd) {
  if (nilai === sd.sd0) return 0;
  if (nilai > sd.sd0) {
    if (nilai <= sd.sdPos1) return (nilai - sd.sd0) / (sd.sdPos1 - sd.sd0);
    if (nilai <= sd.sdPos2) return 1 + (nilai - sd.sdPos1) / (sd.sdPos2 - sd.sdPos1);
    return 2 + (nilai - sd.sdPos2) / (sd.sdPos3 - sd.sdPos2);
  } else {
    if (nilai >= sd.sdNeg1) return -((sd.sd0 - nilai) / (sd.sd0 - sd.sdNeg1));
    if (nilai >= sd.sdNeg2) return -(1 + (sd.sdNeg1 - nilai) / (sd.sdNeg1 - sd.sdNeg2));
    return -(2 + (sd.sdNeg2 - nilai) / (sd.sdNeg2 - sd.sdNeg3));
  }
}

function simpanDataAnakLocal() {
  localStorage.setItem('sayanganak_data_anak', JSON.stringify(daftarAnak));
}

function bukaModalTambahAnak() {
  const anakAktif = daftarAnak.find(a => a.id === anakAktifId);
  const hariIni = new Date().toISOString().split('T')[0];
  const sudahAdaAnak = daftarAnak.length > 0;

  document.getElementById('modal-body').innerHTML = `
    <span class="px-3 py-1 rounded-full bg-teal-50 text-[#2BB5A8] text-xs font-extrabold">Pemantauan Tumbuh Kembang</span>
    <h3 class="text-lg font-extrabold text-gray-800 mt-2">Tambah Data Pertumbuhan Anak</h3>
    <p class="text-xs text-gray-500">${sudahAdaAnak ? 'Pilih profil anak atau tambah profil anak baru' : 'Isi identitas dan hasil pengukuran terbaru si kecil'}</p>

    <form id="form-modal-anak" class="space-y-3 mt-3">
      <div class="${sudahAdaAnak ? '' : 'hidden'}">
        <label class="block text-xs font-bold text-gray-700 mb-1">Profil Anak</label>
        <select id="modal-pilih-profil" onchange="toggleInputProfilBaru(this.value)" class="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:border-[#2BB5A8]">
          ${daftarAnak.map(a => `<option value="${a.id}" ${a.id === anakAktifId ? 'selected' : ''}>${a.nama} (${a.jk})</option>`).join('')}
          <option value="baru" ${!sudahAdaAnak ? 'selected' : ''}>+ Buat Profil Anak Baru</option>
        </select>
      </div>

      <div id="box-profil-baru" class="${!sudahAdaAnak ? '' : 'hidden'} grid grid-cols-2 gap-2 p-3 rounded-2xl bg-teal-50/50 border border-teal-100">
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Nama Panggilan Anak</label>
          <input type="text" id="modal-anak-nama" placeholder="Contoh: Arkan" class="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white">
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Jenis Kelamin</label>
          <select id="modal-anak-jk" class="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white">
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Tanggal Pengukuran</label>
          <input type="date" id="modal-tgl-ukur" value="${hariIni}" required class="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs">
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Usia Saat Ukur (Bulan)</label>
          <input type="number" id="modal-usia-ukur" min="0" max="72" required placeholder="Contoh: 6" value="${anakAktif && anakAktif.riwayat.length ? anakAktif.riwayat[anakAktif.riwayat.length - 1].usia : ''}" class="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs">
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Berat Badan (kg)</label>
          <input type="number" step="0.1" id="modal-bb-ukur" required placeholder="Contoh: 7.8" class="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs">
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Tinggi / Panjang Badan (cm)</label>
          <input type="number" step="0.1" id="modal-tb-ukur" required placeholder="Contoh: 67.5" class="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs">
        </div>
      </div>

      <button type="submit" class="w-full py-2.5 rounded-full bg-[#2BB5A8] hover:bg-teal-600 text-white font-bold text-xs shadow cursor-pointer">
        Simpan & Lihat Grafik WHO
      </button>
    </form>
  `;

  document.getElementById('detail-modal').classList.remove('hidden');

  document.getElementById('form-modal-anak').addEventListener('submit', (e) => {
    e.preventDefault();
    const pilihan = document.getElementById('modal-pilih-profil').value;
    const tgl = document.getElementById('modal-tgl-ukur').value;
    const usia = parseInt(document.getElementById('modal-usia-ukur').value, 10);
    const bb = parseFloat(document.getElementById('modal-bb-ukur').value);
    const tb = parseFloat(document.getElementById('modal-tb-ukur').value);
    const imt = +(bb / Math.pow(tb / 100, 2)).toFixed(1);

    const catatanBaru = { tanggal: tgl, usia, bb, tb, imt };

    if (pilihan === 'baru') {
      const namaBaru = document.getElementById('modal-anak-nama').value.trim();
      if (!namaBaru) return alert('Silakan isi nama panggilan anak terlebih dahulu.');
      const jkBaru = document.getElementById('modal-anak-jk').value;
      const idBaru = 'anak_' + Date.now();
      daftarAnak.push({
        id: idBaru,
        nama: namaBaru,
        jk: jkBaru,
        riwayat: [catatanBaru]
      });
      anakAktifId = idBaru;
    } else {
      const targetAnak = daftarAnak.find(a => a.id === pilihan);
      if (targetAnak) {
        targetAnak.riwayat.push(catatanBaru);
        targetAnak.riwayat.sort((a, b) => a.usia - b.usia);
        anakAktifId = targetAnak.id;
      }
    }

    if (usia > 24) rentangAktif = '24-72';
    else rentangAktif = '0-24';

    simpanDataAnakLocal();
    tutupModal();
    renderSemuaDataAnak();
  });
}

function toggleInputProfilBaru(val) {
  const box = document.getElementById('box-profil-baru');
  if (val === 'baru') box.classList.remove('hidden');
  else box.classList.add('hidden');
}

function gantiAnakAktif(id) {
  anakAktifId = id;
  renderSemuaDataAnak();
}

function hapusAnakAktif() {
  if (!anakAktifId) return;
  if (!confirm('Hapus profil anak ini beserta seluruh riwayat pengukurannya?')) return;
  daftarAnak = daftarAnak.filter(a => a.id !== anakAktifId);
  anakAktifId = daftarAnak.length > 0 ? daftarAnak[0].id : null;
  simpanDataAnakLocal();
  renderSemuaDataAnak();
}

function gantiSubTabAnak(tab, btnEl) {
  document.querySelectorAll('.subtab-anak-btn').forEach(b => {
    b.className = 'subtab-anak-btn py-3.5 text-xs sm:text-sm font-bold text-gray-500 hover:text-gray-700 transition cursor-pointer';
  });
  btnEl.className = 'subtab-anak-btn py-3.5 text-xs sm:text-sm font-extrabold text-[#F59E0B] bg-white border-b-2 border-[#F59E0B] transition cursor-pointer';

  if (tab === 'grafik') {
    document.getElementById('panel-anak-grafik').classList.remove('hidden');
    document.getElementById('panel-anak-riwayat').classList.add('hidden');
  } else {
    document.getElementById('panel-anak-grafik').classList.add('hidden');
    document.getElementById('panel-anak-riwayat').classList.remove('hidden');
  }
}

function gantiMetrikGrafik(metrik, btnEl) {
  metrikAktif = metrik;
  document.querySelectorAll('.metrik-btn').forEach(b => {
    b.className = 'metrik-btn px-4 py-2 rounded-xl text-xs font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition cursor-pointer';
  });
  btnEl.className = 'metrik-btn px-4 py-2 rounded-xl text-xs font-extrabold bg-[#F59E0B] text-white shadow-xs transition cursor-pointer';
  renderSemuaDataAnak();
}

function gantiRentangUsia(rentang, btnEl) {
  rentangAktif = rentang;
  document.querySelectorAll('.rentang-btn').forEach(b => {
    b.className = 'rentang-btn flex-1 py-2 px-3 rounded-xl text-xs font-bold text-gray-600 hover:text-gray-800 transition cursor-pointer';
  });
  btnEl.className = 'rentang-btn flex-1 py-2 px-3 rounded-xl text-xs font-extrabold bg-[#F59E0B] text-white shadow-xs transition cursor-pointer';
  renderSemuaDataAnak();
}

function renderSemuaDataAnak() {
  const statAnakEl = document.getElementById('stat-anak');
  if (statAnakEl) {
    statAnakEl.innerHTML = `${daftarAnak.length} <span class="text-xs font-normal text-gray-400">Anak</span>`;
  }

  const selectEl = document.getElementById('pilih-anak-select');
  const btnHapus = document.getElementById('btn-hapus-anak');
  const avatarEl = document.getElementById('anak-avatar-aktif');
  const infoEl = document.getElementById('anak-info-aktif');

  if (!selectEl) return;

  if (daftarAnak.length === 0) {
    selectEl.innerHTML = `<option value="">Belum ada profil anak</option>`;
    btnHapus.classList.add('hidden');
    avatarEl.textContent = '?';
    infoEl.textContent = 'Pantau timbuh kembang si kecil sesuai standar WHO';
  } else {
    selectEl.innerHTML = daftarAnak.map(a => `<option value="${a.id}" ${a.id === anakAktifId ? 'selected' : ''}>${a.nama} (${a.jk})</option>`).join('');
    btnHapus.classList.remove('hidden');
  }

  const anak = daftarAnak.find(a => a.id === anakAktifId) || { nama: 'Contoh', jk: 'Laki-laki', riwayat: [] };
  if (daftarAnak.length > 0) {
    avatarEl.textContent = anak.nama.charAt(0).toUpperCase();
    const last = anak.riwayat[anak.riwayat.length - 1];
    infoEl.textContent = last ? `${anak.jk} • Usia terakhir ${last.usia} Bulan (${last.bb} kg / ${last.tb} cm)` : anak.jk;
  }

  // Render Riwayat Pengukuran
  const listRiwayatEl = document.getElementById('list-riwayat-ukur');
  if (anak.riwayat.length === 0) {
    listRiwayatEl.innerHTML = `<div class="p-6 rounded-2xl bg-gray-50 border border-dashed border-gray-200 text-center text-xs text-gray-500">Belum ada riwayat pengukuran. Klik tombol "+ Tambah Data Pertumbuhan" di kanan atas.</div>`;
  } else {
    listRiwayatEl.innerHTML = [...anak.riwayat].reverse().map((r, revIdx) => {
      const realIdx = anak.riwayat.length - 1 - revIdx;
      return `
        <div class="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-[11px] font-bold text-[#2BB5A8]">Usia ${r.usia} Bulan • ${r.tanggal}</span>
            <p class="text-xs sm:text-sm font-extrabold text-gray-800 mt-0.5">BB: ${r.bb} kg &nbsp;|&nbsp; TB: ${r.tb} cm &nbsp;|&nbsp; IMT: ${r.imt}</p>
          </div>
          <button onclick="hapusSatuRiwayat(${realIdx})" class="text-xs text-red-500 font-bold hover:underline cursor-pointer">Hapus</button>
        </div>
      `;
    }).join('');
  }

  // Data Kurva WHO Sesuai Metrik & Jenis Kelamin
  const jk = anak.jk || 'Laki-laki';
  let xLabels = WHO_USIA_LABELS;
  let kurva = WHO_STANDAR.berat[jk];
  let labelY = 'Berat Badan (kg)';
  let labelX = 'Usia (Bulan)';

  if (metrikAktif === 'tinggi') {
    kurva = WHO_STANDAR.tinggi[jk];
    labelY = 'Tinggi / Panjang Badan (cm)';
  } else if (metrikAktif === 'imt') {
    kurva = WHO_STANDAR.imt[jk];
    labelY = 'Indeks Massa Tubuh (kg/m²)';
  } else if (metrikAktif === 'bb_tb') {
    xLabels = WHO_TB_LABELS;
    kurva = WHO_BB_TB;
    labelY = 'Berat Badan (kg)';
    labelX = 'Tinggi / Panjang Badan (cm)';
  }

  document.getElementById('judul-sumbu-y').textContent = labelY;
  document.getElementById('judul-sumbu-x').textContent = labelX;

  let idxStart = 0;
  let idxEnd = xLabels.length;
  if (metrikAktif !== 'bb_tb') {
    if (rentangAktif === '0-24') { idxStart = 0; idxEnd = 5; }
    else { idxStart = 4; idxEnd = 9; }
  }
  const labelsTampil = xLabels.slice(idxStart, idxEnd);

  const titikAnak = labelsTampil.map(xVal => {
    if (metrikAktif === 'bb_tb') {
      const cocok = anak.riwayat.find(r => Math.abs(r.tb - xVal) <= 4);
      return cocok ? cocok.bb : null;
    } else {
      const cocok = anak.riwayat.find(r => r.usia === xVal);
      if (!cocok) return null;
      return metrikAktif === 'berat' ? cocok.bb : (metrikAktif === 'tinggi' ? cocok.tb : cocok.imt);
    }
  });

  const lastUkur = anak.riwayat.length > 0 ? anak.riwayat[anak.riwayat.length - 1] : null;
  const xPatokan = lastUkur ? (metrikAktif === 'bb_tb' ? lastUkur.tb : lastUkur.usia) : labelsTampil[0];
  const sdSaatIni = {
    sdNeg3: interpolasiWHO(xPatokan, xLabels, kurva.sdNeg3),
    sdNeg2: interpolasiWHO(xPatokan, xLabels, kurva.sdNeg2),
    sdNeg1: interpolasiWHO(xPatokan, xLabels, kurva.sdNeg1),
    sd0:    interpolasiWHO(xPatokan, xLabels, kurva.sd0),
    sdPos1: interpolasiWHO(xPatokan, xLabels, kurva.sdPos1),
    sdPos2: interpolasiWHO(xPatokan, xLabels, kurva.sdPos2),
    sdPos3: interpolasiWHO(xPatokan, xLabels, kurva.sdPos3)
  };

  document.getElementById('header-strip-sd').textContent = metrikAktif === 'bb_tb'
    ? `Standar Deviasi WHO pada Tinggi ${xPatokan} cm (${jk})`
    : `Standar Deviasi WHO pada Usia ${xPatokan} Bulan (${jk})`;

  document.getElementById('grid-nilai-sd').innerHTML = `
    <div class="bg-[#991B1B] py-2">${sdSaatIni.sdNeg3}</div>
    <div class="bg-[#DC2626] py-2">${sdSaatIni.sdNeg2}</div>
    <div class="bg-[#EAB308] text-gray-900 py-2">${sdSaatIni.sdNeg1}</div>
    <div class="bg-[#22C55E] py-2">${sdSaatIni.sd0}</div>
    <div class="bg-[#EAB308] text-gray-900 py-2">${sdSaatIni.sdPos1}</div>
    <div class="bg-[#DC2626] py-2">${sdSaatIni.sdPos2}</div>
    <div class="bg-[#991B1B] py-2">${sdSaatIni.sdPos3}</div>
  `;

  updateAnalisisStatusGizi(lastUkur, sdSaatIni);
  gambarChartWHO(labelsTampil, kurva, idxStart, idxEnd, titikAnak);
}

function updateAnalisisStatusGizi(lastUkur, sdSaatIni) {
  const nilaiEl = document.getElementById('nilai-ukur-terakhir');
  const badgeEl = document.getElementById('badge-status-gizi');
  const saranEl = document.getElementById('saran-status-gizi');
  const zEl = document.getElementById('nilai-zscore');

  const tabelBody = document.getElementById('body-tabel-zscore');
  const judulTabel = document.getElementById('judul-tabel-zscore');
  const judulPenjelasan = document.getElementById('judul-penjelasan-indeks');
  const isiPenjelasan = document.getElementById('isi-penjelasan-indeks');

  if (metrikAktif === 'berat') {
    judulTabel.textContent = 'Status Gizi Berdasarkan Z-Score (BB/U)';
    judulPenjelasan.textContent = 'Indeks Berat Badan menurut Usia (BB/U)';
    isiPenjelasan.textContent = 'Menggambarkan berat badan relatif dibandingkan dengan usia anak untuk memantau pertumbuhan normal maupun risiko berat badan kurang.';
    tabelBody.innerHTML = `
      <tr><td class="px-4 py-2 font-semibold text-red-700">Berat Badan Sangat Kurang</td><td class="px-4 py-2">&lt; -3 SD</td></tr>
      <tr><td class="px-4 py-2 font-semibold text-amber-700">Berat Badan Kurang</td><td class="px-4 py-2">-3 SD sampai &lt; -2 SD</td></tr>
      <tr class="bg-emerald-50/60"><td class="px-4 py-2 font-bold text-emerald-700">Berat Badan Normal</td><td class="px-4 py-2 font-bold">-2 SD sampai +1 SD</td></tr>
      <tr><td class="px-4 py-2 font-semibold text-amber-700">Risiko Berat Badan Lebih</td><td class="px-4 py-2">&gt; +1 SD</td></tr>
    `;
  } else if (metrikAktif === 'tinggi') {
    judulTabel.textContent = 'Status Gizi Berdasarkan Z-Score (PB/U atau TB/U)';
    judulPenjelasan.textContent = 'Indeks Panjang/Tinggi Badan menurut Usia (PB/U atau TB/U)';
    isiPenjelasan.textContent = 'Menggambarkan pertumbuhan panjang atau tinggi badan anak berdasarkan usianya untuk mendeteksi dini risiko stunting (pendek).';
    tabelBody.innerHTML = `
      <tr><td class="px-4 py-2 font-semibold text-red-700">Sangat Pendek (Severely Stunted)</td><td class="px-4 py-2">&lt; -3 SD</td></tr>
      <tr><td class="px-4 py-2 font-semibold text-amber-700">Pendek (Stunted)</td><td class="px-4 py-2">-3 SD sampai &lt; -2 SD</td></tr>
      <tr class="bg-emerald-50/60"><td class="px-4 py-2 font-bold text-emerald-700">Normal</td><td class="px-4 py-2 font-bold">-2 SD sampai +3 SD</td></tr>
      <tr><td class="px-4 py-2 font-semibold text-sky-700">Tinggi</td><td class="px-4 py-2">&gt; +3 SD</td></tr>
    `;
  } else {
    judulTabel.textContent = metrikAktif === 'bb_tb' ? 'Status Gizi Berdasarkan Z-Score (BB/TB)' : 'Status Gizi Berdasarkan Z-Score (IMT/U)';
    judulPenjelasan.textContent = metrikAktif === 'bb_tb' ? 'Indeks Berat Badan menurut Tinggi Badan (BB/TB)' : 'Indeks Massa Tubuh menurut Usia (IMT/U)';
    isiPenjelasan.textContent = 'Menggambarkan kesesuaian berat badan anak terhadap panjang/tinggi badannya untuk mendeteksi gizi kurang, gizi baik, maupun obesitas.';
    tabelBody.innerHTML = `
      <tr><td class="px-4 py-2 font-semibold text-red-700">Gizi Buruk</td><td class="px-4 py-2">&lt; -3 SD</td></tr>
      <tr><td class="px-4 py-2 font-semibold text-amber-700">Gizi Kurang</td><td class="px-4 py-2">-3 SD sampai &lt; -2 SD</td></tr>
      <tr class="bg-emerald-50/60"><td class="px-4 py-2 font-bold text-emerald-700">Gizi Baik (Normal)</td><td class="px-4 py-2 font-bold">-2 SD sampai +1 SD</td></tr>
      <tr><td class="px-4 py-2 font-semibold text-amber-700">Berisiko Gizi Lebih</td><td class="px-4 py-2">&gt; +1 SD sampai +2 SD</td></tr>
      <tr><td class="px-4 py-2 font-semibold text-red-600">Gizi Lebih / Obesitas</td><td class="px-4 py-2">&gt; +2 SD</td></tr>
    `;
  }

  if (!lastUkur) {
    nilaiEl.textContent = '-';
    badgeEl.textContent = 'Belum Ada Data';
    badgeEl.className = 'px-3 py-0.5 rounded-full text-[11px] font-extrabold bg-gray-100 text-gray-600';
    zEl.textContent = '- SD';
    return;
  }

  const nilaiAktual = metrikAktif === 'tinggi' ? lastUkur.tb : (metrikAktif === 'imt' ? lastUkur.imt : lastUkur.bb);
  const satuan = metrikAktif === 'tinggi' ? 'cm' : (metrikAktif === 'imt' ? 'kg/m²' : 'kg');
  const z = hitungZScore(nilaiAktual, sdSaatIni);
  const zTeks = (z >= 0 ? '+' : '') + z.toFixed(2) + ' SD';

  nilaiEl.textContent = `${nilaiAktual} ${satuan} (Usia ${lastUkur.usia} Bln)`;
  zEl.textContent = zTeks;

  let kategori = 'Normal';
  let warnaBadge = 'bg-emerald-100 text-emerald-700';
  let pesan = 'Pertumbuhan anak berada di rentang ideal. Pertahankan asupan bergizi seimbang dan stimulasi harian.';

  if (z < -3) {
    kategori = metrikAktif === 'tinggi' ? 'Sangat Pendek' : 'Sangat Kurang / Gizi Buruk';
    warnaBadge = 'bg-red-100 text-red-700';
    pesan = 'Segera konsultasikan ke dokter anak atau Posyandu/Puskesmas untuk evaluasi nutrisi dan penanganan lanjutan.';
  } else if (z < -2) {
    kategori = metrikAktif === 'tinggi' ? 'Pendek' : 'Kurang / Gizi Kurang';
    warnaBadge = 'bg-amber-100 text-amber-700';
    pesan = 'Perlu peningkatan asupan protein hewani dan pemantauan rutin setiap bulan di Posyandu/tenaga kesehatan.';
  } else if (z > 2 && metrikAktif !== 'tinggi') {
    kategori = 'Gizi Lebih / Obesitas';
    warnaBadge = 'bg-red-100 text-red-700';
    pesan = 'Atur pola makan bergizi seimbang, kurangi gula berlebih, dan perbanyak aktivitas fisik bermain aktif.';
  } else if (z > 1 && metrikAktif !== 'tinggi') {
    kategori = 'Risiko Berat Badan Lebih';
    warnaBadge = 'bg-amber-100 text-amber-700';
    pesan = 'Pantau porsi makan dan imbangi dengan aktivitas motorik harian sesuai usia anak.';
  } else if (z > 3 && metrikAktif === 'tinggi') {
    kategori = 'Tinggi';
    warnaBadge = 'bg-sky-100 text-sky-700';
  }

  badgeEl.textContent = kategori;
  badgeEl.className = `px-3 py-0.5 rounded-full text-[11px] font-extrabold ${warnaBadge}`;
  saranEl.textContent = pesan;
}

function gambarChartWHO(labelsTampil, kurva, idxStart, idxEnd, titikAnak) {
  const ctx = document.getElementById('chart-pertumbuhan');
  if (!ctx) return;

  if (chartPertumbuhanInstance) {
    chartPertumbuhanInstance.destroy();
  }

  chartPertumbuhanInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labelsTampil.map(l => metrikAktif === 'bb_tb' ? `${l} cm` : `${l} bln`),
      datasets: [
        {
          label: 'Data Anak',
          data: titikAnak,
          borderColor: '#111827',
          backgroundColor: '#111827',
          borderWidth: 3,
          pointRadius: 5,
          pointHoverRadius: 7,
          spanGaps: true,
          tension: 0.3,
          order: 0
        },
        { label: '+3 SD', data: kurva.sdPos3.slice(idxStart, idxEnd), borderColor: '#991B1B', borderWidth: 1.5, pointRadius: 0, tension: 0.4 },
        { label: '+2 SD', data: kurva.sdPos2.slice(idxStart, idxEnd), borderColor: '#DC2626', borderWidth: 1.5, pointRadius: 0, tension: 0.4 },
        { label: '+1 SD', data: kurva.sdPos1.slice(idxStart, idxEnd), borderColor: '#EAB308', borderWidth: 1.5, pointRadius: 0, tension: 0.4 },
        { label: '0 SD (Median)', data: kurva.sd0.slice(idxStart, idxEnd), borderColor: '#22C55E', borderWidth: 2.2, pointRadius: 0, tension: 0.4 },
        { label: '-1 SD', data: kurva.sdNeg1.slice(idxStart, idxEnd), borderColor: '#EAB308', borderWidth: 1.5, pointRadius: 0, tension: 0.4 },
        { label: '-2 SD', data: kurva.sdNeg2.slice(idxStart, idxEnd), borderColor: '#DC2626', borderWidth: 1.5, pointRadius: 0, tension: 0.4 },
        { label: '-3 SD', data: kurva.sdNeg3.slice(idxStart, idxEnd), borderColor: '#991B1B', borderWidth: 1.5, pointRadius: 0, tension: 0.4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, font: { size: 10, family: 'Plus Jakarta Sans' } }
        }
      },
      scales: {
        y: { grid: { color: '#F1F5F9' }, ticks: { font: { size: 10 } } },
        x: { grid: { color: '#F1F5F9' }, ticks: { font: { size: 10 } } }
      }
    }
  });
}

function hapusSatuRiwayat(idx) {
  const anak = daftarAnak.find(a => a.id === anakAktifId);
  if (!anak) return;
  anak.riwayat.splice(idx, 1);
  simpanDataAnakLocal();
  renderSemuaDataAnak();
}

renderSemuaDataAnak();

// =========================================================
// PROFIL USER SUPABASE & LOGOUT
// =========================================================
async function muatIdentitasUser() {
  const { data: { user } } = await supabaseClient.auth.getUser();
  if (!user) {
    window.location.href = 'auth.html';
    return;
  }
  currentUser = user;
  const nama = user.user_metadata?.full_name || user.email.split('@')[0];
  const peran = user.user_metadata?.role || 'AyBun';
  const tanggalGabung = new Date(user.created_at).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  document.getElementById('profile-name').textContent = nama;
  document.getElementById('profile-role').textContent = peran;
  document.getElementById('profile-email').textContent = user.email;
  document.getElementById('profile-joined').textContent = `Sejak ${tanggalGabung}`;
  document.getElementById('welcome-banner').textContent = `Selamat Datang, ${nama}!`;
  document.getElementById('user-avatar').textContent = nama.charAt(0).toUpperCase();
}
muatIdentitasUser();

async function ubahNamaSupabase() {
  if (!currentUser) return;
  const namaLama = currentUser.user_metadata?.full_name || '';
  const namaBaru = prompt('Masukkan nama baru Ayah / Bunda:', namaLama);
  if (namaBaru && namaBaru.trim() !== '') {
    const { error } = await supabaseClient.auth.updateUser({
      data: { full_name: namaBaru.trim() }
    });
    if (!error) muatIdentitasUser();
  }
}

document.getElementById('logout-btn').addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  window.location.href = 'index.html';
});