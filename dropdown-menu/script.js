// 「.menu」内のLI要素のうち、.sub-menu を子に持つものを取得
const menuItem = document.querySelectorAll(".menu li:has(> .sub-menu)");

menuItem.forEach(item => {
    item.addEventListener("click", (e) => {
        // aタグにリンクがある場合、サブメニューを開くだけなら画面遷移を防ぎたい
        e.preventDefault();

        // この <li> 内の .sub-menu を取得
        const subMenu = item.querySelector(".sub-menu");
        if(subMenu) {
            // .active クラスの ON/OFF で表示・非表示を切り替え
            subMenu.classList.toggle("active");
        }
    });
});