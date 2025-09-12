document.querySelectorAll('.nav-list li').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.nav-list li').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});
