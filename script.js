// script.js - Versión corregida
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('pedidoForm');
    
    if (!form) return; // Si no existe el formulario, salir
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // 1. Capturar los datos del formulario
        const nombre = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const descripcion = form.querySelector('textarea').value;
        
        // 2. Crear objeto con los datos
        const datos = {
            nombre: nombre,
            email: email,
            descripcion: descripcion,
            fecha: new Date().toISOString()
        };
        
        try {
            // 3. Enviar a Supabase
            const response = await fetch('https://auzgpjoteyggnavzjnmp.supabase.co/rest/v1/pedidos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF1emdwam90ZXlnZ25hdnpqbm1wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3NTA0OTEsImV4cCI6MjA4MDMyNjQ5MX0.urcV9uw1H6GKJw97IEKZH9LEAiFH5Olobfljo9y2WNE',
                    'Authorization': 'public' // ← REEMPLAZA ESTO
                },
                body: JSON.stringify(datos)
            });
            
            if (response.ok) {
                alert('✅ Pedido recibido. Te contactaremos pronto.');
                form.reset(); // Limpiar formulario
            } else {
                const error = await response.json();
                console.error('Error Supabase:', error);
                alert('⚠️ Hubo un error. Por favor, inténtalo de nuevo.');
            }
            
        } catch (error) {
            console.error('Error de conexión:', error);
            alert('⚠️ Error de conexión. Por favor, revisa tu internet.');
        }
    });
});