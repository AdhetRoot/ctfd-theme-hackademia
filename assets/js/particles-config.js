// ============================================================================
// PARTICLES CONFIG - ESTILO CTF (Rojo / Negro)
// ============================================================================

const options = {
    // Cantidad de partículas
    particleCount: 100,
    
    // Velocidad de movimiento (más lento para efecto elegante)
    speed: 0.3,
    
    // Colores: rojo y variantes
    color: '#ff0000',           // Rojo puro
    color2: '#ff4444',          // Rojo más claro
    
    // Tamaño de las partículas
    size: 3,
    
    // Distancia para conectar partículas
    connectionDistance: 150,
    
    // Color de las líneas de conexión (rojo)
    connectionColor: '#ff0000',
    
    // Opacidad de las líneas
    connectionOpacity: 0.3,
    
    // Ancho de las líneas
    connectionWidth: 1,
    
    // Efecto al pasar el mouse
    mouseInteraction: 'repulse',
    
    // Radio de interacción del mouse
    mouseRadius: 200,
    
    // Forma de las partículas: 'circle' | 'square' | 'triangle' | 'star'
    shape: 'circle',
    
    // Animación de opacidad
    opacityAnimation: true,
    
    // Animación de tamaño
    sizeAnimation: true,
    
    // Fondo transparente
    transparent: true,
};

export default options;