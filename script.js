function enviarPedido(e) {
    e.preventDefault();
    const nombre   = document.getElementById('nombre').value;
    const celular  = document.getElementById('celular').value;
    const producto = document.getElementById('producto').value;
    const mensaje  = document.getElementById('mensaje').value;

    // Armar mensaje de WhatsApp
    const texto = `¡Hola Boreal! 🕯️%0ASoy *${nombre}*%0ATeléfono: ${celular}%0AProducto: ${producto}%0A${mensaje ? 'Mensaje: ' + mensaje : ''}`;

    // Redirige a WhatsApp (cambia el número por el real)
    window.open(`https://wa.me/573000000000?text=${texto}`, '_blank');

    document.getElementById('form-msg').style.display = 'block';
    e.target.reset();
}