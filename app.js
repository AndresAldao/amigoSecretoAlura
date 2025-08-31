// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();
  if (!nombre) {
    alert("Por favor, inserte un nombre.");
    return;
  }
  amigos.push(nombre);
  mostrarAmigos();
  input.value = "";
}

function mostrarAmigos() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";
  amigos.forEach(function(amigo) {
    const li = document.createElement("li");
    // Capitalizar la primera letra
    const nombreCapitalizado = amigo.charAt(0).toUpperCase() + amigo.slice(1);
    li.textContent = nombreCapitalizado;
    lista.appendChild(li);
  });
}


function sortearAmigo() {
  if (amigos.length === 0) {
    document.getElementById("resultado").innerHTML = "No hay amigos para sortear.";
    return;
  }
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const nombreSorteado = amigos[indiceAleatorio];
  // Capitalizar la primera letra
  const nombreCapitalizado = nombreSorteado.charAt(0).toUpperCase() + nombreSorteado.slice(1);
  document.getElementById("resultado").innerHTML = `El amigo sorteado es: <strong>${nombreCapitalizado}</strong>`;
}