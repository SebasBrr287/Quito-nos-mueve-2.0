/* Interacciones de Quito Nos Mueve 2.0. Usa la navegación y los datos de la plantilla. */
(function () {
  'use strict';
  const porId = id => document.getElementById(id);
  const lista = porId('perfiles');
  const formulario = porId('registro');
  const campos = [...formulario.querySelectorAll('input')];
  const clave = 'quito-nos-mueve.perfiles';
  const ejemplos = Datos.leer(clave, []);
  const perfiles = Array.isArray(ejemplos)
    ? ejemplos.filter(nombre => typeof nombre === 'string' && nombre.trim()).map(nombre => nombre.trim())
    : [];
  const modelo = lista.querySelector('.perfil');
  const aviso = porId('estado-registro');
  const tamano = porId('texto-grande');
  let viajero = '';

  function aplicarTamano(grande) {
    document.documentElement.classList.toggle('grande', grande);
    tamano.setAttribute('aria-pressed', String(grande));
  }
  aplicarTamano(Datos.leer('quito-nos-mueve.grande', false) === true);
  tamano.addEventListener('click', function () {
    const grande = tamano.getAttribute('aria-pressed') !== 'true';
    aplicarTamano(grande);
    try { Datos.guardar('quito-nos-mueve.grande', grande); }
    catch { porId('aviso-datos').textContent = 'El cambio de tamaño solo durará en esta pestaña.'; }
  });

  function mostrarPerfil(nombre) {
    const tarjeta = modelo.cloneNode(true);
    const partes = nombre.split(' ');
    tarjeta.querySelector('.iniciales').textContent = (partes[0][0] + partes.at(-1)[0]).toUpperCase();
    tarjeta.querySelector('strong').textContent = nombre;
    tarjeta.setAttribute('aria-label', 'Iniciar sesión como ' + nombre);
    lista.append(tarjeta);
  }
  perfiles.forEach(mostrarPerfil);

  function elegir(nombre) {
    if (viajero !== nombre) cuenta = null;
    viajero = nombre;
    porId('saludo').textContent = nombre === 'Usuario 1' ? 'Bienvenido' : 'Bienvenido, ' + nombre.split(' ')[0];
  }
  lista.addEventListener('click', function (evento) {
    const tarjeta = evento.target.closest('.perfil');
    if (tarjeta) elegir(tarjeta.querySelector('strong').textContent);
  });

  function validar(campo) {
    const valor = campo.value.trim();
    const valido = campo.id === 'cedula'
      ? /^[0-9]{10}$/.test(valor)
      : /^[\p{L}\p{M} .’'-]+$/u.test(valor) && /\p{L}/u.test(valor);
    const ayuda = porId('error-' + campo.id);
    if (campo.id !== 'cedula') {
      const etiqueta = campo.id === 'nombres' ? 'nombre' : 'apellido';
      ayuda.textContent = valor ? 'Escribe tu ' + etiqueta + ' sin números ni símbolos especiales.'
        : 'Ingresa al menos un ' + etiqueta + '.';
    }
    ayuda.hidden = valido;
    campo.setAttribute('aria-invalid', String(!valido));
    return valido;
  }
  formulario.addEventListener('input', function (evento) {
    if (evento.target.getAttribute('aria-invalid') === 'true') validar(evento.target);
  });
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const errores = campos.filter(campo => !validar(campo));
    if (errores.length) {
      errores[0].focus();
      return;
    }
    // La cédula solo se comprueba en el formulario. No se guarda ni se transmite.
    const nombre = [porId('nombres'), porId('apellidos')]
      .map(campo => campo.value.trim().replace(/\s+/g, ' ')).join(' ');
    const existente = perfiles.find(item => item.toLocaleLowerCase('es') === nombre.toLocaleLowerCase('es'));
    let mensaje = '';
    if (!existente) {
      perfiles.push(nombre);
      mostrarPerfil(nombre);
      mensaje = 'Perfil creado.';
      try { Datos.guardar(clave, perfiles); }
      catch {
        mensaje = 'Perfil creado. Este navegador solo lo conservará en esta pestaña.';
      }
    }
    elegir(existente || nombre);
    formulario.reset();
    aviso.textContent = mensaje;
    irA('menu');
  });

const todos = selector => [...document.querySelectorAll(selector)];
  const evento = (id,fn) => porId(id).addEventListener('click',fn);
  const nodo = (tipo,clase,texto) => {
    const el = document.createElement(tipo);
    if(clase) el.className=clase;
    if(texto!==undefined) el.textContent=texto;
    return el;
  };
  function accion(clase,texto,fn){
    const b=nodo('button',clase,texto);
    b.type='button';
    b.addEventListener('click',fn);
    return b;
  }
  function sello(linea){
    const el=nodo('span','distintivo',linea);
    el.dataset.linea=linea;
    el.setAttribute('aria-hidden','true');
    return el;
  }
  function guardar(k,valor){
    try{Datos.guardar(k,valor);}
    catch{porId('fallo-memoria').hidden=false;}
  }
  const memoria=new Map();
  let cuenta,claveCuenta;
  function guardarCuenta(){
    memoria.set(claveCuenta,cuenta);
    guardar(claveCuenta,cuenta);
  }
  function iniciarCuenta(){
    claveCuenta='quito-nos-mueve.cuenta.'+viajero;
    cuenta=memoria.get(claveCuenta)||Datos.leer(claveCuenta,null);
    if(!cuenta||!Array.isArray(cuenta.movimientos)||!Number.isSafeInteger(cuenta.saldo)){
      const codigo=Math.floor(Math.random()*36**6).toString(36).padStart(6,'0').toUpperCase();
      cuenta={codigo,saldo:350,movimientos:[{tipo:'Saldo inicial',valor:350,fecha:Date.now()}],codigoActual:null,ultimoViaje:null};
      guardarCuenta();
    }
    filtro='todos'; seleccion=null; trazado=null; escala=1; dx=0; dy=0;
    limpiarPlan();
    if(cuenta.ultimoViaje){
      const [a,b]=cuenta.ultimoViaje;
      if(Red.porId[a]&&Red.porId[b]) rellenar(a,b);
    }
    porId('resultado-viaje').textContent='';
    porId('resultado-recarga').textContent='';
    elegirMonto(200);
  }
  todos('[data-destino]').forEach(b=>b.addEventListener('click',()=>irA(b.dataset.destino)));

  // H4. El mapa y la lista utilizan el mismo conjunto de paradas.
  const visor=porId('visor'), plano=porId('plano');
  let filtro='todos',seleccion=null,trazado=null,escala=1,dx=0,dy=0;
  let arrastre=null,ignorarHasta=0;
  function ajustar(){
    const limiteX=(escala-1)*visor.clientWidth/2,limiteY=(escala-1)*visor.clientHeight/2;
    dx=Math.min(limiteX,Math.max(-limiteX,dx));
    dy=Math.min(limiteY,Math.max(-limiteY,dy));
    plano.style.transform='translate('+dx+'px,'+dy+'px) scale('+escala+')';
    plano.style.setProperty('--inversa',String(1/escala));
    porId('menos').disabled=escala<=1;
    porId('mas').disabled=escala>=2.5;
  }
  function centrar(zoom=1,p=null){
    escala=zoom;
    dx=p?(50-p.x)*visor.clientWidth*escala/100:0;
    dy=p?(50-p.y)*visor.clientHeight*escala/100:0;
    ajustar();
  }
  function ampliar(diferencia){
    const nuevo=Math.min(2.5,Math.max(1,escala+diferencia));
    if(seleccion) return centrar(nuevo,Red.porId[seleccion]);
    dx*=nuevo/escala;dy*=nuevo/escala;escala=nuevo;ajustar();
  }
  evento('mas',()=>ampliar(0.5));
  evento('menos',()=>ampliar(-0.5));
  evento('centrar',()=>centrar());
  window.addEventListener('resize',ajustar);
  plano.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary) return;
    arrastre={id:e.pointerId,x:e.clientX,y:e.clientY,dx,dy,movido:false};
  });
  plano.addEventListener('pointermove',e=>{
    if(!arrastre||e.pointerId!==arrastre.id) return;
    const x=e.clientX-arrastre.x,y=e.clientY-arrastre.y;
    if(!arrastre.movido&&Math.hypot(x,y)<6) return;
    if(!arrastre.movido){
      if(escala===1) escala=1.5;
      arrastre.movido=true;
      plano.setPointerCapture(e.pointerId);
    }
    dx=arrastre.dx+x;dy=arrastre.dy+y;ajustar();
  });
  function soltar(){
    if(arrastre?.movido) ignorarHasta=Date.now()+150;
    arrastre=null;
  }
  plano.addEventListener('pointerup',soltar);
  plano.addEventListener('pointercancel',soltar);
  plano.addEventListener('lostpointercapture',soltar);

  function unir(tramo,activo){
    const a=Red.porId[tramo.a||tramo.desde],b=Red.porId[tramo.b||tramo.hasta];
    const linea=document.createElementNS('http://www.w3.org/2000/svg','line');
    for(const [nombre,valor] of Object.entries({x1:a.x,y1:a.y,x2:b.x,y2:b.y})){
      linea.setAttribute(nombre,valor+'%');
    }
    linea.dataset.linea=tramo.linea;
    linea.setAttribute('class',activo?'trayecto':'conexion');
    porId('lineas-plano').append(linea);
  }
  function filtrar(nueva){
    filtro=nueva;
    seleccion=null;
    trazado=null;
    centrar(); dibujarMapa();
  }
  todos('[data-filtro]').forEach(b=>b.addEventListener('click',()=>filtrar(b.dataset.filtro)));
  function seleccionar(id,desdeLista){
    seleccion=id;
    if(escala>1) centrar(escala,Red.porId[id]);
    dibujarMapa();
    const detalle=porId('parada-elegida');
    detalle.tabIndex=-1;detalle.focus({preventScroll:true});
    const posicion=desdeLista?'center':'nearest';
    detalle.scrollIntoView({block:posicion});
  }
  function mostrarParada(p,panel){
    const cabecera=nodo('div','fila');
    const titulo=nodo('h2','',p.nombre);
    const cerrar=accion('cerrar','×',()=>{seleccion=null;dibujarMapa();porId('pin-'+p.id).focus();});
    cerrar.setAttribute('aria-label','Cerrar detalle de parada');
    cabecera.append(titulo,cerrar);
    const tipo=Red.lineas[p.linea];
    const tiempos=nodo('div','tiempos');
    for(const [etiqueta,valor] of [['A pie · '+p.metros+' m',p.pie+' min'],['Próxima unidad',tipo.espera+' min']]){
      const item=nodo('div');
      item.append(nodo('span','suave',etiqueta),nodo('strong','',valor));
      tiempos.append(item);
    }
    panel.append(cabecera,nodo('p','linea-texto',tipo.nombre+' · Horario de ejemplo de 05:00 a 22:00'),tiempos);
    const sugerencia=p.pie>tipo.espera?'La primera unidad llega antes de que termines de caminar. ':'';
    panel.append(nodo('p','suave',sugerencia+'Siguientes llegadas en '+(tipo.espera+tipo.frecuencia)+' y '+(tipo.espera+2*tipo.frecuencia)+' min.'));
    panel.append(nodo('h3','','Viaja desde aquí'));
    for(const t of Red.conexiones(p.id)){
      const b=accion('fila-linea',null,()=>abrirPlan(t.desde,t.hasta,true));
      b.append(sello(t.linea),nodo('span','',Red.lineas[t.linea].nombre+' a '+Red.porId[t.hasta].nombre),nodo('strong','',t.min+' min ›'));
      panel.append(b);
    }
    panel.append(accion('boton principal','Planificar desde aquí',()=>abrirPlan(p.id,'',false)));
  }
  function dibujarMapa(){
    todos('[data-filtro]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filtro===filtro&&!trazado)));
    const marcas=porId('marcas'),lista=porId('estaciones'),detalle=porId('parada-elegida');
    marcas.replaceChildren(); lista.replaceChildren(); detalle.replaceChildren();
    porId('lineas-plano').replaceChildren();
    const ids=trazado?[trazado[0].desde,...trazado.map(t=>t.hasta)]:null;
    const visibles=ids?ids.map(id=>Red.porId[id]):Red.paradas.filter(p=>filtro==='todos'||p.linea===filtro);
    const guia=porId('guia-mapa');
    guia.textContent=ids?'Recorrido seleccionado · '+visibles[0].nombre+' → '+visibles.at(-1).nombre:
      (filtro==='todos'?'Toca una parada para ver su información.':Red.lineas[filtro].nombre+' · '+visibles.length+(visibles.length===1?' parada principal':' paradas principales'));
    porId('titulo-lista-mapa').textContent=ids?'Paradas de tu ruta':'Paradas cercanas';
    if(trazado) trazado.forEach(t=>unir(t,true));
    else Red.tramos.filter(t=>filtro==='todos'||(filtro===t.linea&&Red.porId[t.a].linea===filtro&&Red.porId[t.b].linea===filtro)).forEach(t=>unir(t,filtro!=='todos'));
    for(const p of visibles){
      const pin=accion('pin',null,()=>{if(Date.now()>=ignorarHasta) seleccionar(p.id,false);});
      pin.id='pin-'+p.id;
      pin.dataset.linea=p.linea;
      pin.setAttribute('aria-label',p.nombre+' · '+Red.lineas[p.linea].nombre);
      pin.setAttribute('aria-pressed',String(seleccion===p.id));
      pin.style.left=p.x+'%';pin.style.top=p.y+'%';
      pin.append(sello(p.linea),nodo('span','nombre-pin',p.nombre));marcas.append(pin);
      const b=accion('fila-linea parada',null,()=>seleccionar(p.id,true));
      b.dataset.estacion=p.id;
      const info=nodo('span','info-parada');
      info.append(nodo('strong','',p.nombre),nodo('span','suave',Red.lineas[p.linea].nombre));
      b.append(sello(p.linea),info,nodo('span','minutos',p.pie+' min ›'));
      lista.append(b);
    }
    detalle.hidden=!seleccion&&!trazado;
    if(seleccion) mostrarParada(Red.porId[seleccion],detalle);
    else if(trazado){
      detalle.append(accion('boton secundario','Volver al recorrido',()=>irA('planificar')),
        accion('regresar','Explorar todas las paradas',()=>filtrar('todos')));
    }
    ajustar();
  }

// H5 y H6. El origen y el destino se eligen de la misma red del mapa.
  const entradas=[porId('origen'),porId('destino')];
  const [origen,destino]=entradas;
  function cerrarListas(){
    entradas.forEach(c=>{
      porId('lista-'+c.id).hidden=true;
      c.setAttribute('aria-expanded','false');
      c.removeAttribute('aria-activedescendant');
    });
  }
  function limpiarPlan(){
    cerrarListas();
    for(const c of entradas){
      c.value='';c.removeAttribute('aria-invalid');
      porId('error-'+c.id).hidden=true;
    }
    ocultarRutas();
  }
  function ocultarRutas(){
    porId('resultados').hidden=true;
    porId('atajos').hidden=false;
    porId('alternativas').replaceChildren();
  }
  function rellenar(a,b){
    limpiarPlan();
    origen.value=Red.porId[a]?.nombre||'';
    destino.value=Red.porId[b]?.nombre||'';
  }
  let mostrarAlEntrar=false;
  function abrirPlan(a,b,consultar){
    rellenar(a,b);
    mostrarAlEntrar=consultar;
    irA('planificar');
  }
  function seleccionarParada(c,p){
    c.value=p.nombre;c.setAttribute('aria-invalid','false');
    porId('error-'+c.id).hidden=true;
    ocultarRutas();
    cerrarListas();
  }
  entradas.forEach(c=>{
    const lista=porId('lista-'+c.id);
    let opciones=[],actual=-1;
    function sugerir(){
      cerrarListas();
      opciones=Red.sugerencias(c.value);
      actual=-1;
      lista.replaceChildren();
      if(!opciones.length){
        lista.append(nodo('p','suave','No se encontró la parada. Borra el texto para ver todas.'));
      }
      opciones.forEach((p,i)=>{
        const b=accion('opcion-parada',null,()=>seleccionarParada(c,p));
        b.setAttribute('role','option');b.setAttribute('aria-selected','false');
        b.id=c.id+'-opcion-'+i;b.tabIndex=-1;
        b.append(sello(p.linea),nodo('span','',p.nombre));
        b.addEventListener('mousedown',e=>e.preventDefault());
        lista.append(b);
      });
      lista.hidden=false;c.setAttribute('aria-expanded','true');
    }
    c.addEventListener('click',sugerir);
    c.addEventListener('focus',()=>{
      if(c.getAttribute('aria-invalid')!=='true') sugerir();
    });
    c.addEventListener('input',()=>{
      c.removeAttribute('aria-invalid');porId('error-'+c.id).hidden=true;
      ocultarRutas();
      const exacta=Red.reconocer(c.value);
      if(exacta && exacta.nombre.toLocaleLowerCase('es')===c.value.trim().toLocaleLowerCase('es')) cerrarListas();
      else sugerir();
    });
    c.addEventListener('keydown',e=>{
      if(e.key==='Escape'||e.key==='Tab'){cerrarListas();return;}
      if(e.key==='Enter'&&!lista.hidden&&actual>=0){
        e.preventDefault();seleccionarParada(c,opciones[actual]);return;
      }
      if(e.key!=='ArrowDown'&&e.key!=='ArrowUp') return;
      e.preventDefault();
      if(lista.hidden) sugerir();
      if(!opciones.length) return;
      actual=actual<0?(e.key==='ArrowDown'?0:opciones.length-1):
        (actual+(e.key==='ArrowDown'?1:-1)+opciones.length)%opciones.length;
      [...lista.children].forEach((b,i)=>b.setAttribute('aria-selected',String(actual===i)));
      const elegido=lista.children[actual];
      c.setAttribute('aria-activedescendant',elegido.id);
      elegido.scrollIntoView({block:'nearest'});
    });
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.busqueda')) cerrarListas();});
  evento('invertir',()=>{
    const a=origen.value,b=destino.value;
    const habiaRuta=!porId('resultados').hidden;
    limpiarPlan();origen.value=b;destino.value=a;
    if(habiaRuta) buscarRuta();
  });
  function pintarOpcion(ruta,i){
    const tarjeta=nodo('article','panel itinerario');
    const fila=nodo('div','fila');
    fila.append(nodo('strong','linea-texto',i?'Otra opción':'Más rápida'),nodo('strong','duracion',ruta.minutos+' min'));
    tarjeta.append(fila,nodo('p','suave',ruta.cambios===0?'Sin transbordos':ruta.cambios===1?'1 transbordo':ruta.cambios+' transbordos'));
    const camino=nodo('ol','pasos');
    for(const [n,t] of ruta.camino.entries()){
      const li=nodo('li','paso');
      const texto=nodo('div');
      const desde=Red.porId[t.desde].nombre,hasta=Red.porId[t.hasta].nombre;
      const nombre=Red.lineas[t.linea].nombre;
      const espera=n===0?'Espera '+t.espera+' min. ':t.espera?'Cambio de línea de 2 min y espera de '+t.espera+' min. ':'';
      texto.append(nodo('strong','',desde+' → '+hasta),nodo('p','suave',espera+nombre+' · '+t.min+' min de viaje.'));
      li.append(sello(t.linea),texto);camino.append(li);
    }
    tarjeta.append(camino,accion('boton '+(i?'secundario':'principal'),'Ver en el mapa',()=>{
      trazado=ruta.camino;seleccion=null;filtro='todos';centrar();irA('mapa');
    }));
    porId('alternativas').append(tarjeta);
  }
  function buscarRuta(){
    cerrarListas();ocultarRutas();
    const [a,b]=entradas.map(c=>Red.reconocer(c.value));
    const errores=[a?'':'Elige una parada de origen de la lista.',!b?'Elige una parada de destino de la lista.':a===b?'Elige un destino diferente del origen.':''];
    entradas.forEach((c,i)=>{
      const p=porId('error-'+c.id);
      p.textContent=errores[i];p.hidden=!errores[i];
      c.setAttribute('aria-invalid',String(Boolean(errores[i])));
    });
    const mal=errores.findIndex(Boolean);
    if(mal!==-1){entradas[mal].focus();return;}
    origen.value=a.nombre;destino.value=b.nombre;
    cuenta.ultimoViaje=[a.id,b.id];guardarCuenta();
    Red.rutas(a.id,b.id).forEach(pintarOpcion);
    porId('resultados').hidden=false;porId('atajos').hidden=true;
    const h=porId('titulo-resultados');
    h.textContent=a.nombre+' → '+b.nombre;
    h.focus({preventScroll:true});
    h.scrollIntoView({block:'start'});
  }
  porId('viaje').addEventListener('submit',e=>{e.preventDefault();buscarRuta();});
  todos('[data-viaje]').forEach(b=>b.addEventListener('click',()=>{
    rellenar(...b.dataset.viaje.split(','));buscarRuta();
  }));

// H7 y H8. Los importes son centavos simulados. El historial se separa por perfil.
  const dinero=n=>'$'+(Math.abs(n)/100).toFixed(2).replace('.',',');
  const hora=t=>new Date(t).toLocaleTimeString('es-EC',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
  let monto=200,ampliado=false;
  function registrarMovimiento(valor,tipo){
    cuenta.saldo+=valor;
    cuenta.movimientos.unshift({valor,tipo,fecha:Date.now()});
    guardarCuenta();
  }
  function elegirMonto(valor){
    monto=valor;
    todos('[data-monto]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.monto)===valor)));
    porId('recargar').textContent='Recargar '+dinero(monto);
    porId('resultado-recarga').textContent='';
  }
  todos('[data-monto]').forEach(b=>b.addEventListener('click',()=>elegirMonto(Number(b.dataset.monto))));
  function mostrarSaldo(){
    porId('cuenta').textContent=viajero;
    porId('valor-saldo').textContent=dinero(cuenta.saldo);
    const lista=porId('historial');
    lista.replaceChildren();
    for(const m of cuenta.movimientos.slice(0,ampliado?undefined:3)){
      const fila=nodo('div','movimiento');
      const detalle=nodo('div');
      const fecha=new Date(m.fecha).toLocaleDateString('es-EC',{day:'numeric',month:'short'});
      detalle.append(nodo('strong','',m.tipo),nodo('p','suave',fecha+' · '+hora(m.fecha)));
      fila.append(detalle,nodo('strong',m.valor<0?'debito':'credito',(m.valor<0?'−':'+')+dinero(m.valor)));
      lista.append(fila);
    }
    porId('ver-todos').hidden=cuenta.movimientos.length<=3;
    porId('ver-todos').textContent=ampliado?'Ver menos':'Ver todos los movimientos';
  }
  evento('ver-todos',()=>{ampliado=!ampliado;mostrarSaldo();});
  evento('recargar',()=>{
    registrarMovimiento(monto,'Recarga simulada');
    mostrarSaldo();
    porId('resultado-recarga').textContent='Sumaste '+dinero(monto)+'. Tu saldo es '+dinero(cuenta.saldo)+'.';
    porId('resultado-viaje').textContent='';
  });

  // H9 y H10. Cada código contiene exclusivamente una referencia de demostración.
  const tarifa=35, vigencia=60000;
  let reloj=null;
  function nuevoCodigo(){
    const anterior=cuenta.codigoActual;
    const numero=((anterior?.numero??Date.now())+1)%(36**6);
    cuenta.codigoActual={fecha:Date.now(),numero};
    guardarCuenta();
    pintarCodigo();
  }
  function pintarCodigo(){
    const {fecha,numero}=cuenta.codigoActual;
    const folio=numero.toString(36).toUpperCase().padStart(6,'0');
    const datos='QNM DEMO NO VALIDO '+cuenta.codigo+'-'+folio;
    CodigoDemo.dibujar(porId('matriz-qr'),datos);
    porId('actualizado').textContent='Actualizado a las '+hora(fecha)+' · '+folio;
    const disponible=cuenta.saldo>=tarifa;
    porId('estado-qr').textContent=disponible?'QR disponible':'Saldo insuficiente';
    porId('estado-qr').classList.toggle('alerta',!disponible);
    porId('saldo-qr').textContent=dinero(cuenta.saldo);
    porId('usar-boleto').disabled=!disponible;
    porId('ir-saldo').textContent=disponible?'Ver saldo y movimientos':'Recargar saldo';
    porId('titular').textContent=viajero;
    mostrarReloj();
  }
  function mostrarReloj(){
    const restante=cuenta.codigoActual.fecha+vigencia-Date.now();
    if(restante<=0){nuevoCodigo();return;}
    porId('tiempo-qr').textContent='Se renueva en '+Math.ceil(restante/1000)+' s';
  }
  evento('renovar',()=>{
    nuevoCodigo();
    porId('resultado-viaje').textContent='Código actualizado. Tu saldo sigue igual.';
  });
  evento('usar-boleto',()=>{
    if(cuenta.saldo<tarifa) return;
    registrarMovimiento(-tarifa,'Viaje simulado');
    nuevoCodigo();
    porId('resultado-viaje').textContent='Viaje registrado. Se descontaron '+dinero(tarifa)+'. Saldo actual de '+dinero(cuenta.saldo)+'.';
  });

  // H11. El botón de regreso mantiene el perfil. Cerrar sesión lo desactiva.
  function guardarSesion(valor){
    try{
      if(valor) sessionStorage.setItem('qnm.perfil',valor);
      else sessionStorage.removeItem('qnm.perfil');
    }catch{ /* Si se bloquea el almacenamiento, esta pestaña sigue siendo utilizable. */ }
  }
  function cambioDeVista(){
    clearInterval(reloj);reloj=null;cerrarListas();
    const pagina=pantallaDeLaUrl();
    if(pagina!=='registro'){
      formulario.reset();
      campos.forEach(c=>{
        c.removeAttribute('aria-invalid');porId('error-'+c.id).hidden=true;
      });
    }
    if(pagina==='inicio'||pagina==='registro'){
      guardarSesion('');
      viajero='';cuenta=null;aviso.textContent='';
      porId('saludo').textContent='Bienvenido';
      mostrarAlEntrar=false;
    }else{
      if(!viajero){
        let previo='';
        try{ previo=sessionStorage.getItem('qnm.perfil'); }catch{}
        if(previo==='Usuario 1'||perfiles.includes(previo)) elegir(previo);
        else {location.replace('#/inicio');return;}
      }
      if(!cuenta) iniciarCuenta();
      guardarSesion(viajero);
      if(pagina!=='menu') aviso.textContent='';
      if(pagina==='mapa') dibujarMapa();
      if(pagina==='saldo'){
        ampliado=false;
        porId('resultado-recarga').textContent='';
        mostrarSaldo();
      }
      if(pagina==='qr'){
        porId('resultado-viaje').textContent='';
        if(!cuenta.codigoActual||Date.now()-cuenta.codigoActual.fecha>=vigencia) nuevoCodigo();
        else pintarCodigo();
        reloj=setInterval(mostrarReloj,1000);
      }
    }
    const titulo=document.querySelector('.activa h1');
    document.title=titulo.textContent+' | Quito Nos Mueve 2.0';
    if(location.hash){
      titulo.tabIndex=-1;titulo.focus({preventScroll:true});
      document.body.scrollTop=0;window.scrollTo(0,0);
    }
    if(pagina==='planificar'&&mostrarAlEntrar){mostrarAlEntrar=false;buscarRuta();}
  }
  window.addEventListener('hashchange',cambioDeVista);
  document.addEventListener('DOMContentLoaded',cambioDeVista);
})();
