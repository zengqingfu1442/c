const modal = document.querySelector('#modal');
const toast = document.querySelector('.toast');

document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', () => modal.showModal());
});

document.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

document.querySelectorAll('.filters button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filters .active').classList.remove('active');
    button.classList.add('active');
    document.querySelectorAll('.course').forEach((course) => {
      course.classList.toggle('hidden', button.dataset.filter !== 'all' && course.dataset.category !== button.dataset.filter);
    });
  });
});

document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    modal.close();
    form.reset();
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 3000);
  });
});

const menu = document.querySelector('.menu-btn');
menu.addEventListener('click', () => {
  const open = document.querySelector('.nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
