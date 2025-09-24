let amigos = [];

function asignarTextoElemento(elemento, text) {
    let elementHTML = document.querySelector(elemento);
    elementHTML.innerHTML = text;
}

function limpiarCampo() {
    document.querySelector('#amigo').value = '';
}

function agregarAmigo() {
    let nombreAmigo = document.getElementById('amigo').value.trim();
    
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }
    
    amigos.push(nombreAmigo);
    limpiarCampo();
    actualizarListaAmigos();
}


function sortearAmigo() {
    if (amigos.length === 0) {
        alert('No existe ningún amigo para sortear');
        return;
    }
    
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSeleccionado = amigos[indiceAleatorio];
    
    document.getElementById('resultado').innerHTML = `El amigo secreto es: ${amigoSeleccionado}`;
}


function actualizarListaAmigos() {
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';
    
    amigos.forEach(function(amigo) {
        let nuevoElemento = document.createElement('li');
        nuevoElemento.textContent = amigo;
        listaAmigos.appendChild(nuevoElemento);
    });
}
