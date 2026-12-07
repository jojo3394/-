const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.global-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'メニューを開く');
      menuButton.textContent = '☰';
    });
  });
}

// 画像ファイルがまだ配置されていない場合は、案内用プレースホルダーを表示
 document.querySelectorAll('img[data-placeholder]').forEach((img) => {
  img.addEventListener('error', () => {
    const placeholder = document.createElement('div');
    placeholder.className = 'media-placeholder';
    const message = document.createElement('span');
    message.textContent = img.dataset.placeholder;
    placeholder.appendChild(message);
    img.replaceWith(placeholder);
  }, { once: true });
});


// 動画ファイルが未配置・読み込み失敗の場合は案内を表示
document.querySelectorAll('video').forEach((video) => {
  video.addEventListener('error', () => {
    const placeholder = document.createElement('div');
    placeholder.className = 'media-placeholder';
    const message = document.createElement('span');
    message.textContent = '動画ファイルを videos フォルダに配置してください';
    placeholder.appendChild(message);
    video.replaceWith(placeholder);
  }, { once: true });
});
