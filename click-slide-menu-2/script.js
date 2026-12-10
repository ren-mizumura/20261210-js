const btnOpen = document.querySelector("#menu-open");
const btnClose = document.querySelector("#menu-close");
const menuPanel = document.querySelector(".menu-container");
const menuItems = document.querySelectorAll(".menu li");

// メニューボタンをクリック
btnOpen.addEventListener("click", () => {
    menuPanel.classList.add("panel-open");

    // リンクを一つずつ表示
    menuItems.forEach((menuItem, index) => {
        menuItem.animate(
            {
                opacity: [0, 1],
                translate: ["2rem", 0],
            },
            {
                duration: 800,
                delay: 300 * index,
                fill: "forwards",
            }
        );
    });
});

// 閉じるボタンをクリック
btnClose.addEventListener("click", () => {
    menuPanel.classList.remove("panel-open");
    menuItems.forEach((menuItem) => {
        menuItem.animate(
            {
                opacity: [1, 0],
            },
            {
                duration: 800,
                fill: "forwards",
            }
        )
    })
})