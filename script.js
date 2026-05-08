document.querySelectorAll('.toggle-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.toggle-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const target = button.dataset.target;
    document.querySelectorAll('.login-form').forEach(form => {
      form.classList.toggle('active', form.id === target);
    });
  });
});

const currentPath = window.location.pathname.split('/').pop();
document.querySelectorAll('.sidebar-nav .nav-item').forEach(link => {
  const linkPath = link.getAttribute('href').split('/').pop();
  if (linkPath === currentPath || (currentPath === '' && linkPath === 'admin.html')) {
    link.classList.add('active');
  }
});
