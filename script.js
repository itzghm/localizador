/* Guarda este bloque como script.js */
(function(){
  // Referencias DOM
  const elFecha = document.getElementById('fecha');
  const elHora = document.getElementById('hora');
  const fileList = document.getElementById('fileList');
  const copyBtn = document.getElementById('copyPaths');

  // Archivos y "ubicaciones" (rutas relativas). Modifica si cambias nombres.
  const files = [
    {name: 'index.html', path: './index.html', desc: 'Página principal (este archivo)'} ,
    {name: 'styles.css', path: './styles.css', desc: 'Estilos (CSS)'} ,
    {name: 'script.js', path: './script.js', desc: 'Lógica (JavaScript)'}
  ];

  // Mostrar lista de archivos
  function renderFiles(){
    fileList.innerHTML = '';
    files.forEach(f => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = f.path;
      a.textContent = f.name;
      a.target = '_blank';
      a.rel = 'noopener';

      const span = document.createElement('span');
      span.className = 'path';
      span.textContent = f.path + ' — ' + f.desc;

      li.appendChild(a);
      li.appendChild(span);
      fileList.appendChild(li);
    });
  }

  // Reloj en tiempo real
  function actualizarFechaHora(){
    const now = new Date();

    // Fecha en formato largo en español
    const fechaStr = now.toLocaleDateString('es-MX',{
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    // Hora con segundos en formato 24h
    const horaStr = now.toLocaleTimeString('es-MX', {hour12:false});

    elFecha.textContent = capitalizarPrimera(fechaStr);
    elHora.textContent = horaStr;
  }

  function capitalizarPrimera(s){
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  // Copiar rutas
  copyBtn.addEventListener('click', async ()=>{
    const text = files.map(f => `${f.name}: ${f.path}`).join('\n');
    try{
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Rutas copiadas ✓';
      setTimeout(()=> copyBtn.textContent = 'Copiar rutas al portapapeles', 1800);
    }catch(e){
      copyBtn.textContent = 'No se pudo copiar';
      setTimeout(()=> copyBtn.textContent = 'Copiar rutas al portapapeles', 1800);
    }
  });

  // Inicializar
  renderFiles();
  actualizarFechaHora();
  setInterval(actualizarFechaHora, 1000);
})();
