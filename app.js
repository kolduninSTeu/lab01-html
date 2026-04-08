
const btn = document.querySelector("button#magic-btn");

if (btn) {
    btn.addEventListener("click", () => {
        const oldText = btn.textContent;
        btn.textContent = "ТИ НАТИСНУВ(ЛА) МЕНЕ!! ❤";
        
        setTimeout(() => (btn.textContent = oldText), 1000);
    });
}