// FORMULARIO
(function() {
    emailjs.init({
        publicKey: "Pgy0q_-GClm5XmSam",
    });
})();

const templateID = "template_7gs6h4r"
const serviceID = "service_g7z9j7t"
const btnForm = document.getElementById("btnForm")
const form = document.getElementById("contact-form")

form.addEventListener("submit", function(e){
    e.preventDefault();

    btnForm.textContent = "Enviando...";
    btnForm.disabled = true;

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            btnForm.disabled = false;
            btnForm.textContent = "Enviar Mensaje";
            alert('¡Correo enviado con éxito!');
            form.reset();

        }, (err) => {
            alert('Error al enviar el mensaje: ' + JSON.stringify(err));
        });
})

// GENERADOR DINAMICO CARD CLIENTES
const clienteContainer = document.getElementById("clienteContainer")
const clientes = [
    { img: "/assets/img/logosClientes/han-ra.png", alt: "logo Han-Ra", page: "/pages/hanRa.html", rounded: "" },
    { img: "/assets/img/logosClientes/crisalidad.png", alt: "logo Crisalidad", page: "/pages/crisalidad.html", rounded: "" },
    { img: "/assets/img/logosClientes/swInmobiliaria.png", alt: "logo swInmobiliaria", page: "/pages/swInmobiliaria.html", rounded: "" },
    { img: "/assets/img/logosClientes/alitechpro.png", alt: "logo Ali Tech Pro", page: "/pages/aliTech.html", rounded: "rounded-full" },
    { img: "/assets/img/logosClientes/consul.png", alt: "logo Consultorio Medico Privado", page: "/pages/consultorio.html", rounded: "" },
    { img: "/assets/img/logosClientes/tasaciones.png", alt: "logo Tasaciones Cordoba", page: "/pages/tasacionesCordoba.html", rounded: "" },
]

function generateCard(e){
    const html = `
        <a href=${e.page} class="w-full h-52 border-2 border-blue-500/50 rounded-xl bg-gradient-to-tr from-blue-950 via-blue-950/30 to-blue-950 flex justify-center hover:-translate-y-3 transition-transform">
            <img class="m-2 ${e.rounded}" src=${e.img} alt=${e.alt}>
        </a>`
        
    clienteContainer.innerHTML += html
}

addEventListener("DOMContentLoaded", ()=>{
    clientes.forEach(cliente => generateCard(cliente))
})

