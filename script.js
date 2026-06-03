let ambientTrack, glitchSFX;

const captainsMedia = [
    {
        file: "vcl.jpg",
        bio: "Comandante cibernética con chasis industrial y motor sónico de 180 BPM, experta en distorsionar comunicaciones enemigas.",
        area: "Misión: Infiltrar frecuencias subsónicas en redes telefónicas para inducir un trance hipnótico en los líderes mundiales."
    },
    {
        file: "oneiromancer.jpg",
        bio: "Ingeniero psiónico que hackea el sistema nervioso orgánico mediante pulsos electromagnéticos y alucinaciones 3D.",
        area: "Misión: Emitir ruido rosa digital en la nube para malear la arquitectura urbana desde el espacio."
    },
    {
        file: "aleja vargas.jpg",
        bio: "Estratega de distorsión armónica que utiliza simbología neotribal y texturas visuales complejas para bloquear sistemas defensivos.",
        area: "Misión: Desplegar satélites con ondas invertidas para cancelar el ruido de los motores humanos y colapsar la logística."
    },
    {
        file: "yago fuerte.jpg",
        bio: "General de asalto con armadura osciladora de ondas de choque, capaz de fragmentar materia sólida mediante síntesis granular.",
        area: "Misión: Destruir servidores principales con ráfagas de distorsión analógica para fundir sus microprocesadores."
    },
    {
        file: "deniel.jpg",
        bio: "Agente de infiltración molecular que se mimetiza con señales Wi-Fi e inserta código malicioso sin dejar rastro.",
        area: "Misión: Alterar algoritmos de streaming para volver a la población dependiente de frecuencias que debilitan el lóbulo frontal."
    },
    {
        file: "the corrosive.jpg",
        bio: "Alquimista digital que diseña virus biomecánicos tipo bitcrusher, degradando la tecnología y la materia viva.",
        area: "Misión: Infectar la red eléctrica con un bucle de retroalimentación ácida para inducir un parpadeo que colapse la productividad."
    },
    {
        file: "dracuanna.jpg",
        bio: "Matriarca que recombina ADN humano con código ejecutable para crear autómatas híbridos leales a su colmena.",
        area: "Misión: Transmitir código genético modificado por radio de onda corta para alterar las funciones motrices humanas."
    },
    {
        file: "davidcore.jpg",
        bio: "Comandante cinético cuya armadura genera impactos masivos basados en bombos tácticos y frecuencias de choque.",
        area: "Misión: Activar generadores de sub-bajos en fallas tectónicas para desactivar las comunicaciones satelitales."
    },
    {
        file: "zangerforce.jpg",
        bio: "Estratega táctico que calcula vectores de invasión geométricos mientras pilota naves de propulsión electromagnética de alta velocidad.",
        area: "Misión: Desplegar un domo atmosférico como filtro pasabajos para aislar las comunicaciones externas de la Tierra."
    },
    {
        file: "reikem.jpg",
        bio: "Maestro del procesamiento de señales que utiliza ecos y retardos temporales para duplicar virtualmente sus tropas.",
        area: "Misión: Introducir un desfase de milisegundos en los sistemas GPS para desatar el caos en el transporte y la defensa."
    }
];

let currentCaptainIndex = 0;
let selectedCaptain = null;

function initAudioSystem() {
    if (!glitchSFX) {
        glitchSFX = new Audio('assets/audio/glitch_effect.mp3');
        ambientTrack = new Audio('assets/audio/ambient_loop.mp3');
        ambientTrack.loop = true;
        ambientTrack.volume = 0.16;

        const volSlider = document.getElementById('master-vol-slider');
        const volDisplay = document.getElementById('vol-display');
        
        if (volSlider && volDisplay) {
            volSlider.addEventListener('input', (e) => {
                const value = e.target.value;
                if (ambientTrack) ambientTrack.volume = value * 0.4;
                volDisplay.innerText = Math.round(value * 100) + "%";
            });
        }
    }
}

