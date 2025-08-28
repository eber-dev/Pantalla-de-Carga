const fondo = document.querySelector(".fondo")
const carga = document.querySelector(".carga")


let contador = 0

let reloj = setInterval(avance,40) //se ejecuta la funcion cada 30 milisegundos

function avance(){
    contador ++;

    if(contador>99){
        clearInterval(reloj) //al llegar a 100 detiene el interval
    }

    carga.innerText = `${contador}%` //inner.Text = modifica el texto conforme avance la carga

    //scale(valoractual, entrada_min, entrada_max, salida_min, salida_max)
    carga.style.opacity = scale(contador, 0 ,100 ,1,0) //cuando el contador es 0 la opacidad es 1 y cuando es 100 la opacidad es 0
    fondo.style.filter =  `blur(${scale(contador, 0, 100, 30 ,0 )}px)` //pasa de borroso 30px a nitido 0px
}



    //convierte el contador de un rango 0-100 a 0-1
    //convierte el contador de un rango 0-100 a 30-0
const scale = (valoractual, entrada_min, entrada_max, salida_min, salida_max)=>{
    //regla de 3 general para las conversiones utilizando todos los valores
    const resultado = ((valoractual - entrada_min)*(salida_max-salida_min))/(entrada_max-entrada_min)+ salida_min
    return resultado
}
