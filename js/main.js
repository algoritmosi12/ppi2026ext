import {generar} from "./sessionStorage.js";
import {redireccion} from "./Rutas.js";
const username = document.getElementById("usuario");
const btnComenzar=document.getElementById("btnComenzar");
btnComenzar.addEventListener("click",()=>{
    const nombre = username.value;
    if (nombre == "") {
        return;
    }

    generar({username: nombre, presupuesto: 20000, tiempo: 18 * 60, etapa: 0})
    redireccion(btnComenzar.value)
});
username.addEventListener("input", () => {
    btnComenzar.disabled = username.value === "";
});