function triggerAudioGlitch() {
    if (glitchSFX) {
        glitchSFX.currentTime = 0;
        glitchSFX.volume = 0.2;
        glitchSFX.play().catch(() => {});
    }
}

window.onload = () => {
    if (typeof initThreeEngine === "function") {
        initThreeEngine();
    }
    
    const introScreen = document.getElementById('screen-intro');
    const startScreen = document.getElementById('screen-start');
    const startTitle = document.getElementById('start-title');
    const startSubtitle = document.getElementById('start-subtitle');
    const startBtn = document.getElementById('main-start-btn');
    
    gsap.to("#main-logo-intro", { 
        opacity: 1, 
        duration: 1.5, 
        ease: "power2.inOut",
        onComplete: () => {
            setTimeout(() => {
                gsap.to("#main-logo-intro", { 
                    opacity: 0, 
                    duration: 0.8, 
                    ease: "power2.inOut",
                    onComplete: () => {
                        if (introScreen) introScreen.style.display = 'none';
                        if (startScreen) {
                            startScreen.style.display = 'flex';
                            gsap.to(startScreen, { 
                                opacity: 1, 
                                duration: 0.5,
                                onComplete: () => {
                                    const tl = gsap.timeline();
                                    tl.to(startTitle, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
                                      .to(startSubtitle, { opacity: 0.85, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.2")
                                      .to(startBtn, { 
                                          opacity: 1, 
                                          scale: 1, 
                                          duration: 0.5, 
                                          ease: "power2.out",
                                          onComplete: () => {
                                              if (startBtn) startBtn.style.pointerEvents = "auto";
                                          }
                                      }, "-=0.1");
                                }
                            });
                        }
                    }
                });
            }, 1500);
        }
    });
};

function startActo2() {
    const startScreen = document.getElementById('screen-start');
    if (startScreen) startScreen.style.display = 'none';

    const bootScreen = document.getElementById('screen-device-boot');
    const bootProgress = document.getElementById('boot-progress-fill');
    const bootStatusText = document.getElementById('boot-status-text');
    
    if (bootScreen) bootScreen.style.display = 'flex';
    initAudioSystem();
    if (ambientTrack) ambientTrack.play().catch(() => {});

    let progress = 0;
    const bootInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 4;
        if (progress >= 100) {
            progress = 100;
            clearInterval(bootInterval);
            
            if (bootStatusText) bootStatusText.innerText = "DEVICE READY // DEPLOYING SYSTEM";
            setTimeout(() => {
                if (bootScreen) bootScreen.style.display = 'none';
                const mobileScreen = document.getElementById('screen-mobile');
                if (mobileScreen) mobileScreen.classList.add('active');
                
                runSystemClock();
                initInvasionCountdown();
            }, 600);
        }
        if (bootProgress) bootProgress.style.width = progress + "%";
    }, 120);
}

function initInvasionCountdown() {
    const targetDate = new Date('June 6, 2026 00:00:00').getTime();
    const countdownContainer = document.getElementById('invasion-countdown');
    
    if (countdownContainer) {
        const updateCountdown = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;
            
            if (difference <= 0) {
                countdownContainer.innerText = "00d 00h 00m 00s // INVASIÓN INICIADA";
                return;
            }
            
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            countdownContainer.innerText = 
                days.toString().padStart(2, '0') + "d " +
                hours.toString().padStart(2, '0') + "h " +
                minutes.toString().padStart(2, '0') + "m " +
                seconds.toString().padStart(2, '0') + "s";
        };
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
}

function selectCaptainAction() {
    triggerAudioGlitch();
    selectedCaptain = captainsMedia[currentCaptainIndex];
    generateCaptainStoryCard();
}

function generateCaptainStoryCard() {
    if (!selectedCaptain) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#030506';
    ctx.fillRect(0, 0, 1080, 1920);

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = 'assets/img/' + selectedCaptain.file;

    img.onload = () => {
        ctx.strokeStyle = '#00ff66';
        ctx.lineWidth = 12;
        ctx.strokeRect(100, 350, 880, 1100);
        ctx.drawImage(img, 120, 370, 840, 1060);

        ctx.fillStyle = '#00ff66';
        ctx.textAlign = 'center';
        ctx.font = 'bold 50px Arial';
        ctx.fillText('LEALTAD, COMPROMISO Y PRESENCIA', 540, 200);
        ctx.fillText('A MI CAPITAN', 540, 280);

        const captainName = selectedCaptain.file.split('.')[0].toUpperCase();
        ctx.font = 'bold 120px Arial';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(captainName, 540, 1600);

        try {
            const link = document.createElement('a');
            link.download = 'M-WER_CAPITAN_' + captainName + '.png';
            link.href = canvas.toDataURL('image/png');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error("Error descarga:", err);
        }

        switchView('view-story-cta');
    };

    img.onerror = () => {
        switchView('view-story-cta');
    };
}

function switchView(targetId) {
    const currentActive = document.querySelector('.mobile-view.active');
    const targetView = document.getElementById(targetId);
    
    if (currentActive) {
        gsap.to(currentActive, { 
            opacity: 0, 
            scale: 0.96, 
            duration: 0.3, 
            ease: "power2.in",
            onComplete: () => {
                currentActive.classList.remove('active');
                deployNextView();
            }
        });
    } else {
        deployNextView();
    }

    function deployNextView() {
        if (targetView) {
            targetView.classList.add('active');
            gsap.fromTo(targetView, 
                { opacity: 0, scale: 1.04 }, 
                { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
            );
        }
    }
}

async function openNarration() {
    triggerAudioGlitch();
    switchView('view-narration-panel');
}

function avanzarSecuenciaGrupo(paso) {
    triggerAudioGlitch();
    const textoContenedor = document.getElementById('narration-text');
    const assetUniverso = document.getElementById('colony-universe-asset');
    
    const btnBuscar = document.getElementById('btn-buscar-grupo');
    const btnSig1 = document.getElementById('btn-grupo-sig-1');
    const btnSig2 = document.getElementById('btn-grupo-sig-2');
    const btnIrEscoger = document.getElementById('btn-ir-escoger');

    if (!textoContenedor) return;

    if (paso === 1) {
        if (assetUniverso) assetUniverso.style.display = "block";
        textoContenedor.innerText = "Los distintos capitanes de la colonia cumplen funciones muy importantes en la invasión";
        
        if (btnBuscar) btnBuscar.style.display = "none";
        if (btnSig1) btnSig1.style.display = "inline-block";
    } 
    else if (paso === 2) {
        textoContenedor.innerText = "Debes determinar cuál es tu capitán, y una vez lo escojas, determinaremos cuál será tu lugar en las filas";
        
        if (btnSig1) btnSig1.style.display = "none";
        if (btnSig2) btnSig2.style.display = "inline-block";
    } 
    else if (paso === 3) {
        textoContenedor.innerText = "Confiamos en ti, necesitamos conquistar la Tierra";
        
        if (btnSig2) btnSig2.style.display = "none";
        if (btnIrEscoger) btnIrEscoger.style.display = "inline-block";
    }
}

function openCaptainsPanel() {
    triggerAudioGlitch();
    switchView('view-captains-selection');
    renderCaptainMedia();
}

function renderCaptainMedia() {
    const captain = captainsMedia[currentCaptainIndex];
    const filename = captain.file;
    const displayTitle = document.getElementById('captain-display-title');
    const imgView = document.getElementById('captain-img-view');
    const videoView = document.getElementById('captain-video-view');
    const bioText = document.getElementById('bio-text');
    const areaText = document.getElementById('area-text');

    if (!displayTitle || !imgView || !videoView) return;

    const pureName = filename.substring(0, filename.lastIndexOf('.'));
    displayTitle.innerText = pureName.toUpperCase();

    if (bioText) bioText.innerText = captain.bio;
    if (areaText) areaText.innerText = captain.area;

    if (filename.endsWith('.mp4')) {
        imgView.style.display = "none";
        videoView.style.display = "block";
        videoView.src = "assets/vid/" + filename;
        videoView.load();
        videoView.play().catch(() => {});
    } else {
        videoView.style.display = "none";
        videoView.src = "";
        imgView.style.display = "block";
        imgView.src = "assets/img/" + filename;
    }
}

function navigateCaptains(direction) {
    triggerAudioGlitch();
    currentCaptainIndex += direction;
    
    if (currentCaptainIndex >= captainsMedia.length) {
        currentCaptainIndex = 0;
    } else if (currentCaptainIndex < 0) {
        currentCaptainIndex = captainsMedia.length - 1;
    }
    renderCaptainMedia();
}

function showInstallPrompt() {
    triggerAudioGlitch();
    switchView('view-install');
}

function startLoadingInstall() {
    switchView('view-loading-install');
    let currentProgress = 0;
    const progressFill = document.getElementById('install-progress-fill');
    
    const progressInterval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 5) + 3;
        if (currentProgress >= 100) {
            currentProgress = 100;
            clearInterval(progressInterval);
            setTimeout(() => { 
                triggerAudioGlitch(); 
                switchView('view-home'); 
            }, 700);
        }
        if (progressFill) progressFill.style.width = currentProgress + "%";
    }, 100);
}

