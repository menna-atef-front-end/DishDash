// Start Navbar 
const hamburger = document.querySelector(".humburgar");
const navMenau = document.querySelector(".nav-menu");
hamburger.addEventListener("click", () =>{
    hamburger.classList.toggle("active");
    navMenau.classList.toggle("active")
})
document.querySelectorAll(".nav-link").forEach(n =>
     n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenau.classList.remove("active");
     }))
// Start Gallery Sider
let scrollSider = document.querySelector(".gallery");
let backBtn = document.getElementById("back");
let nextBtn = document.getElementById("next");
scrollSider.addEventListener("wheel", (evt) => {
    evt.preventDefault();
    scrollSider.scrollLeft += evt.deltaY;
    scrollSider.computedStyleMap.scrollBehavior = "auto";
})
nextBtn.addEventListener("click", ()=>{
    scrollSider.style.scrollBehavior = "smooth";
    scrollSider.scrollLeft += 900;
})
backBtn.addEventListener("click", ()=>{
    scrollSider.style.scrollBehavior = "smooth";
    scrollSider.scrollLeft -= 900;
})