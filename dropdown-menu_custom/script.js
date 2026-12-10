// 「.menu-click」内のLI要素のうち、.sub-menu を子に持つものを取得
const menuItems = document.querySelectorAll(".menu-click li:has(> .sub-menu)");

// すべてのサブメニューを閉じる共通関数（引数で「除外したいメニュー」を指定できる）
function closeAllSubMenus(exceptSubMenu = null) {
    menuItems.forEach(item => {
        const subMenu = item.querySelector(".sub-menu");
        if (subMenu && subMenu !== exceptSubMenu) {
            subMenu.classList.remove("active");
        }
    });
}

// 1. メニュークリック時の処理（排他制御）
menuItems.forEach(item => {
    item.addEventListener("click", (e) => {
        e.preventDefault();

        const subMenu = item.querySelector(".sub-menu");
        if (subMenu) {
            // クリックされたメニュー「以外」をすべて閉じる
            closeAllSubMenus(subMenu);

            // クリックされたメニューの開閉を切り替え
            subMenu.classList.toggle("active");
        }
    });
});

// 2. 外側クリックで閉じる処理
document.addEventListener("click", (e) => {
    // クリックされた場所が「サブメニューを持つli」の内側でなければすべて閉じる
    if (!e.target.closest(".menu-click li:has(> .sub-menu)")) {
        closeAllSubMenus();
    }
});