function guardarCarta() {
  const mensaje = document.getElementById('mensaje').value;
  if (mensaje) {
    localStorage.setItem('cartaFuturo', mensaje);

    if (!localStorage.getItem('cartaTiempo')) {
      localStorage.setItem('cartaTiempo', Date.now());
    }
    alert('Se guardo la carta');
  } else {
    alert('Escribe algo antes de mandar');
  }
}

function cargarCarta() {
  const mensajeGuardado = localStorage.getItem('cartaFuturo');
  if (mensajeGuardado) {
    document.getElementById('mensaje').value = mensajeGuardado;
  }
}
function iniciarContador() {
  const inicio = Number(localStorage.getItem('cartaTiempo'));
  if (!inicio) return;

  setInterval(() => {
    const diff = Date.now() - inicio; 

    const segundosTotales = Math.floor(diff / 1000);
    const dias = Math.floor(segundosTotales / (24 * 60 * 60));
    const horas = Math.floor((segundosTotales % (24 * 60 * 60)) / 3600);
    const minutos = Math.floor((segundosTotales % 3600) / 60);
    const segundos = segundosTotales % 60;

    document.getElementById('contador').textContent =
      `Tiempo desde la creación: ${dias} días, ${horas} horas, ${minutos} minutos, ${segundos} segundos`;
  }, 1000);
}
window.onload = function () {
  cargarCarta();
  iniciarContador();
};
document.getElementById('input-imagenes').addEventListener('change', function (e) {
  const archivos = e.target.files;

  for (let i = 0; i < archivos.length; i++) {
    const archivo = archivos[i];

    
    if (!archivo.type.startsWith('image/')) continue;

    const lector = new FileReader();
    lector.onload = function (evento) {
      
      const img = document.createElement('img');
      img.style.position = 'relative';
      img.src = evento.target.result;
      img.style.width = '30vw';
      img.style.height = '40vh';
      img.style.margin = '5vh';
      img.style.borderRadius = '8px';
      img.style.boxShadow = '0 0 5px rgba(0,0,0,0.3)';
      img.style.marginLeft = '140vh';
      img.style.marginTop = '-7vh';
      document.getElementById('galeria').appendChild(img);
    };

    lector.readAsDataURL(archivo);
  }
});