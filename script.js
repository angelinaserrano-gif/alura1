// Variáveis para os elementos dos olhos
const eyeLeftWhite = document.getElementById('eyeLeftWhite');
const eyeRightWhite = document.getElementById('eyeRightWhite');
const irisLeft = document.getElementById('irisLeft');
const irisRight = document.getElementById('irisRight');
const pupilLeft = document.getElementById('pupilLeft');
const pupilRight = document.getElementById('pupilRight');
const monaLisa = document.querySelector('.mona-lisa');

// Função para mover os olhos seguindo o mouse
document.addEventListener('mousemove', (e) => {
    moveEyes(e.clientX, e.clientY);
});

// Suporte para toque em dispositivos móveis
document.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
        moveEyes(e.touches[0].clientX, e.touches[0].clientY);
    }
});

function moveEyes(mouseX, mouseY) {
    // Obter a posição do SVG
    const svgRect = monaLisa.getBoundingClientRect();
    const svgCenterX = svgRect.left + svgRect.width / 2;
    const svgCenterY = svgRect.top + svgRect.height / 2;
    
    // Calcular o ângulo entre o mouse e o centro do SVG
    const angle = Math.atan2(mouseY - svgCenterY, mouseX - svgCenterX);
    
    // Distância máxima que a íris pode se mover
    const maxDistance = 8;
    
    // Calcular a nova posição das íris (olho esquerdo)
    const newIrisLeftX = 165 + Math.cos(angle) * maxDistance;
    const newIrisLeftY = 145 + Math.sin(angle) * maxDistance;
    
    // Calcular a nova posição das íris (olho direito)
    const newIrisRightX = 235 + Math.cos(angle) * maxDistance;
    const newIrisRightY = 145 + Math.sin(angle) * maxDistance;
    
    // Atualizar posição das íris
    irisLeft.setAttribute('cx', newIrisLeftX);
    irisLeft.setAttribute('cy', newIrisLeftY);
    irisRight.setAttribute('cx', newIrisRightX);
    irisRight.setAttribute('cy', newIrisRightY);
    
    // Atualizar posição das pupilas
    pupilLeft.setAttribute('cx', newIrisLeftX);
    pupilLeft.setAttribute('cy', newIrisLeftY);
    pupilRight.setAttribute('cx', newIrisRightX);
    pupilRight.setAttribute('cy', newIrisRightY);
}

// Inicializar com posição padrão
moveEyes(window.innerWidth / 2, window.innerHeight / 2);

// Adicionar suporte para giroscópio em dispositivos móveis
if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
        // Usar a orientação do dispositivo para calcular a posição simulada do mouse
        const alpha = e.alpha || 0; // Z axis rotation
        const beta = e.beta || 0;   // X axis rotation
        const gamma = e.gamma || 0; // Y axis rotation
        
        // Converter para coordenadas de tela aproximadas
        const simulatedX = window.innerWidth / 2 + (gamma / 90) * window.innerWidth / 2;
        const simulatedY = window.innerHeight / 2 + (beta / 90) * window.innerHeight / 2;
        
        moveEyes(simulatedX, simulatedY);
    });
}

// Log para verificar se o script está funcionando
console.log('✨ Mona Lisa está pronta! Os olhos estão seguindo seu mouse.');