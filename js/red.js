/* Red pequeña y ficticia para ensayar el recorrido de Figma sin conexión.
   Las coordenadas expresan porcentajes de un plano esquemático. */
const Red = (() => {
  'use strict';
  const lineas = {
    M: {nombre: 'Metro', espera: 3, frecuencia: 6},
    T: {nombre: 'Trolebús', espera: 4, frecuencia: 8},
    E: {nombre: 'Ecovía', espera: 5, frecuencia: 10},
    B: {nombre: 'Bus urbano', espera: 6, frecuencia: 12}
  };
  // Identificador, nombre, línea principal, x, y, caminata en min, metros.
  const paradas = [
    ['naciones', 'Naciones Unidas', 'M', 18, 30, 5, 360],
    ['y', 'La Y', 'T', 49, 19, 9, 650],
    ['ejido', 'El Ejido', 'T', 25, 68, 7, 510],
    ['marin', 'La Marín', 'B', 55, 79, 12, 900],
    ['carolina', 'La Carolina', 'M', 27, 49, 6, 440],
    ['baca', 'Baca Ortiz', 'E', 64, 57, 10, 740],
    ['labrador', 'El Labrador', 'M', 19, 8, 14, 1030],
    ['rio', 'Río Coca', 'E', 76, 36, 11, 800],
    ['quitumbe', 'Quitumbe', 'M', 23, 92, 15, 1100]
  ].map(([id,nombre,linea,x,y,pie,metros])=>({id,nombre,linea,x,y,pie,metros}));
  const porId = Object.fromEntries(paradas.map(p=>[p.id,p]));
  // Los minutos de cada tramo son supuestos de la demostración.
  const tramos = [
    ['labrador','naciones','M',4], ['naciones','carolina','M',3],
    ['carolina','ejido','M',6], ['ejido','quitumbe','M',18],
    ['y','ejido','T',13], ['rio','baca','E',11], ['baca','marin','E',8],
    ['marin','ejido','B',7], ['marin','quitumbe','B',23],
    ['y','naciones','B',4], ['naciones','rio','B',9], ['carolina','baca','B',6],
    ['y','labrador','B',5]
  ].map(([a,b,linea,min])=>({a,b,linea,min}));
  function conexiones(id){
    const lista = tramos.filter(t=>t.a===id||t.b===id)
      .map(t=>({desde:id,hasta:t.a===id?t.b:t.a,linea:t.linea,min:t.min}));
    return lista.sort((a,b)=>Number(b.linea===porId[id].linea)-Number(a.linea===porId[id].linea));
  }
  function normalizar(x){
    return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  }
  const nombreCorto = texto=>normalizar(texto).replace(/^(?:estacion |parada |terminal |metro |trolebus |ecovia )+/,'').replace(/^(la |el )/,'');
  function sugerencias(texto){
    const q = normalizar(texto);
    const clave = nombreCorto(texto);
    return paradas.filter(p=>!q||normalizar(p.nombre).includes(q)||(clave && nombreCorto(p.nombre).startsWith(clave)));
  }
  function reconocer(texto){
    const buscado = nombreCorto(texto);
    if (!buscado) return null;
    const exacta = paradas.find(p=>nombreCorto(p.nombre)===buscado);
    if (exacta) return exacta;
    const opciones = sugerencias(texto);
    return opciones.length===1 && buscado.length>=3 ? opciones[0] : null;
  }
  // Enumerar caminos simples es suficiente para las nueve paradas de este ejemplo.
  // Se cobra la espera al subir y se añaden dos minutos al cambiar de línea.
  function rutas(origen,destino){
    if(!porId[origen]||!porId[destino]||origen===destino) return [];
    const opciones=[];
    function explorar(id,camino,visitadas,minutos,cambios){
      if(id===destino){
        opciones.push({camino,minutos,cambios});
        return;
      }
      for(const tramo of conexiones(id)){
        if(visitadas.includes(tramo.hasta)) continue;
        const anterior=camino.at(-1);
        const cambio=anterior && anterior.linea!==tramo.linea?1:0;
        const espera=(!anterior||cambio)?lineas[tramo.linea].espera:0;
        explorar(tramo.hasta,[...camino,{...tramo,espera}],[...visitadas,tramo.hasta],
          minutos + tramo.min + espera + cambio*2,cambios + cambio);
      }
    }
    explorar(origen,[],[origen],0,0);
    opciones.sort((a,b)=>a.minutos-b.minutos||a.cambios-b.cambios);
    const primera=opciones[0];
    if(!primera) return [];
    const otra=opciones.find(o=>o.cambios<primera.cambios)||
      opciones.find(o=>o.camino[0].hasta!==primera.camino[0].hasta)||opciones[1];
    return otra?[primera,otra]:[primera];
  }
  return {paradas,porId,lineas,tramos,conexiones,sugerencias,reconocer,rutas};
})();
