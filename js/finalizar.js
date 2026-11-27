import {recuperar} from "./sessionStorage.js";
import{redireccion} from "./Rutas.js";
const btnAnterior = document.getElementById('btnanterior');
const usuario = document.getElementById('usuario');
const presupuesto = document.getElementById('dinero');
const clasificacion = document.getElementById('clasificacion');
const tiempo = document.getElementById('tiempo');


const partida = recuperar();
usuario.textContent = partida.username;
presupuesto.textContent = partida.presupuesto;
tiempo.textContent = partida.tiempo;
clasificacion.textContent = partida.clasificacion;

btnAnterior.addEventListener("click", () => {
    redireccion(btnAnterior.value);
});