function openEncryptionApp() {
    triggerAudioGlitch();
    switchView('view-app-fingerprint');
}

let fingerTimer;
function startFingerprintScan() {
    const scanLine = document.getElementById('fp-line');
    if (scanLine) {
        scanLine.style.display = "block";
        gsap.to(scanLine, { top: "100%", duration: 1.0, repeat: -1, yoyo: true, ease: "power1.inOut" });
    }
    
    fingerTimer = setTimeout(() => {
        if (scanLine) {
            gsap.killTweensOf(scanLine);
            scanLine.style.display = "none";
        }
        triggerAudioGlitch();
        
        const popup = document.getElementById('popup-fp-complete');
        if (popup) {
            popup.classList.remove('hidden');
            gsap.fromTo(popup, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3 });
        }
    }, 2400); 
}

function stopFingerprintScan() {
    clearTimeout(fingerTimer);
    const scanLine = document.getElementById('fp-line');
    if (scanLine) {
        gsap.killTweensOf(scanLine);
        scanLine.style.display = "none";
    }
}

async function goToFaceScan() {
    switchView('view-face-scan');
    const videoNode = document.getElementById('webcam');
    if (!videoNode) return;
    try {
        const videoStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: "user", width: 320, height: 320 } 
        });
        videoNode.srcObject = videoStream;
    } catch (err) {
        console.warn("Cámara no disponible.");
    }
}

