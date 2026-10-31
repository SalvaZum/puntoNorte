// LOOPS
function animationLoop(obj){
    gsap.to(obj, {
        y: ()=>{
            if (obj != '.planet2'){
                return "+=15"
            }else{
                return "-=10"
            }
        },
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
    })
}
animationLoop('#astronauta')
animationLoop('#cohete')
animationLoop('.planet2')

// ANIMACION TEXTOS
const title = new SplitType('#hero-title', { types: 'words, chars' });
const subtitle = new SplitType('#subtitle', { types: 'words, chars' });
const subtitle_2 = new SplitType('#subtitle-2', { types: 'words, chars' });
const subtitle_3 = new SplitType('#subtitle-3', { types: 'words, chars' });
const subtitle_4 = new SplitType('#subtitle-4', { types: 'words, chars' });
const subtitle_5 = new SplitType('#subtitle-5', { types: 'words, chars' });
const subtitle_6 = new SplitType('#subtitle-6', { types: 'words, chars' });

function animateText(chars, trigger){
    gsap.from(chars, {
        opacity: 0,
        x: -50, 
        duration: 0.09,
        stagger: 0.03,
        ease: "power2.out",
        scrollTrigger: {
            trigger: trigger,
            end: "center 10%",
            toggleActions: "play reverse play reverse",
        }
    });
}

animateText(title.chars, "#hero-title");
animateText(subtitle.chars, "#subtitle");
animateText(subtitle_2.chars, "#subtitle-2");
animateText(subtitle_3.chars, "#subtitle-3");
animateText(subtitle_4.chars, "#subtitle-4");
animateText(subtitle_5.chars, "#subtitle-5");
animateText(subtitle_6.chars, "#subtitle-6");

// FADE-IN
function fadeIn(obj){
    if (innerWidth >= 768){
        gsap.fromTo(obj, {
            y: "-=5",
            opacity: 0,
        }, {
            y: "+=5",
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                start: "center 90%",
                end: "center 10%",
                trigger: obj,
                toggleActions: "play reverse play reverse",
            }
        }) 
    }  
}

fadeIn('#astronauta')
fadeIn('#cohete')
fadeIn('#equipo')
fadeIn('#flujoDeTrabajo')
fadeIn('.planet')
fadeIn('#contact')
fadeIn('#contactSection')
fadeIn('#preguntas')
