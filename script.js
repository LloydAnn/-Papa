document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openBtn');
    const cover = document.getElementById('cover');
    const letter = document.getElementById('letter');

    openBtn.addEventListener('click', () => {
        // Ocultar la portada
        cover.style.display = 'none';
        
        // Mostrar la estructura de la carta
        letter.style.display = 'block';
        
        // Aplicar la clase 'visible' con un ligero retraso 
        // para que la animación de CSS funcione correctamente
        setTimeout(() => {
            letter.classList.add('visible');
        }, 50);
    });
});