let btn = document.querySelector(".btn");
let loginForm = document.querySelector(".loginform");
let cl = document.querySelector(".close");
let cards = document.querySelectorAll(".icon-save");
btn.addEventListener("click",()=>{
            loginForm.classList.add("active");
});
cl.addEventListener("click",()=>{
            loginForm.classList.remove("active");
});
cards.forEach((card)=> {
    let unsave = card.querySelector(".book");
    let save = card.querySelector(".bookc");
    unsave.addEventListener("click", () => {
        unsave.style.display = "none";
        save.style.display = "block";
    });
    save.addEventListener("click", () => {
        save.style.display = "none";
        unsave.style.display = "block";
    });
});