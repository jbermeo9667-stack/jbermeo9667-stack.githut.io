// Verificar que las imágenes se cargan correctamente
function verificarImagenes() {
    console.log('🔍 Verificando carga de imágenes...');
    
    const imagenes = [
        { src: 'assets/images/profile.jpg', elemento: '.hero-img' },
        { src: 'assets/images/projects/project1.jpg', elemento: '.portfolio-item:nth-child(1) img' },
        { src: 'assets/images/projects/project2.jpg', elemento: '.portfolio-item:nth-child(2) img' },
        { src: 'assets/images/projects/project3.jpg', elemento: '.portfolio-item:nth-child(3) img' }
    ];

    imagenes.forEach((imgInfo) => {
        const img = new Image();
        img.onload = function() {
            console.log(`✅ ${imgInfo.src} - CARGADA CORRECTAMENTE`);
        };
        img.onerror = function() {
            console.log(`❌ ${imgInfo.src} - NO SE ENCUENTRA`);
            console.log('   📍 Ruta esperada: ' + imgInfo.src);
            console.log('   💡 Solución: Verifica que el archivo existe en esa ubicación');
        };
        img.src = imgInfo.src;
    });
}

// Ejecutar cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(verificarImagenes, 1000);
});