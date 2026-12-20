/* QR de ejemplo. Versión 2-L en modo byte, 34 palabras de datos y 10 de
   corrección. Solo admite el mensaje ASCII de demostración, nunca una cédula. */
const CodigoDemo = (() => {
  'use strict';
  function multiplicar(a,b){
    let n=0;
    while(b){
      if(b&1) n^=a;
      b>>=1;
      a=(a<<1)^((a&128)?0x11d:0);
    }
    return n;
  }
  function codificar(mensaje){
    if(mensaje.length>32||/[^\x20-\x7e]/.test(mensaje)) throw Error('Mensaje no compatible');
    const bits=[];
    function escribir(valor,n){
      for(let i=n-1;i>=0;i--) bits.push((valor>>i)&1);
    }
    escribir(4,4);
    escribir(mensaje.length,8);
    for(const letra of mensaje) escribir(letra.charCodeAt(0),8);
    escribir(0,4);
    let alternar=false;
    while(bits.length<272){ escribir(alternar?17:236,8); alternar=!alternar; }
    // Coeficientes del polinomio generador de grado 10.
    const coef=[216,194,159,111,199,94,95,113,157,193];
    const control=Array(10).fill(0);
    for(let i=0;i<272;i+=8){
      const palabra=bits.slice(i,i+8).reduce((n,b)=>n*2+b,0);
      const factor=palabra^control.shift();
      control.push(0);
      coef.forEach((c,j)=>control[j]^=multiplicar(c,factor));
    }
    control.forEach(c=>escribir(c,8));
    return bits;
  }
  function matriz(texto){
    const n=25, c=Array.from({length:n},()=>Array(n).fill(null));
    for (let i=0;i<n;i++) c[6][i]=c[i][6]=i%2===0;
    for (const [x,y] of [[3,3],[21,3],[3,21]]){
      for(let a=-4;a<=4;a++) for(let b=-4;b<=4;b++){
        if(y+a<0||y+a>=n||x+b<0||x+b>=n) continue;
        const d=Math.max(Math.abs(a),Math.abs(b));
        c[y+a][x+b]=d!==2&&d!==4;
      }
    }
    for(let i=-2;i<=2;i++) for(let j=-2;j<=2;j++)
      c[18+i][18+j]=Math.max(Math.abs(i),Math.abs(j))!==1;
    const formato=i=>((0x77c4>>>i)&1)===1; // nivel L y máscara 0
    for(let i=0;i<6;i++) c[i][8]=formato(i);
    c[7][8]=formato(6);c[8][8]=formato(7);c[8][7]=formato(8);
    for(let i=9;i<15;i++) c[8][14-i]=formato(i);
    for(let i=0;i<8;i++) c[8][n-1-i]=formato(i);
    for(let i=8;i<15;i++) c[n-15+i][8]=formato(i);
    c[n-8][8]=true;
    const bits=codificar(texto);
    let k=0,subir=true;
    for(let der=n-1;der>0;der-=2){
      if(der===6) der--;
      for(let i=0;i<n;i++){
        const y=subir?n-1-i:i;
        for(let x=der;x>der-2;x--){
          if(c[y][x]!==null) continue;
          c[y][x]=Boolean((bits[k++]||0)^Number((x+y)%2===0));
        }
      }
      subir=!subir;
    }
    return c;
  }
  function dibujar(contenedor,texto){
    let d='';
    matriz(texto).forEach((fila,y)=>fila.forEach((oscuro,x)=>{
      if(oscuro) d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
    }));
    contenedor.setAttribute('d',d);
  }
  return {matriz,dibujar};
})();
