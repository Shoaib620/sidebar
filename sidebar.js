// Sidebar Toggle Button
const toggleBtn = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

// Toggle open/close
toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// Navigation Active + Auto Close (Mobile)
document.querySelectorAll('.nav-list li').forEach(item => {
  item.addEventListener('click', function() {
    // sabhi items se active hatao
    document.querySelectorAll('.nav-list li').forEach(i => i.classList.remove('active'));
    this.classList.add('active');

    // agar mobile screen hai to click ke baad sidebar close karo
    if (window.innerWidth <= 768) {
      sidebar.classList.remove("open");
    }
  });
});
