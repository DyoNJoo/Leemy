const animationMove = function(selector) {
    const targetEl = document.querySelector(selector);
    if (!targetEl) return;

    const browserScrollY = window.pageYOffset;
    const headerEl = document.querySelector("header");
    const headerHeight = headerEl ? headerEl.offsetHeight : 0;
    const targetScrollY = Math.max(
        0,
        targetEl.getBoundingClientRect().top + browserScrollY - headerHeight
    );

    window.scrollTo({top : targetScrollY, behavior: 'smooth'});
}

const scrollMoveEl = document.querySelectorAll("[data-animation-scroll='true']");

for (let i = 0; i < scrollMoveEl.length; i++) {
    scrollMoveEl[i].addEventListener('click', function(e) {
        const target = this.dataset.target;
        animationMove(target);
    });
}
