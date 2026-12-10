const btnOpen = document.querySelector('#menu-open');
const btnClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('.menu-container');

// メニューボタンをクリック
btnOpen.addEventListener('click', () => {
  menuPanel.classList.add('panel-open');
});

// 閉じるボタンをクリック
btnClose.addEventListener('click', () => {
  menuPanel.classList.remove('panel-open');
});