function runFaceScan() {
    const startScanBtn = document.getElementById('btn-start-face-scan');
    if (startScanBtn) startScanBtn.style.display = "none";
    
    const faceBar = document.getElementById('face-scan-bar');
    if (faceBar) faceBar.style.display = "block";
    
    gsap.to(faceBar, { 
        top: "100%", 
        duration: 1.6, 
        repeat: 2, 
        yoyo: true, 
        ease: "none",
        onComplete: () => {
            if (faceBar) faceBar.style.display = "none";
            const faceIcon = document.getElementById('face-recognized-icon');
            if (faceIcon) faceIcon.style.display = "block";
            triggerAudioGlitch();
            
            setTimeout(() => {
                const finalPopup = document.getElementById('popup-encrypt-final');
                if (finalPopup) {
                    finalPopup.classList.remove('hidden');
                    gsap.fromTo(finalPopup, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.3 });
                }
            }, 800);
        }
    });
}

function startFinalTransformation() {
    const videoNode = document.getElementById('webcam');
    if (videoNode && videoNode.srcObject) {
        videoNode.srcObject.getTracks().forEach(track => track.stop());
    }

    switchView('view-transformation');
    let transformPercent = 0;
    const alienFill = document.getElementById('alien-fill-icon');
    const percentLabel = document.getElementById('transform-percent');

    const transInterval = setInterval(() => {
        transformPercent += 1;
        if (transformPercent >= 100) {
            transformPercent = 100;
            clearInterval(transInterval);
            
            if (alienFill) alienFill.style.filter = "drop-shadow(0 0 15px var(--cyber-purple))";
            const transBtn = document.getElementById('btn-transmutar');
            if (transBtn) {
                transBtn.style.display = "inline-block";
                gsap.fromTo(transBtn, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
            }
            triggerAudioGlitch();
        }
        if (alienFill) alienFill.style.clipPath = `inset(${100 - transformPercent}% 0 0 0)`;
        if (percentLabel) percentLabel.innerText = transformPercent + "%";
    }, 80); 
}

function showBadgePanel() {
    switchView('view-badge-panel');
    const nameInput = document.getElementById('alien-name-input');
    const nameOutput = document.getElementById('alien-name-output');
    
    if (nameInput && nameOutput) {
        nameInput.addEventListener('input', () => {
            nameOutput.innerText = nameInput.value.trim() !== "" ? nameInput.value.toUpperCase() : "---";
        });
    }
    
    const photoContainer = document.getElementById('badge-alien-photo');
    if (photoContainer) {
        const alienSVGs = [
            `<svg viewBox="0 0 100 100" style="width:75%; height:75%;"><path d="M50,15 C35,15 25,28 25,48 C25,65 38,82 50,82 C62,82 75,65 75,48 C75,28 65,15 50,15 Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="40" cy="45" r="5" fill="currentColor"/><circle cx="60" cy="45" r="5" fill="currentColor"/><path d="M42,65 Q50,70 58,65" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
            `<svg viewBox="0 0 100 100" style="width:75%; height:75%;"><path d="M50,12 L82,38 L70,85 L30,85 L18,38 Z" fill="none" stroke="currentColor" stroke-width="2"/><line x1="35" y1="48" x2="45" y2="52" stroke="currentColor" stroke-width="2"/><line x1="65" y1="48" x2="55" y2="52" stroke="currentColor" stroke-width="2"/><path d="M45,70 L55,70" stroke="var(--neon-green)" stroke-width="3"/><line x1="35" y1="60" x2="65" y2="60" stroke="currentColor" stroke-width="3" /></svg>`,
            `<svg viewBox="0 0 100 100" style="width:75%; height:75%;"><path d="M50,20 L80,50 L50,80 L20,50 Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M40,50 L60,50" stroke="var(--neon-green)" stroke-width="2"/></svg>`
        ];
        const randomIndex = Math.floor(Math.random() * alienSVGs.length);
        photoContainer.innerHTML = alienSVGs[randomIndex];
    }
}

async function downloadBadge() {
    const targetBadge = document.getElementById('badge-to-download');
    if (!targetBadge) return;
    
    html2canvas(targetBadge, { 
        backgroundColor: '#020304', 
        scale: 1, 
        logging: false,
        useCORS: true
    }).then(canvas => {
        const downloadLink = document.createElement('a');
        downloadLink.download = 'M_WER_COLONIA_DIPLOMA.png';
        downloadLink.href = canvas.toDataURL('image/png');
        downloadLink.click();
        
        switchView('view-social-cta');
    }).catch(err => {
        switchView('view-social-cta');
    });
}

function runSystemClock() {
    setInterval(() => {
        const now = new Date();
        const clockEl = document.getElementById('clock');
        if (clockEl) {
            clockEl.innerText = 
                now.getHours().toString().padStart(2, '0') + ":" + 
                now.getMinutes().toString().padStart(2, '0');
        }
    }, 1000);
}