AOS.init({
  duration: 600,
  easing: 'ease-out-cubic',
  once: false
});

// LINK SUPABASE
const SUPABASE_URL = 'https://jeqabborkcrcsevwwsie.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jeD7MmTUieuWe70gaxIhxA_4-6eatyO';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
let isRegisterMode = true;
const authCard = document.getElementById('auth-card');
const formTitle = document.getElementById('form-title');
const nameField = document.getElementById('name-field');
const roleField = document.getElementById('role-field');
const fullNameInput = document.getElementById('full-name');
const submitBtn = document.getElementById('submit-btn');
const toggleText = document.getElementById('toggle-text');
const toggleBtn = document.getElementById('toggle-btn');
const alertBox = document.getElementById('alert-box');

function showAlert(message, isError = false) {
  alertBox.textContent = message;
  alertBox.className = 'mb-4 p-3 rounded-xl text-sm text-center font-medium ' + (isError ? 'bg-red-50 text-red-600' : 'bg-teal-50 text-teal-700');
  alertBox.classList.remove('hidden');
}

toggleBtn.addEventListener('click', () => {
  isRegisterMode = !isRegisterMode;
  alertBox.classList.add('hidden');

  authCard.classList.remove('aos-animate');
  setTimeout(() => {
    if (isRegisterMode) {
      formTitle.textContent = 'Daftar Akun Dulu Yuk AyBun';
      nameField.style.display = 'block';
      roleField.style.display = 'block';
      fullNameInput.required = true;
      submitBtn.textContent = 'Daftar Sekarang';
      toggleText.textContent = 'Sudah punya akun?';
      toggleBtn.textContent = 'Masuk di sini';
    } else {
      formTitle.textContent = 'Masuk ke Akun AyBun';
      nameField.style.display = 'none';
      roleField.style.display = 'none';
      fullNameInput.required = false;
      submitBtn.textContent = 'Masuk';
      toggleText.textContent = 'Belum punya akun?';
      toggleBtn.textContent = 'Daftar sekarang';
    }
    authCard.classList.add('aos-animate');
  }, 80);
});

document.getElementById('auth-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const fullName = fullNameInput.value;
  const role = document.getElementById('user-role').value;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Menghubungkan ke server...';

  if (isRegisterMode) {
    const { data, error } = await supabaseClient.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          full_name: fullName,
          role: role
        }
      }
    });

    if (error) {
      showAlert('Gagal mendaftar', true);
    } else {
      showAlert('Pendaftaran berhasil! Membuka Dashboard...');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
    }
  } else {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: email,
      password: password
    });

    if (error) {
      showAlert('Email atau kata sandi salah', true);
    } else {
      showAlert('Berhasil masuk! Membuka Dashboard...');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
    }
  }

  submitBtn.disabled = false;
  submitBtn.textContent = isRegisterMode ? 'Daftar Sekarang' : 'Masuk';
});

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('mode') === 'login') {
  document.getElementById('toggle-btn').click();
}