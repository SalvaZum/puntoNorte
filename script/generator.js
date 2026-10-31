export function generateSocialMedia(trabajos) {
    const socialContainer = document.getElementById("socialMedia")
    const webContainer = document.getElementById("webSite")
    let htmlWeb = ``
    let htmlSocial = ``

    trabajos.forEach(trabajo =>{
        if (trabajo.type == "social"){
            htmlSocial += `
                <div class="relative">
                    <img id='touchable' src="${trabajo.url}" class="aspect-square object-cover rounded-xl w-full">
                    <p class="absolute bottom-0 left-0 w-full pt-12 pb-4 px-4 bg-gradient-to-t from-black via-black/70 to-transparent text-white text-sm">
                        ${trabajo.description}
                    </p>
                </div>
            `
        }else{
            htmlWeb += `
                <div class="relative ${trabajo.format == 'principal' ? 'col-span-3' : ''}">
                    <img id='touchable' src="${trabajo.url}" class="aspect-square object-cover rounded-xl w-full ${trabajo.format == 'principal' ? 'h-80' : ''}">
                    <p class="absolute bottom-0 left-0 w-full pt-12 pb-4 px-4 bg-gradient-to-t from-black via-black/70 to-transparent text-white text-sm">
                        ${trabajo.description}
                    </p>
                </div>
            `
        }
    })

    if (socialContainer){
        socialContainer.innerHTML = htmlSocial
    }
    if (webContainer){
        webContainer.innerHTML = htmlWeb
    }
}

export function generateTouchableImages(){
    const images = document.querySelectorAll('#touchable')
    const modalContainer = document.getElementById("modalContainer");
    const modalImg = document.getElementById("modalImg");

    images.forEach(image =>{
        image.addEventListener("click", (e)=>{
            modalImg.src = e.target.src
            modalContainer.classList.add("flex")
            modalContainer.classList.remove("hidden")
        })
    })

    modalContainer.addEventListener("click", ()=>{
        modalContainer.classList.add("hidden")
        modalContainer.classList.remove("flex")
        modalImg.src = ""
    })
}