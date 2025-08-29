let participantes = [];

function agregarParticipante() {
  const input = document.getElementById("nombre");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor ingresa un nombre");
    return;
  }

  participantes.push(nombre);
  mostrarParticipantes();
  input.value = "";
}

function mostrarParticipantes() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  participantes.forEach((nombre) => {
    const li = document.createElement("li");
    li.textContent = nombre;
    lista.appendChild(li);
  });
}

function sortearAmigo() {
  if (participantes.length < 2) {
    alert("Debe haber al menos 2 participantes para sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * participantes.length);
  const amigoSecreto = participantes[indice];

  document.getElementById("resultado").textContent =
    "🎁 El amigo secreto es: " + amigoSecreto;
}
