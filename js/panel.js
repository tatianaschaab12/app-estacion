async function cargarEstaciones() {
  const respuesta = await fetch('https://mattprofe.com.ar/proyectos/app-estacion/api/estaciones.php');
  const estaciones = await respuesta.json();
  const template = document.querySelector('#template-estacion');
  const contenedor = document.querySelector('#lista-estaciones');
  estaciones.forEach(est => {
    const clon = template.content.cloneNode(true);
    clon.querySelector('.apodo').textContent = est.apodo;
    clon.querySelector('.ubicacion').textContent = est.ubicacion;
    clon.querySelector('.visitas').textContent = 'Visitas: ' + est.visitas;
    clon.querySelector('button').onclick = () => window.location.href = 'index.php?url=detalle/' + est.chipid;
    contenedor.appendChild(clon);
  });
}
cargarEstaciones();
