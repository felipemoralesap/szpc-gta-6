// OBJETIVO: dar comportamento ao site do GTA VI com JavaScript.

// 1. MENU QUE SOME AO ROLAR
const menu = document.getElementById("menu");
const blocos = document.querySelectorAll(".aparecer");
const video = document.querySelector(".capa-video");
const capa = document.querySelector(".capa");
const capaConteudo = document.querySelector(".capa-conteudo");
const capaBarra = document.querySelector(".capa-barra");

if (menu) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            menu.classList.add("menu-rolado");
        } else {
            menu.classList.remove("menu-rolado");
        }
    });
}

// 2. BLOCOS QUE APARECEM
if (blocos.length > 0) {
    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
            }
        });
    });

    blocos.forEach(function (bloco) {
        observador.observe(bloco);
    });
}

// 3. VÍDEO QUE ANDA COM O SCROLL
if (window.gsap && window.ScrollTrigger && video && capa) {
    gsap.registerPlugin(ScrollTrigger);

    const iniciarHeroVideo = function () {
        if (!Number.isFinite(video.duration) || video.duration <= 0) {
            return;
        }

        video.muted = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "true");
        video.currentTime = 0;

        gsap.set(video, {
            opacity: 0,
            scale: 1.02
        });

        gsap.timeline({
            scrollTrigger: {
                trigger: capa,
                start: "top top",
                end: "+=1000",
                scrub: 1.2,
                pin: true,
                
            }
        })
            .to(video, {
                opacity: 1,
                scale: 1,
                duration: 0.2,
                ease: "none"
            }, 0)
            .to(capaConteudo, {
                opacity: 0,
                y: -30,
                scale: 0.96,
                duration: 0.2,
                ease: "none"
            }, 0)
            .to(capaBarra, {
                opacity: 0,
                y: 20,
                duration: 0.2,
                ease: "none"
            }, 0)
            .to(video, {
                currentTime: video.duration,
                duration: 1,
                ease: "none"
            }, 0);

        video.play().catch(function () {
            // autoplay bloqueado em alguns navegadores; o scroll ainda controla a reprodução
        });
    };

    if (video.readyState >= 2) {
        iniciarHeroVideo();
    } else {
        video.addEventListener("loadedmetadata", iniciarHeroVideo, { once: true });
    }
}

