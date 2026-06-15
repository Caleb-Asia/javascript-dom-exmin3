const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('uname');
const passwordInput = document.getElementById('pwd');
const modal = document.querySelector('.modal');
const tryAgainButton = document.querySelector('.modal .btn');

if (modal) {
  modal.style.display = 'none';
}

if (loginForm) {
  loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const username = usernameInput ? usernameInput.value : '';
    const password = passwordInput ? passwordInput.value : '';

    if (username === 'user5768' && password === '12345678') {
      window.location.href = 'index.html';
    } else if (modal) {
      modal.style.display = 'block';
    }
  });
}

if (tryAgainButton && modal) {
  tryAgainButton.addEventListener('click', function() {
    modal.style.display = 'none';
  });
}

window.addEventListener('click', function(event) {
  if (modal && event.target === modal) {
    modal.style.display = 'none';
  }
});

const toggleButton = document.querySelector('.btn-toggle-nav');
const sidebar = document.querySelector('.nav-sidebar');
const links = document.querySelectorAll('.nav-sidebar a');
let isSidebarOpen = false;

if (toggleButton && sidebar) {
  toggleButton.addEventListener('click', function() {
    isSidebarOpen = !isSidebarOpen;

    if (isSidebarOpen) {
      sidebar.style.width = '272px';
      toggleButton.style.transform = 'rotate(90deg)';
      links.forEach(link => {
        link.style.opacity = '1';
        link.style.pointerEvents = 'auto';
      });
    } else {
      sidebar.style.width = '50px';
      toggleButton.style.transform = 'rotate(0deg)';
      links.forEach(link => {
        link.style.opacity = '0';
        link.style.pointerEvents = 'none';
      });
    }
  });
}
