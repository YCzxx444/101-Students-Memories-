/**
 * 101 Memories - Vanilla JavaScript Interactions
 * 新增：1. 自动换屏轮播相片  2. 白天/夜晚模式动态切换与切换图标
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==================== 1. 白天/夜晚模式切换 (Dark/Light Theme) ====================
  const themeToggleBtn = document.getElementById('themeToggle');
  
  // 检查本地保存的偏好，默认设为白天模式
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggleBtn.textContent = savedTheme === 'dark' ? '🌙' : '☀️';

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggleBtn.textContent = newTheme === 'dark' ? '🌙' : '☀️';
  });

  // ==================== 2. Hero 相片墙自动换屏/轮播 ====================
  const photos = document.querySelectorAll('#heroPhotoStack .photo');
  let currentPhotoIndex = 0;

  if (photos.length > 0) {
    setInterval(() => {
      // 移除上一个 active 类
      photos[currentPhotoIndex].classList.remove('active');
      
      // 切换到下一张
      currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
      
      // 增加 active 类使其放大置顶
      photos[currentPhotoIndex].classList.add('active');
    }, 3000); // 每 3 秒自动轮播换屏一次
  }

  // ==================== 3. Scroll Reveal 滚动显现动画 ====================
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 120;

    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight - revealPoint) {
        element.classList.add('visible');
      }
    });
  };

  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  // ==================== 4. Active Navigation Highlight 导航高亮 ====================
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  const highlightNavOnScroll = () => {
    let scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll);

  // ==================== 5. Video Play Interaction 视频控制 ====================
  const video = document.getElementById('mainVideo');
  const playBtn = document.getElementById('playBtn');

  if (video && playBtn) {
    const toggleVideoPlay = () => {
      if (video.paused) {
        video.play();
        playBtn.textContent = '❚❚';
        playBtn.style.opacity = '0.3';
      } else {
        video.pause();
        playBtn.textContent = '▶';
        playBtn.style.opacity = '1';
      }
    };

    playBtn.addEventListener('click', toggleVideoPlay);
    video.addEventListener('click', toggleVideoPlay);
  }

});
