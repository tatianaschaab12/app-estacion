<h1>Detalle de Estación</h1>
<div id='info-estacion'></div>
<a href='index.php?url=panel'><button>Volver al panel</button></a>
<script>
  const urlParams = window.location.href.split('/');
  const chipid = urlParams[urlParams.length - 1];
  document.getElementById('info-estacion').innerHTML = 'Cargando datos de la estación: ' + chipid;
</script>
