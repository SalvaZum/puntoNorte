const menuBtn = document.getElementById("menu-btn");
const menuDiv = document.getElementById("menu-mobile");
const links = document.querySelectorAll('a');
const menuClose = document.getElementById("menu-close")

menuBtn.addEventListener("click", ()=>{
    menuDiv.classList.toggle("hidden");
    document.body.style.overflow = "hidden"
})
links.forEach(link=>{
    link.addEventListener("click", ()=>{
        menuDiv.classList.toggle("hidden");
        document.body.style.overflow = "visible"
    })
})
menuClose.addEventListener("click", ()=>{
    menuDiv.classList.toggle("hidden");
    document.body.style.overflow = "visible"
})