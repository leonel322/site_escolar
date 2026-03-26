document.addEventListener('DOMContentLoaded', () => {
  feather.replace();

  // Estado da aplicação
  let mode = 'login'; // login | register
  let currentProfile = 'student';

  // cards principais
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const profileButtons = document.querySelectorAll('.profile-card');
  const forms = document.querySelectorAll('.profile-form');
  const adminCard = document.querySelector('[data-profile="admin"]');

  // Funções
  function hideAllForms() {
    forms.forEach(form => form.classList.add('hidden'));
  }

  function showCurrentForm() {
    const formId = `${mode}-${currentProfile}`;
    const form = document.getElementById(formId);
    if (form) form.classList.remove('hidden');
  }

  function updateForms() {
    hideAllForms();
    showCurrentForm();
  }

  function setActiveTab(active) {
    btnLogin.classList.remove('active');
    btnRegister.classList.remove('active');

    if (active === 'login') {
      btnLogin.classList.add('active');
    } else {
      btnRegister.classList.add('active');
    }
  }

  function resetProfileStyles() {
    profileButtons.forEach(btn => {
      btn.classList.remove(
        'border-blue-600',
        'bg-blue-50',
        'border-red-600',
        'bg-red-50'
      );
    });
  }

  function activateProfile(btn) {
    const isAdmin = btn.dataset.profile === 'admin';

    if (isAdmin) {
      btn.classList.add('border-red-600', 'bg-red-50');
    } else {
      btn.classList.add('border-blue-600', 'bg-blue-50');
    }
  }

  // Eventos – Tabs Login / Cadastro
  btnLogin.addEventListener('click', () => {
    mode = 'login';
    setActiveTab('login');

    adminCard.classList.remove('hidden');
    updateForms();
  });

  btnRegister.addEventListener('click', () => {
    mode = 'register';
    setActiveTab('register');

    // Admin não pode cadastrar
    adminCard.classList.add('hidden');

    if (currentProfile === 'admin') {
      currentProfile = 'student';
      resetProfileStyles();
      activateProfile(document.querySelector('[data-profile="student"]'));
    }

    updateForms();
  });

  //  Seleção de Perfil
  profileButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const profile = btn.dataset.profile;

      if (mode === 'register' && profile === 'admin') return;

      resetProfileStyles();
      activateProfile(btn);

      currentProfile = profile;
      updateForms();
    });
  });

  // Inicialização
  activateProfile(document.querySelector('[data-profile="student"]'));
  updateForms();
});